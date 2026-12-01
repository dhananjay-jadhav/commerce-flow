# Scaffold status and known limitations

This repository is a generated learning starter. The architecture, instructions, prompts, infrastructure definition and starter code are provided. It has **not** been installed or executed in this environment; dependency resolution, Docker startup and end-to-end Kafka flow must be verified on your machine.

Known learning limitations to investigate in the first practical session:
- Validate the NestJS Kafka request/reply wiring and event consumer startup order.
- Add DTO validation and error handling at the HTTP boundary.
- Add explicit event payload validation.
- Add graceful shutdown and Kafka connection lifecycle handling.
- Add a durable store before claiming idempotency or order state survives restarts.
- Add an outbox before claiming atomic database/event publication.
- The initial Kafka setup is a single broker and is not production topology.
- `payments.service.ts` uses an in-memory Set and is not safe across multiple replicas.

Treat the first Copilot task as a repository review and smoke-test plan, not as a request to implement the entire backlog.
