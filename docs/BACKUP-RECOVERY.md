# Backup and Recovery

## Objectives

Before production, define service-specific recovery point and recovery time objectives based on customer tier and regulatory needs.

## Required coverage

- PostgreSQL automated backups and point-in-time recovery
- object-storage versioning and retention
- configuration and secret recovery procedures
- infrastructure-as-code source and state protection
- audit, webhook, and job evidence appropriate to retention requirements

## Restore testing

A backup is not accepted until restoration is tested in an isolated environment. Tests must verify schema, tenant isolation, critical record counts, financial balance checks, object references, and application startup.

## Incident recovery

Document decision authority, customer communication, containment, restoration, validation, and post-incident review. Financial and inventory data should favor verified forward correction over unsafe rollback.
