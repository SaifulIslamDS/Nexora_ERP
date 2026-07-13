# Current Status

## Release

- Product: Nexora ERP
- Repository: `Nexora_ERP`
- Version: `0.1.0`
- Date: 2026-07-13
- Stage: Foundational starter repository

## Implemented

- pnpm workspace and Turborepo task orchestration
- Next.js corporate dashboard shell and module portfolio page
- shared corporate UI primitives and design tokens
- NestJS API shell with health and module-registry endpoints
- OpenAPI documentation at `/docs`
- platform and domain module boundaries as empty Nest modules
- Prisma 7 foundational multi-tenant schema
- PostgreSQL and Redis local Docker services
- Biome, TypeScript, architectural tests, and GitHub Actions CI
- Codex instructions, governance, security, architecture, QA, release, and roadmap documentation
- verified `pnpm-lock.yaml` committed and CI configured for frozen-lockfile installation

## Not implemented

- authentication, sessions, MFA, SSO, or password flows
- runtime tenant resolution and tenant-aware database access
- RBAC enforcement
- production database migrations or seed data
- operational CRUD workflows
- accounting, inventory posting, approvals, notifications, documents, reporting, jobs, or integrations
- production deployment infrastructure

## Immediate product risk

The visible dashboard is an architectural design preview with illustrative values. It must not be represented as connected to real business data.

## Next approved development milestone

`v0.2.0 — Identity, Tenant Context, RBAC and Organization Foundation`

The milestone should be delivered as small tasks in this sequence:

1. database migration baseline and development seed strategy
2. authentication architecture and provider decision
3. tenant, organization, branch, user, and membership services
4. request-scoped tenant context
5. RBAC permission evaluation and guards
6. tenant-isolation integration tests
7. organization and user-management UI skeleton
8. audit events for identity and administration changes

Do not begin CRM, sales, procurement, inventory, or finance CRUD before the tenant and authorization foundation passes its release gate.
