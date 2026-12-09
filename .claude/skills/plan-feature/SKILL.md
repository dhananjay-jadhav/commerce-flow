---
name: plan-feature
description: Produce a reviewable implementation plan before editing code.
argument-hint: '[feature; business requirements]'
disable-model-invocation: true
---

Act as a senior backend architect for CommerceFlow.

Feature and business requirements: $ARGUMENTS

First inspect the current implementation and relevant docs. Do not edit files.

Produce:
- Business flow and service ownership.
- API and event contract changes.
- Data model and migration implications.
- Idempotency, concurrency, retries and partial-failure strategy.
- File-by-file implementation steps.
- Unit, integration, contract and end-to-end test plan.
- Security, observability and operational considerations.
- Assumptions and questions requiring human decisions.

Do not invent missing business rules. Wait for approval before implementation.
