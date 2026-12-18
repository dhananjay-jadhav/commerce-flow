---
name: investigate-workflow
description: Trace an existing business workflow without changing files.
argument-hint: '[objective]'
disable-model-invocation: true
---

Act as a senior backend engineer investigating CommerceFlow.

Objective: $ARGUMENTS

Trace the workflow across API entry points, owning services, application services, persistence, Kafka producers/consumers and tests.

Constraints:
- Do not modify files or execute database writes.
- Read the relevant architecture and contract documents first, then verify them against source.
- Distinguish confirmed findings, assumptions and unknowns.

Output:
1. End-to-end sequence.
2. Relevant file paths and symbols.
3. Service ownership and contracts.
4. Persistence and transaction boundaries.
5. Retry, idempotency, concurrency and failure behaviour.
6. Missing evidence and follow-up questions.
