# Nexora ERP

**Nexora ERP** is a modern, modular, multi-tenant SaaS ERP platform designed for growing SMEs, mid-market organizations, and future industry-specific editions.

This repository is the Codex-ready foundation for a long-lived product. It deliberately begins as a **modular monolith** with strict domain boundaries, shared platform services, tenant-safe data patterns, and a professional corporate design system. Modules can later be extracted into services when real scale or team ownership requires it.

## Current status

- Version: `0.1.0`
- Stage: Foundation bootstrap
- Production business workflows: Not implemented yet
- Frontend: Corporate dashboard shell and module catalog
- API: NestJS platform shell, health endpoint, OpenAPI, module registry
- Database: PostgreSQL + Prisma 7 foundational multi-tenant schema
- Package manager: pnpm 11
- Workflow: ChatGPT plans and specifies; Codex implements, validates, reviews, and prepares release artifacts

## Technology foundation

| Layer | Choice |
|---|---|
| Monorepo | pnpm workspaces + Turborepo |
| Web | Next.js 16 App Router + React 19 + Tailwind CSS 4 |
| API | NestJS 11 + REST/OpenAPI |
| Data | PostgreSQL + Prisma ORM 7 |
| Cache and jobs | Redis-ready foundation |
| Validation/contracts | TypeScript + Zod-ready shared contracts |
| Quality | Biome, TypeScript, Node test runner, CI |
| Local infrastructure | Docker Compose |

## Repository map

```text
Nexora_ERP/
├── apps/
│   ├── api/                  # NestJS API and domain modules
│   └── web/                  # Next.js ERP application shell
├── packages/
│   ├── contracts/            # Shared API/domain contracts
│   ├── database/             # Prisma schema and database tooling
│   ├── domain/               # Module catalog and domain metadata
│   ├── typescript-config/    # Shared TypeScript configuration
│   └── ui/                   # Reusable corporate UI primitives
├── docs/                     # Product, architecture, roadmap, security, QA
├── scripts/                  # Repository maintenance scripts
├── tests/                    # Cross-workspace architectural tests
├── AGENTS.md                 # Canonical Codex instructions
└── docker-compose.yml        # PostgreSQL and Redis for local development
```

## Start locally

### Prerequisites

- Node.js 24 LTS
- Corepack enabled
- Docker Desktop or compatible Docker runtime

### Commands

Windows PowerShell:

```powershell
corepack enable
corepack prepare pnpm@11.12.0 --activate
Copy-Item .env.example .env
Copy-Item apps/api/.env.example apps/api/.env
Copy-Item apps/web/.env.example apps/web/.env.local
pnpm install
docker compose up -d
pnpm db:validate
pnpm dev
```

See [`docs/ENVIRONMENT.md`](./docs/ENVIRONMENT.md) for Bash commands, environment ownership, and the committed-lockfile policy.

Open:

- Web: `http://localhost:3000`
- API: `http://localhost:4000/api/v1`
- API documentation: `http://localhost:4000/docs`

Before every commit:

```bash
pnpm check
```

## Essential reading order

1. [`AGENTS.md`](./AGENTS.md)
2. [`docs/CURRENT-STATUS.md`](./docs/CURRENT-STATUS.md)
3. [`docs/PRODUCT-SPECIFICATION.md`](./docs/PRODUCT-SPECIFICATION.md)
4. [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md)
5. [`docs/MODULE-CATALOG.md`](./docs/MODULE-CATALOG.md)
6. [`docs/SECURITY-ARCHITECTURE.md`](./docs/SECURITY-ARCHITECTURE.md)
7. [`docs/DEVELOPMENT-WORKFLOW.md`](./docs/DEVELOPMENT-WORKFLOW.md)
8. [`docs/ROADMAP.md`](./docs/ROADMAP.md)

## Product rule

Nexora is not a collection of disconnected mini-apps. Every module must use the shared tenant context, identity and permissions, approvals, documents, notifications, audit trail, reporting dimensions, and integration patterns.

## License

This starter is configured as proprietary software. See [`LICENSE.md`](./LICENSE.md).
