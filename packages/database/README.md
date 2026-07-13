# @nexora/database

Foundational PostgreSQL and Prisma schema for Nexora ERP.

The schema establishes tenant, organization, branch, user membership, RBAC, module entitlement, audit, outbox, idempotency, business-partner, product, and warehouse patterns. Transactional module schemas must follow the rules in `docs/DATA-ARCHITECTURE.md`.

```bash
pnpm db:validate
pnpm db:generate
pnpm db:migrate
```

Do not create production migrations until the first platform identity and tenant-context task is approved.
