# API Standards

## Style

Nexora begins with versioned REST APIs documented through OpenAPI. The initial prefix is `/api/v1`.

## Resource rules

- use nouns for resources and explicit command endpoints only when a state transition is not cleanly represented by CRUD
- use UUID identifiers and never infer authorization from identifier secrecy
- support consistent pagination, filtering, sorting, and date-range semantics
- return UTC timestamps in ISO 8601 format
- represent money with currency and decimal-safe values
- expose document status and posting state explicitly

## Error model

Errors include a stable machine code, safe user-facing message, optional field/details map, and request ID. Never expose stack traces, SQL, tokens, secrets, or cross-tenant identifiers.

## Security

- authenticate before tenant resolution
- authorize each operation server-side
- derive tenant scope from trusted membership context
- rate-limit public and sensitive endpoints
- validate DTOs and reject unknown fields
- use idempotency keys for retryable material commands
- audit sensitive reads, exports, approvals, posting, reversal, and administration

## Compatibility

Additive changes are preferred. Breaking request, response, event, or behavioral changes require versioning, migration guidance, deprecation period, and an approved release decision.

## OpenAPI

Controllers must keep operation summaries, authentication requirements, status codes, and schema descriptions current. OpenAPI is a contract, not decorative documentation.
