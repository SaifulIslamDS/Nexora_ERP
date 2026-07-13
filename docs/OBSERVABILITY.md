# Observability

## Goals

Detect failures before customers report them, trace a business operation across modules, protect sensitive data, and provide enough evidence for support and audit.

## Standards

- structured JSON logs in deployed environments
- request/correlation ID propagated through API, jobs, integrations, and outbox events
- tenant identifier may be recorded as a controlled identifier, never tenant secrets or sensitive payloads
- metrics for latency, error rate, throughput, saturation, queue delay, job failure, webhook delivery, and database health
- traces for critical cross-service and high-latency operations
- business metrics for posting failures, approval backlog, integration errors, and reconciliation exceptions

## Health

Separate liveness, readiness, dependency health, and deep diagnostic endpoints. Public health output must not expose secrets or infrastructure details.

## Alerting

Alerts must be actionable, severity-based, deduplicated, and connected to runbooks. Availability, tenant-isolation anomalies, posting failures, queue buildup, failed backups, and elevated authorization failures receive high priority.
