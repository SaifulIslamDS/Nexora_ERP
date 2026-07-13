# Nexora ERP Roadmap

The roadmap is directional. Each version is refined into small Codex tasks before implementation.

## v0.1.0 — Foundation Starter — complete

- monorepo, quality tooling, CI, local infrastructure
- corporate web shell and module portfolio
- API shell and module boundaries
- foundational tenant/RBAC/audit/outbox schema
- product, architecture, security, QA, and Codex documentation

## v0.2.0 — Identity, Tenant Context, RBAC, and Organization

- migration baseline
- tenant, legal entity, organization, branch, user, and membership services
- authentication and session integration
- request tenant context
- permissions, roles, data scope, guards, and tenant-isolation tests
- platform administration UI foundation
- audit for identity and administration

## v0.3.0 — Master Data, Workflow, Documents, Notifications, Audit

- numbering, currencies, units, tax/reference data, custom fields
- approval definition and runtime
- document attachment service
- notification event and preference foundation
- global activity and audit viewer
- import/export job framework

## v0.4.0 — CRM and Business Partners

- customers, suppliers, contacts, leads, opportunities, activities
- ownership, assignments, pipeline, notes, documents, audit, import

## v0.5.0 — Sales Foundation

- quotation, pricing, sales order, approval, customer credit checks
- initial order-to-cash state model

## v0.6.0 — Procurement Foundation

- requisition, RFQ, comparison, purchase order, supplier approval
- initial procure-to-pay state model

## v0.7.0 — Inventory and Warehouse Foundation

- product/UOM, warehouse/bin, receipts, issues, transfers, reservations
- append-only stock movement, count, batch/serial-ready model

## v0.8.0 — Accounts Lite

- invoices, bills, receipts, payments, cash/bank, customer/supplier balances
- posting engine foundation, audit, duplicate prevention, basic P&L/cashflow

## v0.9.0 — Integrated SME Beta

- connected sales, purchase, inventory, and accounts workflows
- dashboards, reports, notifications, approvals, exports
- hardening, accessibility, performance, backup/restore, operational readiness

## v1.0.0 — Commercial SME ERP

- production-grade multi-tenant release
- subscription and module entitlement
- support operations, onboarding, documentation, security review

## v1.x — Workforce and Service Operations

Core HR, attendance, leave, payroll by localization, expenses, projects, timesheets, helpdesk, customer portal, assets, and budgets.

## v2.x — Advanced Finance, Warehouse, Commerce, and Automation

Full accounting, multi-currency, reconciliation, fixed assets, advanced warehouse, POS/e-commerce, subscriptions, report/workflow builder, and governed AI automation.

## v3.x — Manufacturing and Supply Chain

MRP, production, quality, maintenance, PLM, demand/supply planning, advanced costing, and garments/manufacturing editions.

## v4.x — Enterprise and Ecosystem

Consolidation, intercompany, SSO/SCIM, data residency, advanced GRC, warehouse/lake integration, extension marketplace, partner portal, and selective service extraction.
