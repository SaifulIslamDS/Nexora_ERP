# Bootstrap Validation Report

## Baseline

- Repository version: `0.1.0`
- Validation date: 2026-07-13
- Target runtime: Node.js 24 LTS
- Package manager: pnpm 11.12.0

## Completed checks

| Check | Result |
|---|---|
| `pnpm install` | Passed; lockfile generated and committed |
| `pnpm lint` | Passed |
| `pnpm typecheck` | Passed across all workspace packages |
| `pnpm test` | Passed; 3 architectural tests |
| `pnpm build` | Passed for the Next.js web app, NestJS API, and shared packages |
| `pnpm check` | Passed |
| Production web routes | `/`, `/_not-found`, `/icon.svg`, and `/modules` built successfully |

## Database validation note

The Prisma schema is included and `pnpm db:validate` is part of CI. During starter generation, the isolated build environment could not resolve `binaries.prisma.sh`, so the Prisma schema-engine binary could not be downloaded for this one command. This was an external network/DNS limitation, not a schema error returned by Prisma.

Run the following in a network-enabled Node.js 24 environment before the first database migration:

```bash
pnpm db:validate
pnpm db:generate
```

Do not create the first migration unless both commands pass.

## Scope boundary

These checks validate the starter foundation only. Authentication, tenant enforcement, RBAC, operational CRUD, posting engines, migrations, and production infrastructure are intentionally not implemented in version `0.1.0`.
