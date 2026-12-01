# Order Service

## Responsibility
Owns order creation and order lifecycle transitions.

## Current handlers
- `orders.create` — request/reply command from API Gateway.
- `payments.authorized` — event that advances an order to `CONFIRMED`.

## Current events produced
- `orders.created`
- `orders.confirmed`

## Current implementation limitations
- In-memory repository; state is lost on restart.
- No inventory reservation yet.
- No cancellation/refund workflow yet.
- No outbox or durable event publication.

## Future exercises
Add inventory reservation, order cancellation, partial refund state coordination, optimistic concurrency and PostgreSQL persistence.
