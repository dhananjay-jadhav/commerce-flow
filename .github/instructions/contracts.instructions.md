---
applyTo: "libs/contracts/**/*,docs/contracts/**/*"
---

- Treat event and API contracts as versioned interfaces between independently deployed services.
- Include event name, schema version, event ID, occurrence timestamp and correlation information where appropriate.
- Document compatibility expectations and consumer impact.
- Never silently make a breaking schema change.
