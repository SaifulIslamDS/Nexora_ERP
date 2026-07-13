# Localization and Country Packs

Nexora separates core business concepts from country-specific tax, payroll, invoicing, statutory reporting, language, calendar, and document requirements.

## Core rules

- store locale, timezone, currency, and legal-entity context explicitly
- never assume one date, number, address, tax, or name format
- use ISO identifiers where available
- preserve source currency and exchange-rate evidence
- localize display text without embedding translated strings in domain logic
- treat payroll, tax, e-invoicing, and statutory reports as reviewed country packs

A country pack may configure rules and add integrations or reports, but must not fork shared financial or security foundations.
