# Domain Boundaries

## Platform ownership

Platform Core owns tenant, organization, branch, identity, membership, role, permission, module entitlement, feature configuration, approval definitions, notifications, document metadata, audit, search, localization, and integration credentials.

## Business ownership

- CRM owns leads, opportunities, interactions, and pipeline state.
- Sales owns quotations, orders, pricing application, fulfillment request, returns, and commission basis.
- Procurement owns requisitions, sourcing, supplier quotations, purchase orders, and supplier evaluation.
- Inventory owns stock locations, stock movements, reservations, traceability, counting, and valuation inputs.
- Finance owns accounting policy, journals, ledgers, periods, receivables, payables, bank, tax, assets, budget, and financial reporting.
- HCM owns employee lifecycle, workforce policy, attendance, leave, payroll inputs/output, performance, and learning.
- Projects owns projects, delivery work, resources, time, budgets, project billing basis, and project margin.
- Service owns cases, SLA, support activity, field work, warranty, and resolution.
- Manufacturing owns product structures, production planning/execution, WIP, production consumption/output, and production cost basis.
- Quality owns specifications, inspection evidence, nonconformance, CAPA, and quality release state.
- Commerce owns store/channel carts, checkout, POS session, subscription lifecycle, and channel synchronization.
- GRC owns risk, controls, policy, compliance evidence, incidents, and audit programs.

## Cross-domain rules

- One module may reference another module’s public identifier but cannot mutate its tables directly.
- Cross-domain state changes occur through an application service or event contract.
- Finance posting consumes approved source documents but owns journals.
- Inventory owns stock movement; sales, procurement, manufacturing, and service request movement through contracts.
- Posted transactions are not edited by another module.
- Shared master data requires explicit ownership and lifecycle rules.
- Reporting may read curated projections, replicas, or warehouse models; it must not embed transactional business logic.
