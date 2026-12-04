## Repository architecture overview

The workspace contains **4 NestJS applications and 3 shared libraries**:

| Project | Responsibility confirmed in source |
|---|---|
| `api-gateway` | HTTP entry point; forwards order creation to the Orders service via Kafka request/reply. |
| `orders` | Creates and holds order state in memory; handles payment authorization and confirmation events. |
| `payments` | Simulates authorization and applies an in-memory duplicate-order guard. |
| `notifications` | Consumes confirmed-order events and logs a simulated notification. |
| `@commerce-flow/contracts` | Shared TypeScript command and event interfaces. |
| `@commerce-flow/messaging` | Shared Kafka client/server configuration. |
| `@commerce-flow/common` | Shared ID helper (`newId()`). |

These projects are configured in `Nx project files` and `library package manifests`. The repository also has local Kafka, PostgreSQL, and Redis infrastructure in `docker-compose.yml`, but the application source does not use PostgreSQL or Redis.

## Application and library responsibilities

- **API Gateway:** `POST /orders` is handled by `OrdersHttpController.createOrder`. The gateway sends an `orders.create` request and awaits its Kafka reply. Although the docs describe request validation as a responsibility, the handler currently accepts a TypeScript interface and has no runtime validation pipe or DTO validation.
- **Orders:** `OrdersService` calculates the order total, creates a `PENDING_PAYMENT` order, and stores it in a `Map`. `OrdersController` handles the create command and payment authorization event.
- **Payments:** `PaymentsService.authorize` simulates authorization and stores processed order IDs in a `Set`. `PaymentsController.onOrderCreated` consumes created-order events and publishes authorization events.
- **Notifications:** `NotificationsController.onOrderConfirmed` consumes confirmations and writes a message to the console; it does not call an email/SMS provider or store delivery state.
- **Contracts and messaging:** `events.ts` defines the create command and three event interfaces. `kafka.options.ts` configures Kafka clients and servers; the broker defaults to `localhost:9092`.

## Database operations

**There are no database operations in the current application source.** Orders use an in-memory `Map`; payment deduplication uses an in-memory `Set`. The notification handler only logs. I found no application repository/database code or migration files. PostgreSQL is available in local infrastructure, and `pg` is listed as a root dependency, but neither establishes that the services currently persist data.

## Kafka flow and application dependencies

The direct shared-library dependencies are:

- `api-gateway` → `contracts`, `messaging`
- `orders` and `payments` → `common`, `contracts`, `messaging`
- `notifications` → `contracts`, `messaging`

At runtime, the service relationships are:

- Gateway → Orders: Kafka **request/reply** on `orders.create`.
- Orders → Payments: asynchronous `orders.created` event.
- Payments → Orders: asynchronous `payments.authorized` event.
- Orders → Notifications: asynchronous `orders.confirmed` event.

The Kafka server configuration uses distinct consumer group IDs for each service and sets `fromBeginning: true` in the shared server options. The event interfaces include `eventId`, `eventType`, `schemaVersion`, and `occurredAt`, but do **not** include the `correlationId` described as a future envelope expectation in the contracts documentation.

## Complete order-creation workflow

1. A client submits `POST /orders` with a `CreateOrderCommand` body. The gateway route is in `orders-http.controller.ts`; the shared command shape is in `events.ts`. Runtime validation is not implemented.
2. The gateway subscribes to the Kafka response for `orders.create`, connects, sends the command, and awaits the reply with `firstValueFrom` (`OrdersHttpController`).
3. The Orders service handles `orders.create` in `OrdersController.createOrder`, which delegates to `OrdersService.create`. The service calculates `quantity × unitPrice`, creates a `PENDING_PAYMENT` order, and stores it in memory.
4. The Orders controller emits `orders.created` and returns the created order as the request/reply response. The gateway’s response is therefore the creation result—not confirmation that payment and notification processing have completed. The event is emitted without being awaited in `OrdersController`.
5. The Payments service consumes `orders.created` in `PaymentsController.onOrderCreated`. It calls the in-memory authorization guard; on the first request, it creates a payment ID and emits `payments.authorized`. A duplicate order ID is ignored by the current process-local guard.
6. The Orders service consumes `payments.authorized` in `OrdersController.onPaymentAuthorized`. If the order exists in its in-memory map, it changes the status to `CONFIRMED` and emits `orders.confirmed`; if not, it logs an error and stops.
7. The Notifications service consumes `orders.confirmed` in `NotificationsController.onOrderConfirmed` and logs the customer/order confirmation. **That confirmation event is the final event in this flow; there is no separate notification event or actual provider delivery.**

## Tests and incomplete behavior

Existing tests are limited to two service-level test files:

- `orders.service.spec.ts`: order total/status/customer creation and confirmation of an existing order.
- `payments.service.spec.ts`: duplicate authorization guard.

There are no test files for the gateway, controller-to-controller Kafka flow, notification handling, or event contracts. I inspected the tests but did not run them.

Important limitations confirmed by the source: order/payment state is lost on restart; authorization is simulated; there is no failure/decline event, outbox, durable idempotency, retry/dead-letter handling, or notification delivery tracking. Duplicate payment-authorization events do not cause repeated `orders.confirmed` emissions within the current process: `confirm()` reports whether the order was newly confirmed, and the controller emits only for that transition; this protection is in-memory and not durable across restarts or multiple instances. The docs describe these as learning-scaffold limitations, consistent with the implementation (`platform overview`).