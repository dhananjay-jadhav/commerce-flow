# Payment Service

## Responsibility
Owns payment authorization, capture and refund workflows.

## Current handler
- `orders.created` — simulates payment authorization.

## Current event produced
- `payments.authorized`

## Current implementation limitations
- Simulated authorization only; no real payment provider.
- In-memory idempotency guard only; it is not durable or safe across multiple instances.
- No refund API or refund state machine yet.
- No gateway timeout/reconciliation handling.

## Future exercises
Implement payment attempts, idempotency persistence, concurrent partial refunds, gateway adapter, retries, reconciliation and transactional outbox.
