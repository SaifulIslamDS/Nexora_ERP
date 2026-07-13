# ADR 0001: Modular Monolith First

- Status: Accepted
- Date: 2026-07-13

## Decision

Build the initial ERP API as a modular monolith with explicit domain boundaries in one deployable API. Keep the web separately deployable. Extract services only after measured operational or organizational need.

## Consequences

Faster development, simpler transactions, lower infrastructure cost, and easier refactoring now. Boundaries, events, data ownership, and contracts must be enforced to prevent a distributed monolith later.
