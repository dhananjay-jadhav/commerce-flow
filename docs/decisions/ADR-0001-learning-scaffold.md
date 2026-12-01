# ADR-0001: Start with in-memory service state

- Status: Accepted for learning scaffold only
- Context: We need to learn repository discovery, Copilot prompting, agent planning, multi-service event flow and tests before adding persistence complexity.
- Decision: Begin with in-memory state and simulated payment authorization.
- Consequences: The app is easy to run locally but loses state on restart, is not horizontally safe, and cannot claim durable idempotency or transactional event publication.
- Follow-up: Replace in-memory state with PostgreSQL and add migrations, constraints, transactions and an outbox in later milestones.
