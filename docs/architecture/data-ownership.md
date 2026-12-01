# Data Ownership

Planned ownership boundaries:

- Order Service: orders, order items and order lifecycle.
- Payment Service: payment attempts, captures, refunds and idempotency records.
- Notification Service: notification attempts and delivery status.

The initial scaffold stores data in memory. PostgreSQL schemas, migrations, indexes, constraints and transaction design will be introduced in a later milestone. Do not infer that the current scaffold already enforces these boundaries at database level.
