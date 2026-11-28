# Future Modules & Swayam Home Composition Spec

While the MVP focuses exclusively on **Journaling**, every foundational contract in `@swayam/core` is built for multi-module expansion.

---

## 1. Unified Swayam Home (`getDaySummary` Contract)

When multiple modules are enabled, the **Swayam Home** screen shows a single cohesive **Today / Selected Date** view assembled from each module's `SwayamModuleManifest.getDaySummary(isoDate)` card:

```text
┌─────────────────────────────────────────────┐
│  Swayam Home  •  29 Jan 2027                │
├─────────────────────────────────────────────┤
│  [Journaling]  ★★★★☆                        │
│  "Morning run along the lake..."            │
├─────────────────────────────────────────────┤
│  [Exercise]    45 min • Upper Body          │
│  4 exercises • 320 kcal • Streak: 6 days    │
├─────────────────────────────────────────────┤
│  [Accounting]  ₹640 spent today             │
│  Balance: ₹24,500 • Recent: Coffee, Metro   │
└─────────────────────────────────────────────┘
```

**Architectural Rule:** Modules remain 100% isolated (`packages/modules/*` never import each other). Only the core shell iterates over registered enabled modules.

---

## 2. Planned Future Modules

### A. Exercise Module (`@swayam/module-exercise`)
- **Table Prefix:** `exc_`
- **i18n Namespace:** `exercise`
- **Docs Location:** `docs/modules/exercise/` (to be created when started)
- **Planned Scope:** Workout logging (sets/reps/duration/cardio), exercise library, rest timer, progress streaks, and `getDaySummary(date)` emitting workout count, duration, and active streak.

### B. Accounting Module (`@swayam/module-accounting`)
- **Table Prefix:** `acc_`
- **i18n Namespace:** `accounting`
- **Docs Location:** `docs/modules/accounting/` (to be created when started)
- **Planned Scope:** Double-entry or category expense/income ledger, multi-account balances, budgets, optional future scan/OCR of the `jagruk-journal-27` monthly *Expenses* grid, and `getDaySummary(date)` emitting total daily spend, current balance, and 2–3 most recent transactions.

### C. Journaling v2 Extensions (Inside `@swayam/module-journaling`)
- Scanning the **Monthly Road-Map Spread** (8-habit grid + Monthly Finds + Holidays) and **Goals 2027** (`Financial / Personal / Professional` `WHAT / WHY / HOW` pillars).
