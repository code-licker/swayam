# Swayam — Product Vision & Global Aim

## 1. Mission
**Swayam** (*"Knowledge of Oneself"*) is a unified, privacy-first, open-source personal operating system for self-reflection and intentional living. Instead of scattering intimate reflections, workout logs, and personal finances across proprietary cloud apps that mine user data or lock users into subscriptions, Swayam puts **100% ownership on the user's own device or self-hosted server**.

---

## 2. Core Principles

| Principle | What It Means in Practice |
| :--- | :--- |
| **Privacy & Local-First** | Works 100% offline on the user's phone by default. Sensitive data (handwritten journals, photos, expenses) never touches an external cloud unless the user explicitly connects their own self-hosted server, WebDAV/Nextcloud, or optional managed sync. |
| **100% Open Source (FOSS)** | Licensed under **Apache-2.0**. Zero proprietary SDKs, zero paid build services, F-Droid friendly, completely auditable code and open-weight local AI models. |
| **Modular Life Platform** | Starts focused with **Journaling (MVP)**, then expands cleanly into **Exercise** and **Accounting**—united by a **Swayam Home** daily summary dashboard. |
| **Consistent & Expressive UI** | Identical experience across Android, iOS, and Web (`react-native-web`), with 1-click theme switching (`jagruk-journal-27`, `swayam-classic-light`, future dark/minimal themes). |
| **Inclusive & Multilingual** | Zero hardcoded text; designed for English, Hindi (Devanagari), and effortless community translations. |
| **Self-Hostable Anywhere** | Deployable locally on a phone, on a home NAS via Docker Compose, or on Kubernetes—with flexible database choice (`SQLite`, `PostgreSQL`, or per-module multi-DB routing). |

---

## 3. Sustainable Open-Core / Freemium Model
While the entire Swayam client, modules, and self-hostable server remain **Apache-2.0 open source**, future sustainability may come from optional **separate commercial hosted services**:
1. **Managed Zero-Knowledge Sync:** Hosted encrypted sync relay for users who don't want to manage Docker/Nextcloud themselves.
2. **Hosted High-Accuracy Cloud AI:** Optional opt-in cloud vision API for users with low-end phones who want server-grade handwriting/doodle transcription.

Self-hosters and offline users will **never** hit a paywall inside the open-source codebase.

---

## 4. High-Level Roadmap

1. **Phase 0 (Complete):** Architecture blueprint, MADR ADRs, Design System, i18n foundation, pnpm + Turborepo skeleton, and documentation workflows.
2. **Phase 1–3 (MVP — Mobile Journaling):** Pure React Native CLI Android/iOS app, Android SAF `Swayam/` folder storage, SQLite + FTS5 DB, guided physical journal photo capture, open-source on-device OCR (`PaddleOCR` / `Tesseract` via ONNX + OpenCV), `jagruk-journal-27` theme, English + Hindi UI, Daylio-style Timeline, Monthly Calendar Heatmap, Streak/Rating Stats, and Search.
3. **Phase 4 (Enhanced Local AI):** Optional downloadable local Vision-Language Model (`llama.cpp` / `llama.rn`) for messy handwriting & star detection.
4. **Phase 5 (v1.1 — Web + Self-Hosted Server + Sync):** `apps/web` (`react-native-web`), `apps/server` (`SQLite` + `PostgreSQL` + Docker/K8s), and Delta-Sync / Nextcloud / P2P sync.
5. **Phase 6 (v1.2+ — Multi-Module Expansion):** `Exercise` module, `Accounting` module, Monthly/Goal physical page scanners, and the unified **Swayam Home** cross-module daily summary screen.
