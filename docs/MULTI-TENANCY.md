# Multi-Tenancy

## Model

Nexora starts with a shared application and shared PostgreSQL database using tenant-keyed rows. The design must allow selected enterprise tenants to move to dedicated databases or regions later.

## Tenant resolution

Tenant context comes from authenticated membership and selected organization context, not an arbitrary request payload. The resolved context includes tenant, user, membership, organization, branch, permissions, feature entitlements, and request ID.

## Isolation boundaries

Tenant isolation applies to:

- database reads and writes
- caches and locks
- queues and scheduled jobs
- file/object storage
- search indexes
- reports and exports
- logs, metrics, traces, and support tooling
- webhooks and integration credentials
- AI context and vector/search stores

## Required tests

- tenant A cannot query tenant B by guessed ID
- tenant A cannot update/delete tenant B
- cross-tenant list, search, aggregate, export, file, and audit access is blocked
- cache and idempotency collisions do not cross tenants
- background jobs restore and verify tenant context
- platform support access is explicit, time-bound, audited, and least-privileged

## Future enterprise isolation

The tenant-routing abstraction should support:

- shared database/shared schema
- dedicated database
- region-specific deployment
- customer-managed encryption key or dedicated object-storage namespace

Do not implement these modes until commercial need is confirmed, but avoid code that makes them impossible.
