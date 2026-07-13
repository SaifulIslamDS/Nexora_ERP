# AGENTS.md — Nexora ERP Codex Instructions

This file is the canonical instruction set for coding agents working in this repository. Read it before planning or editing code.

## 1. Product mission

Build Nexora ERP as a secure, professional, modular, multi-tenant SaaS platform that can grow from SME operations into mid-market and enterprise use cases without sacrificing data integrity, maintainability, or user experience.

## 2. Required reading order

Before changing code, read:

1. `docs/CURRENT-STATUS.md`
2. `docs/PRODUCT-SPECIFICATION.md`
3. `docs/ARCHITECTURE.md`
4. `docs/MODULE-CATALOG.md`
5. `docs/DOMAIN-BOUNDARIES.md`
6. `docs/SECURITY-ARCHITECTURE.md`
7. `docs/DEVELOPMENT-WORKFLOW.md`
8. The relevant module document under `docs/modules/`
9. The relevant ADR under `docs/decisions/`

## 3. Delivery workflow

For every task:

1. Inspect the repository and relevant documentation.
2. Restate the objective, scope, risks, and acceptance criteria.
3. Produce a small implementation plan before editing.
4. Change only what the task requires.
5. Add or update tests for business rules and regressions.
6. Run `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm build`.
7. Run a self-review focused on security, tenant isolation, data integrity, accessibility, and unintended scope.
8. Update documentation when behavior, architecture, configuration, or workflow changes.
9. Report changed files, validations, remaining risks, and recommended next task.

Never claim a validation passed unless it was actually run.

## 4. Architectural rules

- Start as a modular monolith. Do not create microservices without an approved ADR and measured need.
- Domain modules may depend on platform abstractions and shared contracts, not on another domain module’s internal implementation.
- Cross-domain communication must use stable application services, contracts, or domain events.
- Keep controllers thin. Business rules belong in application/domain services.
- Keep React pages and components free of core business rules.
- Prefer server components for read-heavy pages; use client components only for interactivity.
- Every external API must be versioned and documented.
- Use the outbox pattern for reliable external event publication when transactions are involved.
- Design operations to be idempotent where retries are possible.

## 5. Multi-tenancy rules — mandatory

- Every tenant-owned record must carry `tenantId` directly or inherit it through an enforced database relationship.
- Never accept `tenantId` from an untrusted request body as the source of truth.
- Resolve tenant context from authenticated membership and request context.
- Every tenant-scoped query, command, cache key, job payload, audit record, export, and object-storage path must include tenant scope.
- Tests must prove that one tenant cannot read, modify, export, or infer another tenant’s data.
- Global records must be explicitly documented and must not accidentally expose tenant data.

## 6. Security and financial integrity

- Deny by default. Authorization is server-side and permission-based.
- Never log secrets, passwords, tokens, sensitive personal data, or full payment credentials.
- Encrypt secrets and sensitive data using managed services in production.
- Financial entries must be immutable after posting; corrections use reversal or adjustment records.
- Inventory movements must be append-only transactions; balances are derived or transactionally maintained.
- Audit trails must be tamper-evident in design and cannot depend only on UI history.
- Validate all external inputs and sanitize rendered rich content.

## 7. Database rules

- PostgreSQL is the system of record.
- Use UUIDs for public and cross-service identifiers.
- Store timestamps in UTC and retain business timezone context where required.
- Use decimal types for money and quantities; never binary floating point.
- Schema migrations must be reviewed, backward-compatible during deployment, and safe for existing data.
- Do not delete or rename populated columns in one deployment. Use expand–migrate–contract.
- Add indexes based on query patterns, tenant scope, and measured need.

## 8. UI and design rules

- Preserve the corporate visual language defined in `docs/UI-UX-DESIGN-SYSTEM.md`.
- Use shared UI primitives from `@nexora/ui` before creating local variants.
- Favor clarity, density, hierarchy, and predictable interactions over decorative effects.
- Use restrained radii, subtle borders, low shadows, and accessible contrast.
- All workflows must support keyboard navigation, visible focus, loading, empty, error, success, and permission-denied states.
- Do not introduce a consumer-style gradient-heavy or glassmorphism aesthetic.

## 9. Module implementation rules

A module is not complete until it includes, as applicable:

- tenant scope and organization/branch scope
- permissions and role mapping
- validation and error model
- audit events
- approval integration
- document/attachment integration
- notification events
- reporting dimensions
- import/export implications
- API contract and OpenAPI updates
- unit, integration, tenant-isolation, and UI tests
- observability and operational notes
- module documentation

## 10. Versioning and commits

- Follow Semantic Versioning.
- Use Conventional Commits: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`, `perf:`, `security:`.
- Keep commits small and coherent.
- Bootstrap may be committed directly to `main`. Before the first production environment, protect `main` and require CI/PR review.
- Do not create release tags unless release acceptance criteria pass.

## 11. Prohibited shortcuts

- No hard-coded production credentials or tenant identifiers.
- No authorization that exists only in the browser.
- No direct database access from the web app.
- No new package without explaining why the existing stack is insufficient.
- No `any` to bypass unresolved types unless narrowly isolated and documented.
- No destructive migration, silent data correction, or fake seed data in production paths.
- No broad refactor bundled with a small feature request.
- No documentation file in the repository root except the established root governance files.

## 12. Completion report format

Return:

- Summary
- Scope completed
- Files changed
- Database/API impact
- Security and tenant-isolation review
- Commands run and results
- Manual QA performed
- Remaining risks or follow-up
- Suggested Conventional Commit message
