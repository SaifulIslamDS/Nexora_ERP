# UI/UX Design System

## Direction

Nexora uses a professional corporate visual language: calm, precise, information-dense, and suitable for daily finance and operations work. The foundation avoids decorative consumer-SaaS styling.

## Visual principles

- deep navy navigation and restrained blue actions
- white work surfaces on a cool slate background
- subtle 1px borders and low shadows
- compact radii: generally 6–9px
- clear hierarchy through typography and spacing
- tables, filters, forms, and status are first-class
- animation is brief and functional
- charts emphasize comparison and exceptions, not decoration

## Typography

- Manrope for headings and KPI values
- Inter for interface, tables, forms, and body text
- tabular numerals for financial and quantitative columns when implemented

## Core tokens

- Navy 950 `#0A1730`
- Navy 900 `#102343`
- Primary blue `#1F5FAE`
- Action blue `#2674D9`
- Slate text `#344054`
- Muted text `#667085`
- Border `#E4E7EC`
- Canvas `#F2F4F7`
- Success `#14804A`
- Warning `#B54708`
- Error `#B42318`

Tokens live in `apps/web/src/app/globals.css` and will later move into a dedicated token package when multiple clients require them.

## Required component states

Every interactive component must define default, hover, focus, active, disabled, loading, error, and permission-denied behavior. Data surfaces also require empty, no-results, stale, partial, and offline states where applicable.

## ERP interaction standards

- preserve user filters and column preferences
- support keyboard navigation and bulk selection
- provide clear document status and posting/approval state
- separate draft, approved, posted, reversed, cancelled, and archived states
- destructive or irreversible actions require explicit wording and reason
- show organization, branch, currency, timezone, and reporting period context
- do not rely on color alone
- meet WCAG 2.2 AA target

## Responsive strategy

Desktop is primary for dense operational workflows. Tablet and mobile support approvals, dashboards, self-service, scanning, and field work. Do not compress complex desktop tables into unusable mobile layouts; provide task-specific alternatives.
