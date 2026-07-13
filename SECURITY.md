# Security Policy

Nexora ERP is intended to process operational, employee, customer, supplier, inventory, and financial data. Security issues must be handled privately.

## Reporting

Do not open public issues for suspected vulnerabilities. Report them privately to the repository owner with:

- affected component and version
- reproduction steps
- impact assessment
- suggested remediation, when available

## Baseline controls

- server-side authorization and deny-by-default permissions
- tenant isolation at every storage and processing boundary
- MFA-ready identity design
- secret management outside source control
- encrypted transport and managed encryption at rest
- immutable financial posting and audit records
- dependency and container scanning in CI/CD
- tested backup, restore, retention, and incident procedures before production

See `docs/SECURITY-ARCHITECTURE.md` for the complete model.
