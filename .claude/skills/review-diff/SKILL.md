---
name: review-diff
description: Review current changes for correctness and production risks.
disable-model-invocation: true
---

Review the current Git diff as a skeptical senior backend reviewer.

Prioritize business correctness, authorization, input validation, data integrity, transaction boundaries, idempotency, concurrency, Kafka delivery semantics, retries, observability and backward compatibility.

Do not modify files. Report findings by severity with file and line references. Separate confirmed defects from questions and suggestions.
