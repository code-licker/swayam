# AI Session Log — 2026-11-28: Swayam Architecture & Requirements Grill

## 1. Session Context
- Analyzed a YouTube livestream chat transcript and 5 product photographs of the 2027 Jagruk Journal (box, Vol. 1 & 2 covers, Daily Page, Monthly Road-Map Spread, Goals 2027 Page) to extract exact visual & structural details.
- Conducted an extensive `/grill-me` design interview covering licensing, FOSS boundaries, monorepo tooling, universal mobile/web UI, theme decoupling, i18n, modular expansion, dual-database portability, self-hosting, and documentation standards.
- Performed a clean reset of the repository from an earlier prototype to **Swayam**.

---

## 2. Key Decisions Made
1. **Identity & Naming:** Named the platform **Swayam** (`@swayam/*`), prohibited legacy shorthand identifiers across the entire codebase/docs, and named the tribute theme `jagruk-journal-27` (*"Inspired by 2027 Jagruk Journal"*).
2. **100% Pure FOSS & License (`ADR-0001`):** Adopted **Apache-2.0** for the entire open-source repository (enabling future separate commercial cloud services without App Store/F-Droid friction). Rejected Expo/EAS and proprietary Google ML Kit in favor of pure React Native CLI and open-source ONNX/PaddleOCR/OpenCV/`llama.cpp`.
3. **Monorepo (`ADR-0002`):** Selected `pnpm` workspaces + local `Turborepo` (zero Vercel remote cache login).
4. **Consistent Cross-Platform UI (`ADR-0003`):** Selected shared universal components in `packages/ui` built on `react-native` + `react-native-svg` + `react-native-web` (Web app scheduled for v1.1 alongside sync).
5. **Decoupled Theme Engine (`ADR-0004`):** Designed semantic tokens + declarative motif flags (`cardFrame`, `dateBadge`, `header`, `paperTexture`) in `@swayam/themes`, shipping `jagruk-journal-27` and `swayam-classic-light`.
6. **Multilingual i18n (`ADR-0005`):** Configured `@swayam/i18n` with `i18next` JSON namespaces per module, shipping `en` and `hi` in MVP plus `pnpm i18n:check`.
7. **Dual-Database & Self-Hosting (`ADR-0006`):** Standardized on Drizzle ORM portable schema types (`UUIDv7` `TEXT`, epoch ms `INTEGER/BIGINT`, ISO date `TEXT`), `SearchAdapter` (`SQLite FTS5` vs `Postgres tsvector`), `BlobStorageAdapter`, and environment-driven `SQLite`/`PostgreSQL`/multi-DB routing for Docker & Kubernetes.
8. **MVP Mobile Local-First (`ADR-0007`):** Live local SQLite + Android SAF mirroring to `Documents/Swayam/` + guided camera capture + OpenCV perspective deskew + 4-region ONNX PaddleOCR + Daylio-style Timeline, Calendar Heatmap, Stats, and Search.
9. **Modular Architecture (`ADR-0008`):** Strictly isolated modules (`packages/modules/journaling`, future `exercise` and `accounting`) communicating only via `@swayam/core` (`getDaySummary` for Swayam Home).
10. **Documentation Standard:** Established `README.md` (concise hub), `AGENTS.md`, `docs/adr/`, `docs/design-system/`, `docs/i18n/`, `docs/modules/<module>/`, `docs/ai/`, `pnpm docs:check`, and `pnpm docs:ai-context`.

---

## 3. Artifacts Created
- Root governance & build files: `package.json`, `pnpm-workspace.yaml`, `turbo.json`, `tsconfig.base.json`, `LICENSE`, `README.md`, `AGENTS.md`, `.gitignore`
- Automation scripts: `scripts/docs-ai-context.mjs`, `scripts/docs-check.mjs`, `scripts/i18n-check.mjs`
- Starter packages: `@swayam/core`, `@swayam/themes`, `@swayam/i18n` (`en` + `hi`), `@swayam/ui`, `@swayam/module-journaling`
- Complete documentation tree under `docs/` (`product-vision.md`, `architecture/`, `adr/0001..0008`, `design-system/`, `i18n/`, `modules/journaling/*`, `modules/future-modules.md`, `self-hosting/`, `development-guide.md`, `ai/`)

---

## 4. Next Steps (Phase 1)
1. Initialize the pure React Native CLI project inside `apps/mobile` (`npx @react-native-community/cli init`).
2. Wire Metro to resolve `@swayam/*` workspace packages.
3. Build `ThemeProvider`, `I18nProvider`, and the core `jagruk-journal-27` / `swayam-classic-light` UI primitives in `packages/ui`.
4. Implement local SQLite + FTS5 repositories and Android SAF `Documents/Swayam/` mirroring.
