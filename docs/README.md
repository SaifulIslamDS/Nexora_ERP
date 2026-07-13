# Nexora ERP Documentation

This directory is the active source of product and engineering truth.

## Core documents

- `CURRENT-STATUS.md` — what exists now
- `PRODUCT-VISION.md` — long-term positioning and principles
- `PRODUCT-SPECIFICATION.md` — scope, actors, platform capabilities, and quality attributes
- `MODULE-CATALOG.md` — complete module portfolio and dependencies
- `ARCHITECTURE.md` — system structure and evolution path
- `DOMAIN-BOUNDARIES.md` — ownership and cross-module rules
- `DATA-ARCHITECTURE.md` — tenant-safe PostgreSQL patterns and financial integrity
- `MULTI-TENANCY.md` — isolation model
- `SECURITY-ARCHITECTURE.md` — threats, controls, and secure defaults
- `UI-UX-DESIGN-SYSTEM.md` — corporate product experience
- `TESTING-STRATEGY.md` — quality pyramid and release gates
- `VALIDATION-REPORT.md` — bootstrap commands, results, and database validation note
- `API-STANDARDS.md` — versioned API and error conventions
- `ENVIRONMENT.md` — Windows/Linux setup and environment ownership
- `LOCALIZATION.md` — locale, currency, tax, payroll, and country-pack boundaries
- `BACKUP-RECOVERY.md` — recovery requirements and restore testing
- `OBSERVABILITY.md` — logs, metrics, traces, and operational readiness
- `INTEGRATION-STRATEGY.md` — APIs, webhooks, events, imports, and connectors
- `DEVELOPMENT-WORKFLOW.md` — day-to-day engineering process
- `CODEX-ONBOARDING.md` — exact workflow for Codex tasks
- `RELEASE-PROCESS.md` — version, migration, deployment, and rollback rules
- `ROADMAP.md` — phased product development
- `PROJECT-CONTINUATION.md` — compact context for continuing in a new chat

## Module documents

The `modules/` directory groups detailed expectations for platform, revenue, operations, finance, people, services, manufacturing, commerce, governance, intelligence, and industry editions.

## Decisions

Architecture Decision Records under `decisions/` explain durable choices. Update or supersede an ADR rather than silently violating it.
