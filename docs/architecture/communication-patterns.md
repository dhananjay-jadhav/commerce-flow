# Communication Patterns

## Synchronous request/reply
The API Gateway uses a Kafka request/reply pattern to request order creation in the starter implementation. This is intentionally a teaching choice, not a universal recommendation for HTTP gateways. Discuss latency, availability and coupling trade-offs before replacing it.

## Asynchronous events
Business events use past-tense names such as `orders.created`, `payments.authorized` and `orders.confirmed`. Consumers must assume duplicate delivery unless the implementation proves otherwise.

## Required design questions for future changes
- What is the event owner?
- Is the event a fact or a command?
- What is the schema version and compatibility policy?
- What is the delivery semantic?
- How is idempotency enforced?
- What happens when a consumer is unavailable?
- How are poison messages and retries handled?
- Is an outbox required to coordinate database state and event publication?
