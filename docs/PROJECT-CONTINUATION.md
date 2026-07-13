# Nexora ERP Project Continuation

## Product

Nexora ERP is a serious, highly scalable, modular SaaS ERP. The repository name is `Nexora_ERP`, package manager is pnpm, and the visual direction is professional corporate from the beginning.

## Architecture decision

Use a pnpm/Turborepo monorepo with Next.js web, NestJS API, PostgreSQL/Prisma, Redis-ready jobs/cache, shared contracts/UI, and a modular monolith that can later extract services based on measured need.

## Current version

`v0.1.0` foundational starter. No production business module or authentication is implemented. The dashboard values are illustrative.

## Non-negotiable rules

- tenant isolation everywhere
- server-side RBAC and data scope
- shared platform services for approvals, documents, notifications, audit, search, import/export, and integrations
- immutable posted finance and append-only stock movements
- professional dense corporate UI with accessible states
- one small task at a time through ChatGPT planning and Codex implementation/review
- run the full validation gate before every accepted commit

## Next milestone

`v0.2.0 — Identity, Tenant Context, RBAC and Organization Foundation`.

Start by asking Codex to audit the starter and fix only confirmed bootstrap validation issues. Then implement the migration baseline and tenant context in separate tasks.
