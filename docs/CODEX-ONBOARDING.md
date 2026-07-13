# Codex Onboarding

## Repository bootstrap prompt

Use this after opening the repository in Codex:

```text
Read AGENTS.md and the active documents under docs/, beginning with CURRENT-STATUS.md, PRODUCT-SPECIFICATION.md, ARCHITECTURE.md, MODULE-CATALOG.md, SECURITY-ARCHITECTURE.md, DEVELOPMENT-WORKFLOW.md, and ROADMAP.md.

Inspect the repository without editing. Verify the pnpm workspace, Next.js web app, NestJS API, shared packages, Prisma schema, Docker services, CI, and existing validation commands.

Return:
1. current architecture summary;
2. what is implemented versus documentation-only;
3. inconsistencies, build risks, security risks, tenant-isolation risks, and dependency issues;
4. recommended first small task for v0.2.0;
5. exact acceptance criteria and files likely involved.

Do not implement anything yet.
```

## Task prompt template

```text
Task: <one small task>
Purpose: <business and architectural reason>
Read first: AGENTS.md, <specific docs and files>
In scope: <exact scope>
Out of scope: <explicit exclusions>
Acceptance criteria:
- <criterion>
- <criterion>

Before editing, inspect the relevant implementation and return a concise plan. Then implement only the approved scope. Add tests, run pnpm lint, pnpm typecheck, pnpm test, pnpm build, and any database validation needed. Self-review security, tenant isolation, data integrity, accessibility, and regression risk. Return changed files, command results, manual QA, remaining risks, and a Conventional Commit message.
```

## First recommended Codex task

Audit the starter repository and fix only confirmed bootstrap validation issues. Do not implement authentication or business CRUD in the same task.
