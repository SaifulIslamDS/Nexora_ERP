# Environment and Local Setup

## Supported baseline

- Node.js 24 LTS
- pnpm 11.12.0 through Corepack
- Docker Desktop or a compatible Docker runtime
- PostgreSQL 17 and Redis 7 for local development
- Windows 11, macOS, or Linux

The repository enforces pnpm. Do not generate npm or Yarn lockfiles.

## Windows PowerShell setup

```powershell
corepack enable
corepack prepare pnpm@11.12.0 --activate
pnpm --version

Copy-Item .env.example .env
Copy-Item apps/api/.env.example apps/api/.env
Copy-Item apps/web/.env.example apps/web/.env.local

pnpm install
docker compose up -d
pnpm db:validate
pnpm dev
```

When PowerShell execution policy blocks a pnpm shim, use `pnpm.cmd` or repair Corepack from an administrator terminal. Do not weaken machine-wide security policy only to run the project.

## Bash setup

```bash
corepack enable
corepack prepare pnpm@11.12.0 --activate
cp .env.example .env
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
pnpm install
docker compose up -d
pnpm db:validate
pnpm dev
```

## Environment ownership

- root `.env` supplies Docker Compose and can serve as an API fallback
- `apps/api/.env` contains API runtime variables
- `apps/web/.env.local` contains browser-safe `NEXT_PUBLIC_*` variables only
- production secrets belong in a managed secret store, never Git or build logs

## Lockfile policy

`pnpm-lock.yaml` is committed and CI installs with `--frozen-lockfile`. Every dependency change must update and review the lockfile in the same change. Never hand-edit the lockfile.

## Local ports

| Service | Default |
|---|---:|
| Web | 3000 |
| API | 4000 |
| PostgreSQL | 5432 |
| Redis | 6379 |

## Useful commands

```bash
pnpm dev
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm check
pnpm clean
pnpm db:generate
pnpm db:validate
pnpm db:migrate
pnpm db:studio
```
