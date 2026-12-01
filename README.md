# CommerceFlow — AI-Assisted Backend Engineering Lab

A moderately complex NestJS microservices monorepo designed for hands-on GitHub Copilot learning. The project is intentionally staged: the first milestone uses in-memory persistence so you can learn repository navigation, prompts, planning, multi-file edits, Kafka workflows and tests before introducing PostgreSQL, Redis, migrations, outbox and MCP.

<img width="1725" height="1125" alt="image" src="https://github.com/user-attachments/assets/df5f2742-6dfa-4d90-8f3c-0d3e17ef235c" />


## Business domain

CommerceFlow models an order lifecycle:

1. API Gateway accepts an order request.
2. Order Service creates a pending order and publishes `orders.created`.
3. Payment Service consumes the event, applies a basic idempotency guard and publishes `payments.authorized`.
4. Order Service consumes the payment event, confirms the order and publishes `orders.confirmed`.
5. Notification Service consumes the confirmation event.

This is a learning scaffold, not production-ready payment software. The current in-memory stores are deliberately incomplete. Do not connect real payment credentials or production systems.

## Stack (verified 1 December 2026)

- Node.js 26 LTS
- TypeScript 6
- Nx 24.1
- NestJS 12
- PostgreSQL 19
- Apache Kafka 4.4
- Redis 8.12
- KafkaJS through NestJS microservices transport

Use the package manifest's compatible version ranges and install a lockfile locally. Verify compatibility before major upgrades. Official references are listed in `docs/engineering/version-baseline.md`.

## Prerequisites

- macOS on Apple Silicon or another supported Node.js platform
- Node.js 26 LTS and npm
- Docker Desktop / Docker Engine with Compose
- VS Code
- GitHub Copilot extension and an account with access to chat/agent features

## Setup

```bash
cp .env.example .env
npm install
npm run infra:up
```

Start each process in a separate terminal:

```bash
npm run dev:gateway
npm run dev:orders
npm run dev:payments
npm run dev:notifications
```

Check the gateway:

```bash
curl http://localhost:3000/health
```

Create an order:

```bash
curl -X POST http://localhost:3000/orders \
  -H 'content-type: application/json' \
  -d '{"customerId":"customer-001","items":[{"productId":"sku-001","quantity":2,"unitPrice":1250}]}'
```

Expected behaviour: the gateway requests order creation; the services exchange Kafka events. Because this is an asynchronous demo, inspect each service's terminal output to follow the lifecycle.

Stop infrastructure:

```bash
npm run infra:down
```

## Nx commands

```bash
npx nx show projects
npx nx run api-gateway:serve
npx nx run orders:serve
npx nx run payments:serve
npx nx run notifications:serve
npx nx run orders:test
npx nx run-many -t test
```

The workspace uses Nx `run-commands` targets to keep the starter transparent. We will introduce more Nx-native project tooling as a separate exercise rather than hiding setup behind generators.

## Repository map

```text
apps/
  api-gateway/       HTTP entry point
  orders/            Order lifecycle and event orchestration
  payments/          Payment authorization and idempotency exercise
  notifications/     Event consumer
libs/
  contracts/         Shared event and command contracts
  messaging/         Shared Kafka configuration
  common/            Shared domain primitives
infra/               Local PostgreSQL, Kafka and Redis
 docs/                Architecture, contracts, ADRs and learning notes
.github/              Copilot instructions and reusable prompt files
```

## Learning milestones

1. **Repository discovery:** Ask mode, search, file references, architecture mapping.
2. **Focused changes:** Inline Chat and small implementation tasks.
3. **Agent workflows:** plan, multi-file implementation, tests and review.
4. **Persistence:** PostgreSQL schemas, TypeORM, migrations and transactions.
5. **Reliability:** idempotency, concurrency, retries, outbox and event contracts.
6. **Caching:** Redis and cache invalidation.
7. **Advanced Copilot:** custom instructions, prompt files, skills, MCP, context/credit optimization.
8. **Production engineering:** security, observability, CI, Docker and deployment.

Do not implement all milestones at once. The repository is deliberately a training environment where we will make and review changes incrementally.

## Safety rules

- Use local Docker services only.
- No real payment gateway credentials.
- No production database connections.
- Treat all external events as untrusted input and validate them.
- Review every generated migration, shell command and destructive change.
- Do not claim a feature is production-ready because it compiles or passes a small unit test suite.

## First practical exercise

Before asking Copilot to change code, use Ask mode to trace the order creation flow. Read `docs/architecture/platform-overview.md` and `docs/services/` first, then verify the documentation against the source. Do not modify files in the first investigation.
