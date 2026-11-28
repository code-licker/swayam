# Swayam — Step-by-Step Development Guide

This guide walks from the clean Phase 0 documentation & monorepo baseline to the MVP Mobile release and beyond.

---

## Phase 0 — Clean Foundation (Current State)
- Monorepo initialized with `pnpm` workspaces + local `Turborepo` (`Apache-2.0`).
- Root governance (`README.md`, `AGENTS.md`), ADRs (`docs/adr/`), Design System (`docs/design-system/`), i18n rules (`docs/i18n/`), Module docs (`docs/modules/`), and AI session logs (`docs/ai/`).
- Starter TypeScript contracts in `@swayam/core`, `@swayam/themes`, `@swayam/i18n`, `@swayam/ui`, and `@swayam/module-journaling`.

---

## Phase 1 — Pure React Native Mobile Shell & Local Storage (MVP Foundation)
1. **Initialize Mobile App:** Inside `apps/mobile`, scaffold a pure React Native CLI (`@react-native-community/cli`) TypeScript project (zero Expo, zero Google proprietary SDKs). Configure Metro to resolve workspace packages (`@swayam/*`).
2. **Setup `packages/ui` & Theme/i18n Wiring:**
   - Implement `ThemeProvider` (`@swayam/themes`) + `I18nProvider` (`@swayam/i18n` with `i18next` + `react-i18next`) in `packages/ui`.
   - Build core themed primitives: `SwayamScreen`, `ThemedCard` (supports `airmail`, `perforated`, `clean`), `PostmarkDateBadge`, `StarRatingPicker` (1–5 interactive stars), and `JharokhaHeader`.
3. **Implement Local SQLite + FTS5 + Android SAF:**
   - Wire `op-sqlite` (or `react-native-sqlite-storage`, MIT) with Drizzle ORM migrations for `jrn_entries` and `jrn_entries_fts` (`FTS5`).
   - Implement Android **Storage Access Framework (SAF)** onboarding prompt: ask user to pick/create `Documents/Swayam/` (and mirror photos + SQLite/JSON backups there on every entry write).
   - On iOS, store inside the app's `Documents/Swayam/` directory exposed via `UIFileSharingEnabled` (`Files` app).

---

## Phase 2 — Guided Camera + Open-Source On-Device OCR Pipeline
1. **Camera Capture & Gallery Import:**
   - Integrate `react-native-vision-camera` (MIT) with a translucent `jagruk-journal-27` guide overlay (marking postmark top-right and postcard bottom-right).
   - Allow gallery photo picking using a FOSS picker (`react-native-image-picker`, MIT).
2. **Perspective Deskew & Region Cropping:**
   - Use OpenCV (Apache-2.0 via C++ JSI / native module) to detect page borders, apply 4-point perspective transform, and crop the 4 Daily Page regions (`postmark`, `reflection`, `stampStrip`, `triviaCard`).
3. **Pure FOSS On-Device OCR (`paddleocr-onnx` / `tesseract`):**
   - Bundle or download-on-first-use open-weight **PaddleOCR mobile ONNX models** via `onnxruntime-react-native` (MIT).
   - Run OCR over the 4 cropped regions + detect filled star count (`★`) via pixel darkness ratio inside the 5 star bounding boxes.
   - Parse date (`DD/MM/YY` → `YYYY-MM-DD`) and clean whitespace.
4. **Review & Edit Entry Screen:**
   - Present extracted fields (`entryDate`, `starRating`, `reflectionText`, `stampNotes`, `triviaQuestion`, `triviaAnswer`) alongside the attached photo thumbnail for quick user confirmation before saving to SQLite + SAF.

---

## Phase 3 — Daylio-Style Main Screens & MVP Polish
1. **Timeline Feed:** Chronological cards grouped by month with `PostmarkDateBadge`, star rating, reflection preview, stamp notes count, trivia badge, and thumbnail.
2. **Monthly Calendar Heatmap:** Month grid color-coded by 1–5 star rating (matching `jagruk-journal-27` palette), tap any date to view or scan/add an entry.
3. **Stats & Streaks:** Current streak, longest streak, monthly entry count, average star rating trend chart (built with `react-native-svg`).
4. **Full-Text Search:** Instant offline search powered by SQLite `FTS5` across reflection text, stamp notes, and trivia answers.
5. **Settings Screen:** 1-click Theme switcher (`jagruk-journal-27` ↔ `swayam-classic-light`), 1-click Language switcher (`English` ↔ `हिन्दी`), and `Swayam` folder backup status.

---

## Phase 4 — Optional Local VLM Upgrade
- Add optional downloadable open-weight VLM (e.g., Qwen-VL / SmolVLM quantized GGUF) powered by `llama.rn` (`llama.cpp`, MIT) for capable devices (6 GB+ RAM) to boost cursive handwriting and doodle-aware summarization.

---

## Phase 5 — Web Companion & Self-Hosted Server (v1.1)
1. **`apps/web`:** Vite + React + `react-native-web` reusing `packages/ui` and `packages/modules/journaling` for identical UI.
2. **`apps/server`:** Hono/Fastify API with Drizzle supporting `SWAYAM_DB_DIALECT=sqlite|postgres` (and per-module DB overrides), Delta-Sync endpoints, optional E2EE ciphertext mode, and `BlobStorageAdapter` (local disk or MinIO/S3).
3. **`infra/`:** Production `Dockerfile`, `docker-compose.yml` (SQLite profile & PostgreSQL profile), and Kubernetes Helm chart.

---

## Phase 6 — Multi-Module Expansion (v1.2+)
- Build `@swayam/module-exercise` and `@swayam/module-accounting`.
- Activate the **Swayam Home** unified screen consuming `getDaySummary(isoDate)` across all enabled modules.
