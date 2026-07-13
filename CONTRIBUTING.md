# Contributing to Nexora ERP

Nexora ERP uses specification-first, test-backed development.

## Before coding

- Read `AGENTS.md` and the relevant documents under `docs/`.
- Create or confirm acceptance criteria.
- Identify tenant, permission, audit, workflow, reporting, and migration impacts.

## Quality gate

```bash
pnpm check
```

All changes must preserve tenant isolation, authorization, data integrity, accessibility, and backward-compatible deployment.

## Commit format

Use Conventional Commits, for example:

```text
feat(inventory): add warehouse transfer draft workflow
fix(finance): prevent duplicate receipt posting
security(iam): enforce branch scope in role assignments
```

## Pull requests

A pull request should contain one coherent product change, linked acceptance criteria, test evidence, migration notes, screenshots for UI changes, and rollback considerations.
