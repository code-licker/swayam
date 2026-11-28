# Swayam — AI Coding Agent & Contributor Instructions

Read this file completely before writing or modifying code in this repository. You can also run `pnpm docs:ai-context` to generate `.generated/ai-context.md` with the entire specification in one file.

---

## 1. Non-Negotiable Product & Stack Invariants

1. **100% Free & Open Source (FOSS) Only:**
   - **NEVER** add paid SaaS SDKs, closed-source cloud APIs, Expo/EAS dependencies, or proprietary mobile binaries (such as Google ML Kit or Firebase).
   - Every runtime library in the open-source repository must use an OSI-approved license compatible with **Apache-2.0** (e.g., MIT, BSD, Apache-2.0, MPL-2.0).
   - Pure **React Native CLI** (`@react-native-community/cli`) is used for mobile; **React + Vite + `react-native-web`** is used for web; **`pnpm` + local `Turborepo`** (no remote Vercel login) manages the monorepo.

2. **Branding & Naming:**
   - The application is **Swayam** (`@swayam/*` package scope).
   - **NEVER** use legacy two-letter journal shorthand identifiers anywhere in code, filenames, package names, database tables, or docs.
   - The tribute theme inspired by the 2027 Jagruk Journal is strictly named `jagruk-journal-27`.

3. **Absolute UI Consistency (Mobile & Web):**
   - Shared UI lives in `packages/ui` using `react-native` primitives + `react-native-svg`, rendered via `react-native-web` on desktop/mobile browsers.
   - Platform-specific code (e.g. native Camera, Android SAF, SQLite driver) must sit behind interfaces in `packages/core` or `.native.ts` / `.web.ts` adapters.

4. **Strict Theme Decoupling:**
   - **NEVER** hardcode hex color values, font families, spacing numbers, or `if (themeId === ...)` checks inside `packages/modules/*` or `apps/*`.
   - All visual styling comes from semantic tokens and declarative motif flags in `@swayam/themes` (`packages/themes`). See [docs/design-system/themes-and-palettes.md](./docs/design-system/themes-and-palettes.md).

5. **Zero Hardcoded Strings (Multilingual Rule):**
   - **NEVER** hardcode user-facing English (or any language) strings in JSX/TSX components or validation messages.
   - Every user-facing string belongs in `packages/i18n/locales/<lang>/<namespace>.json` and is accessed via `react-i18next` (`t('module:key')`).
   - Run `pnpm i18n:check` after adding or editing any translation keys. See [docs/i18n/language-rules.md](./docs/i18n/language-rules.md).

6. **Strict Module Isolation:**
   - Feature modules live under `packages/modules/<module>/` (`journaling`, future `exercise`, `accounting`).
   - Modules **MUST NOT** import directly from one another. Cross-module coordination (such as Swayam's Home daily overview) happens strictly through `@swayam/core` interfaces (`SwayamModuleManifest.getDaySummary(isoDate)`).
   - Each module owns a unique SQL table prefix (`jrn_`, `exc_`, `acc_`) and its own dedicated folder under `docs/modules/<module>/`.

7. **Dual-Database Portability (SQLite + PostgreSQL):**
   - All core schemas use Drizzle ORM portable column types (`TEXT` UUIDv7 IDs, `INTEGER/BIGINT` epoch ms UTC timestamps, `TEXT` ISO `'YYYY-MM-DD'` calendar dates, JSON-serialized strings).
   - Never embed SQLite-only (`FTS5`, `AUTOINCREMENT`) or PostgreSQL-only (`SERIAL`, `tsvector`, `ARRAY`) syntax directly into shared domain logic. Engine-specific search (`FTS5` vs `tsvector`) goes behind `SearchAdapter`.
   - Large binary assets (journal photos) are stored on disk/SAF/S3 via `BlobStorageAdapter`, never as database BLOBs.

---

## 2. Mandatory Documentation-Sync Workflow (Definition of Done)

Every meaningful change **MUST** keep documentation synchronized in the same commit/PR:

1. **Module Changes:** Update the corresponding `docs/modules/<module>/*.md` files when requirements, UI specs, AI pipelines, or database schemas change.
2. **Design / Theme / Language Changes:** Update `docs/design-system/themes-and-palettes.md` or `docs/i18n/language-rules.md` whenever tokens, motifs, or locale rules change.
3. **Architectural Changes:** Add a new MADR file in `docs/adr/NNNN-title.md` and link it in `docs/adr/README.md` (marking any older ADR as `Superseded by NNNN`).
4. **AI Conversation Log:** Summarize every significant AI coding/design session in `docs/ai/sessions/YYYY-MM-DD-<topic>.md` and add a row to `docs/ai/INDEX.md`.
5. **Verification:** Always run `pnpm docs:check` and `pnpm i18n:check` (plus `pnpm typecheck` once packages have code) before completing work.
