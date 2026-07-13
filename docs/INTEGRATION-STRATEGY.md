# Integration Strategy

## Public API

- versioned REST/OpenAPI initially
- stable resource identifiers
- pagination, filtering, sorting, field selection, and consistent errors
- idempotency for retryable commands
- documented rate limits and scopes
- integration credentials isolated per tenant and environment

## Webhooks

- tenant-selectable events
- signed payloads with timestamp and replay window
- delivery attempts, exponential backoff, dead-letter state, and manual replay
- no sensitive fields unless explicitly required and authorized
- versioned event schemas

## Internal events

Use domain events inside the modular monolith and transactional outbox for reliable asynchronous/external publication. Consumers must be idempotent.

## Imports and exports

Small imports may be synchronous with validation preview. Large imports and exports are jobs with progress, row-level errors, resumability, tenant scope, signed download, expiry, and audit.

## Connectors

Future connectors include banking, payment, tax/e-invoicing, e-commerce, logistics, attendance devices, payroll, email/SMS/WhatsApp, identity providers, BI/data warehouse, and industry platforms. Provider clients remain behind module-owned interfaces.
