# Release Process

## Versioning

Semantic Versioning:

- patch: compatible defect, security, documentation, or operational correction
- minor: backward-compatible product capability
- major: intentionally breaking product/platform contract

## Pre-release checklist

- acceptance criteria complete
- lint, typecheck, tests, build, and database validation pass
- migration reviewed and tested on representative data
- tenant-isolation and permission tests pass
- security findings triaged
- manual QA complete
- API/OpenAPI, docs, current status, and changelog updated
- telemetry and support runbook ready
- deployment and rollback/forward-fix plan documented
- backup/restore implications reviewed

## Deployment

Use backward-compatible deployment ordering. Database migration, API, workers, and web rollout must tolerate mixed versions during the release window.

## Rollback

Prefer forward fixes after data migrations. Never assume application rollback can safely reverse a schema or posted transaction. Record migration and release checkpoints.

## Tagging

Tag only after release validation and production acceptance. Use `vMAJOR.MINOR.PATCH`.
