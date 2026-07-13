# ADR 0002: Shared Database with Tenant-Keyed Rows

- Status: Accepted
- Date: 2026-07-13

## Decision

Start with PostgreSQL shared database/shared schema and mandatory `tenantId` on tenant-owned data. Use repository and request-context enforcement plus isolation tests. Preserve an abstraction for future dedicated databases or regions.

## Consequences

Efficient SME SaaS operation and migrations, with strict engineering discipline required. Cross-tenant tests and tenant-scoped caches/jobs/files are mandatory.
