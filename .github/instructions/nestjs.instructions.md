---
applyTo: "apps/**/*.ts,libs/**/*.ts"
---

- Use dependency injection and NestJS module boundaries consistently.
- Keep controllers and message handlers thin; delegate business rules to providers.
- Validate incoming HTTP and Kafka payloads at trust boundaries.
- Avoid hidden cross-service database access.
- Prefer explicit types for public methods and shared contracts.
- Do not swallow exceptions; preserve useful error context without leaking secrets.
