# Architecture

## Architectural style

Nexora begins as a **modular monolith in a pnpm monorepo**. The web application and API deploy independently, while the API hosts clearly bounded modules. This maximizes development speed and transactional consistency while preserving a credible extraction path.

## Runtime components

```text
Browser / PWA
    |
    v
Next.js Web (apps/web)
    |
    v
Versioned NestJS API (apps/api)
    |
    +--> PostgreSQL — system of record
    +--> Redis — cache, distributed locks, rate limit, queues
    +--> Object storage — documents and exports
    +--> Worker processes — future background jobs
    +--> Integration endpoints — webhooks and external APIs
```

## Code layers

- **Interface:** HTTP controllers, API DTOs, web pages, components
- **Application:** commands, queries, use cases, orchestration, authorization checks
- **Domain:** entities, value objects, policies, invariants, domain events
- **Infrastructure:** Prisma repositories, queues, object storage, external clients

Dependencies point inward. Domain rules cannot depend on NestJS, Prisma, Next.js, or provider-specific clients.

## Shared packages

- `@nexora/domain`: stable platform metadata and cross-app domain definitions
- `@nexora/contracts`: validated external/shared contracts
- `@nexora/database`: Prisma schema, migrations, client setup, database utilities
- `@nexora/ui`: accessible corporate UI primitives
- `@nexora/typescript-config`: consistent strict TypeScript policies

Shared packages must not become dumping grounds for module-specific behavior.

## Integration patterns

- synchronous REST for immediate request/response operations
- domain events inside the application boundary
- transactional outbox for reliable external or asynchronous events
- idempotency keys for retryable commands
- webhooks with signatures, delivery log, retry, and replay
- batch import/export through asynchronous jobs for large data volumes

## Scaling path

Extract a module only when one or more conditions are measured:

- materially different scaling profile
- independent deployment or uptime requirement
- separate team ownership and release cadence
- regulatory or data-residency boundary
- technology requirement incompatible with the monolith
- unacceptable coupling or build/deployment cost after simpler improvements

An extraction requires an ADR, stable API/event contract, data ownership plan, migration strategy, observability, and failure handling.

## Deployment evolution

1. local Docker services
2. managed PostgreSQL, Redis, object storage, and container/web hosting
3. separate web, API, and worker deployments
4. read replicas, partitioning, data warehouse, and regional services as needed
5. selective domain-service extraction
