# Journaling Module (`@swayam/module-journaling`)

The **Journaling** module is Swayam's MVP core module. It bridges physical paper journaling (such as the 2027 Jagruk Journal) with a private, searchable, Daylio-style digital reflection companion powered by 100% open-source on-device AI.

## Documents in This Module
- [Requirements](./requirements.md) — MVP functional & non-functional requirements
- [Database Schema](./schema.md) — Portable Drizzle schema (SQLite + PostgreSQL), FTS5 / `tsvector` search, and photo paths
- [UI Specification](./ui-spec.md) — Guided viewfinder, review/edit flow, Timeline Feed, Calendar Heatmap, and Stats
- [Local AI Pipeline](./ai-pipeline.md) — Pure FOSS perspective deskew, region-cropping, PaddleOCR/ONNX, star detection, and optional `llama.cpp` VLM

## Module Boundaries
- **Package:** `packages/modules/journaling`
- **Table Prefix:** `jrn_`
- **i18n Namespace:** `journaling` (`packages/i18n/locales/<lang>/journaling.json`)
- **Cross-Module Contract:** Implements `SwayamModuleManifest.getDaySummary(isoDate)` returning the day's star rating and reflection preview for **Swayam Home**.
