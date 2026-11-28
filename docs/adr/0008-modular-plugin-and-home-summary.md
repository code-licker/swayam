# 0008 — Strictly Isolated Modules + Swayam Home Day-Summary Contract

- **Status:** Accepted
- **Date:** 2026-11-28

## Context
Swayam will expand from Journaling (MVP) into Exercise, Accounting, and other life-tracking modules, and users want a unified Home overview showing daily highlights from all enabled modules without creating tight coupling between module codebases.

## Decision
1. Place every feature module under `packages/modules/<name>/` with isolated SQL table prefixes (`jrn_`, `exc_`, `acc_`), isolated i18n namespaces, and separate `docs/modules/<name>/` documentation.
2. Forbid direct cross-module imports.
3. Expose `SwayamModuleManifest.getDaySummary(isoDate): Promise<DaySummaryCard | null>` in `@swayam/core` so the core **Swayam Home** shell aggregates daily snapshots (journal reflection, workout summary, expense totals/balance) cleanly across enabled modules.

## Consequences
- **Positive:** Any module can be developed, tested, enabled, disabled, or routed to its own database independently while still powering a cohesive unified daily home view.
- **Negative:** Cross-module analytics beyond daily summaries (e.g. correlating workouts with mood scores) must read through `@swayam/core` query contracts rather than direct SQL joins across modules.
