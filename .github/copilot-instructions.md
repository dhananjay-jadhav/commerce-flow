# CommerceFlow Copilot Instructions

## Mission
This repository is a learning monorepo for a distributed commerce backend. Optimize for correctness, explainability and small reviewable changes rather than generating large amounts of code.

## Before changing code
- Read the relevant `docs/architecture/`, `docs/contracts/` and `docs/services/` documents.
- Verify important claims against current source code; documentation can be stale.
- Identify the owning service and cross-service dependencies.
- State assumptions and ask for clarification when business semantics are missing.
- For multi-file or cross-service work, propose a plan before editing.

## Architecture
- Keep service ownership explicit. Do not reach into another service's persistence layer.
- Use shared contracts from `libs/contracts`; do not duplicate event definitions.
- Keep transport handlers thin and business rules in application services.
- Treat Kafka messages as at-least-once delivery unless a stronger guarantee is implemented and demonstrated.
- Do not claim Kafka and PostgreSQL writes are atomic without an explicit transaction/outbox design.
- Do not introduce distributed transactions casually.

## Reliability and security
- Consider idempotency, concurrency, retries, timeouts, duplicate delivery and partial failure.
- Validate external and event payloads at boundaries.
- Never add real secrets, production endpoints or production database credentials.
- Do not execute destructive shell commands or database writes without explicit approval.
- Prefer least-privilege access and local development infrastructure.

## Testing
- Add focused unit tests for business rules.
- Add integration/contract tests for persistence and service boundaries when those layers are introduced.
- Test failure paths, not only happy paths.
- Report exactly which commands ran and their results. Never claim tests passed if they were not executed.

## Change discipline
- Avoid unrelated refactoring.
- Preserve public API and event compatibility unless the task explicitly changes them.
- Update contracts and relevant docs when behaviour or architecture changes.
- Summarize changed files, tests, risks and unresolved questions.
