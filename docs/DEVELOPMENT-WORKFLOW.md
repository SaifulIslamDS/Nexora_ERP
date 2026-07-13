# Development Workflow

## Dual-channel workflow

### ChatGPT

Owns product framing, architecture, specification, roadmap, acceptance criteria, prioritization, and final decision support.

### Codex

Inspects the repository, plans a scoped task, implements it, runs validation, reviews code, fixes confirmed findings, and prepares release artifacts.

## One-task cycle

1. Select one small task from the current milestone.
2. Define purpose, in-scope/out-of-scope, dependencies, risks, and acceptance criteria.
3. Give Codex the exact task prompt.
4. Codex inspects before editing and returns a plan.
5. Codex implements and validates.
6. Review changed files, database/API impact, screenshots, tests, and remaining findings.
7. Fix confirmed issues.
8. Perform manual QA.
9. Commit with Conventional Commit format.
10. Update current status and changelog when the product state changes.

## Local commands

```bash
pnpm install
pnpm dev
pnpm db:validate
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm check
```

## Definition of done

A task is done only when its acceptance criteria, security/tenant analysis, tests, validation commands, documentation, and manual QA are complete. Compilation alone is not completion.
