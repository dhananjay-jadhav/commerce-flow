---
name: implement-approved-plan
description: Implement an explicitly approved CommerceFlow plan.
disable-model-invocation: true
---

Implement only the approved plan supplied in this conversation or the referenced plan document.

Before editing, verify that the plan still matches the current source and contracts. If it does not, stop and explain the discrepancy.

Work in small, reviewable steps. Preserve service boundaries and public contracts. Add tests for happy paths, validation failures, duplicate requests, concurrent requests, retries and partial failures where relevant.

Run the relevant checks. Report changed files, exact commands and results, remaining risks and any deviations from the plan. Do not claim unexecuted checks passed.
