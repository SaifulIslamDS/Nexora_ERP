# ADR 0003: PostgreSQL and Prisma ORM

- Status: Accepted
- Date: 2026-07-13

## Decision

Use PostgreSQL as the transactional system of record and Prisma ORM for schema, migrations, and typed access. Raw SQL remains available for carefully reviewed performance or database-specific needs.

## Consequences

Strong relational integrity and developer productivity. Database design, migration safety, transaction boundaries, query plans, and indexes remain engineering responsibilities rather than ORM assumptions.
