# Data Architecture

## System of record

PostgreSQL is the primary transactional system. Prisma manages schema and typed access. Large analytics workloads eventually use read replicas, CDC, and a separate analytical store.

## Tenant pattern

- tenant-owned tables include `tenantId`
- tenant-scoped unique constraints include `tenantId`
- common indexes begin with `tenantId` when queries are tenant-first
- repository methods require resolved tenant context
- global tables are rare, explicit, and reviewed
- object keys, cache keys, jobs, exports, logs, and search indexes include tenant scope

## Identifier pattern

- UUID for public and cross-boundary identity
- business document numbers are tenant-configurable and separately unique
- never expose sequential internal identifiers as access control

## Time and money

- timestamps stored as UTC `timestamptz`
- retain business date, posting date, period, and timezone when required
- ISO currency codes
- decimal/numeric values for money, rate, quantity, and exchange rate
- rounding policy is explicit by currency and transaction type

## Financial and inventory integrity

- draft documents may change; posted documents are immutable
- corrections use reversal, return, credit, adjustment, or new version
- journal debits must equal credits per posting transaction
- inventory balances originate from movement records
- stock reservation is distinct from physical movement
- period closure, lock dates, and permission checks are server-side
- every posting has source references, actor, timestamp, and audit/event evidence

## Migration policy

Use expand–migrate–contract:

1. add compatible schema
2. deploy code that supports old and new states
3. backfill with observable, restartable jobs
4. verify data and application behavior
5. switch reads/writes
6. remove obsolete schema in a later release

Every migration needs data-volume assumptions, lock assessment, rollback/forward-fix strategy, and backup/restore considerations.

## Reporting

Operational reports use indexed transactional queries or projections. Cross-domain analytical reporting should move toward a semantic layer and warehouse instead of unrestricted joins against production tables.
