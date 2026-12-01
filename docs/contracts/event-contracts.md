# Event Contracts

The TypeScript source of truth is `libs/contracts/src/events.ts`.

## Common envelope expectations
For future durable events, include:
- `eventId`: unique event identifier.
- `eventType`: stable event name.
- `schemaVersion`: integer schema version.
- `occurredAt`: ISO-8601 timestamp.
- `correlationId`: end-to-end request/workflow correlation.
- `payload`: event-specific data.

The current starter interfaces are intentionally lightweight and will be upgraded during the event-contract exercise.

## Compatibility policy
- Additive optional fields are generally safer than renaming/removing fields.
- Consumers should tolerate unknown optional fields.
- Breaking changes require an explicit versioning and rollout plan.
- Producer and consumer contract tests are required for schema changes.
