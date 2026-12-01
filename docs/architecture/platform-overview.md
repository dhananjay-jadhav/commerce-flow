# CommerceFlow Platform Architecture

## Purpose
CommerceFlow is a training system for learning AI-assisted backend engineering through a realistic event-driven commerce domain.

## Services

| Service | Responsibility | Owns |
|---|---|---|
| API Gateway | HTTP entry point and request validation | External HTTP contract |
| Order Service | Order lifecycle and order state | Order records and order status |
| Payment Service | Payment authorization/refund orchestration | Payment/refund records and idempotency |
| Notification Service | Consumes business events and emits user notifications | Notification delivery state |

## Current event flow

1. Client calls `POST /orders` on API Gateway.
2. Gateway sends `orders.create` request to Order Service over Kafka request/reply.
3. Order Service creates a `PENDING_PAYMENT` order and emits `orders.created`.
4. Payment Service consumes `orders.created`, performs a simulated authorization and emits `payments.authorized`.
5. Order Service consumes `payments.authorized`, transitions the order to `CONFIRMED` and emits `orders.confirmed`.
6. Notification Service consumes `orders.confirmed` and logs a simulated notification.

## Deliberate learning limitations

- The first milestone uses in-memory stores. Restarting a service loses its state.
- Payment authorization is simulated; there is no real gateway.
- No transactional outbox exists yet.
- No distributed workflow orchestration or saga compensation exists yet.
- No production authentication, authorization or observability is implemented.
- Kafka is configured as a single local broker for development only.

These are planned learning exercises, not hidden production guarantees.

## Ownership rules

- Each service owns its own data and business rules.
- Services communicate through documented commands/events, not direct access to another service's database.
- `libs/contracts` is the source of truth for shared TypeScript message contracts.
- `docs/contracts` records the human-readable contract and compatibility expectations.
- Cross-service changes require impact analysis and contract tests.
