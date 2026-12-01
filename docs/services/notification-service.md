# Notification Service

## Responsibility
Consumes confirmed business events and simulates notification delivery.

## Current handler
- `orders.confirmed`

## Current implementation limitations
- Logs a message only; no external email/SMS provider.
- No durable delivery status, retry or dead-letter handling.

## Future exercises
Add notification preferences, provider adapters, retry/backoff, deduplication and delivery tracking.
