# Testing Strategy

## Quality pyramid

1. domain unit tests for policies, calculations, state transitions, and invariants
2. application tests for commands, queries, permissions, approvals, and events
3. database integration tests against PostgreSQL
4. API contract and authorization tests
5. tenant-isolation tests across every data path
6. component and accessibility tests
7. end-to-end tests for critical business journeys
8. load, resilience, migration, backup, and security tests before production scale

## Mandatory critical-path tests

- order-to-cash
- procure-to-pay
- record-to-report
- inventory receipt, reservation, movement, count, and valuation
- payroll or sensitive HR workflows when added
- production issue/receipt and quality release when added
- approval delegation and segregation of duties
- posting, reversal, period lock, duplicate prevention, and idempotent retry
- tenant isolation for CRUD, aggregates, exports, files, jobs, and integrations

## Release gate

A release cannot pass with failing lint, typecheck, tests, build, database validation, migration review, or unresolved critical/high security findings. Manual QA evidence is required for user-visible flows.

## Test data

Use deterministic factories and synthetic data. Never copy production personal or financial data into development or CI.
