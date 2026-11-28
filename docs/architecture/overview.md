# System Architecture Overview

## 1. Monorepo Architecture (`pnpm` + local `Turborepo`)

```text
apps/
  mobile/   ──► Pure React Native CLI (Android & iOS)
  web/      ──► React + Vite + react-native-web (v1.1)
  server/   ──► Self-hosted Hono/Fastify API + Drizzle (v1.1)

packages/
  core/               ──► ModuleRegistry, SyncMetadata, SearchAdapter, BlobStorageAdapter
  themes/             ──► SwayamTheme tokens + declarative motif registry
  i18n/               ──► i18next + modular JSON namespaces (en, hi, ...)
  ui/                 ──► Universal RN + RN-Web components consuming @swayam/themes & @swayam/i18n
  modules/
    journaling/       ──► Journaling domain, Drizzle schema, OCR parser, DaySummary widget
    (exercise/)       ──► Future module
    (accounting/)     ──► Future module
```

---

## 2. Universal UI & Theme Separation

- **Rendering Layer:** Every screen and reusable component inside `packages/ui` and `packages/modules/*` uses `react-native` primitives (`View`, `Text`, `Pressable`, `ScrollView`, `FlatList`) and `react-native-svg`.
- **Web Consistency:** `apps/web` aliases `react-native` to `react-native-web` via Vite, ensuring pixel-consistent layouts, theme behavior, and component behavior between phone and browser.
- **Theme Isolation:** UI components accept zero hardcoded colors. They call `useSwayamTheme()`, receiving both semantic color/font tokens (`tokens.colors.*`) and declarative motif flags (`motifs.cardFrame`, `motifs.dateBadge`, `motifs.header`). Switching themes is a single context state update.

---

## 3. Dual-Database & Per-Module Persistence

Swayam separates **domain repositories** from **engine adapters**:

1. **Mobile Local-First (MVP):**
   - Live transactional SQLite database (`op-sqlite` / `react-native-sqlite-storage`) in fast app storage (WAL mode enabled).
   - **Android Storage Access Framework (SAF):** On first launch, user selects/creates a user-owned `Documents/Swayam/` folder. Photos and periodic SQLite/JSON snapshots are automatically mirrored there so data survives uninstall and works seamlessly with Nextcloud/Syncthing later.
2. **Self-Hosted Server (`apps/server`, v1.1):**
   - Built with **Drizzle ORM** using portable schemas (`TEXT` UUIDv7, `INTEGER/BIGINT` epoch ms, `TEXT` ISO dates).
   - Self-hosters choose `SWAYAM_DB_DIALECT=sqlite|postgres`, and may optionally override connection strings **per module** (e.g., `SWAYAM_MODULE_ACCOUNTING_DB_URL=postgres://...` while keeping `journaling` on SQLite).
3. **Full-Text Search Abstraction:**
   - Local/SQLite mode uses `SearchAdapter` backed by **SQLite FTS5**.
   - PostgreSQL mode uses `SearchAdapter` backed by **`tsvector` + GIN indexes**.
4. **Binary / Photo Storage (`BlobStorageAdapter`):**
   - Databases store only `photo_rel_path` (e.g. `journaling/2027/01/29_uuid.jpg`).
   - Implementations: Android SAF / iOS Documents (`mobile`), local volume or S3-compatible **MinIO** (`server`).

---

## 4. Offline-First Delta Sync Protocol (v1.1)

Every synced entity extends `SyncMetadata` (`id` UUIDv7, `deviceId`, `createdAt`, `updatedAt`, `deletedAt`).
- **Offline writes:** Always succeed immediately in local SQLite.
- **Sync cycle:** Client sends changes since `lastSyncedAt` and pulls remote rows with `updatedAt > cursor` (Last-Write-Wins at field/record level initially, with optional client-side E2EE envelope encryption so the server only sees ciphertext).
- **Photo sync:** Uploaded/downloaded out-of-band via `BlobStorageAdapter` endpoints with SHA-256 content verification.

---

## 5. Modular Plugin & Swayam Home Composition

Modules never import each other. Each module implements `SwayamModuleManifest` (`@swayam/core`) and is registered into the app shell. The **Swayam Home** screen queries `module.getDaySummary(isoDate)` across all enabled modules to compose a unified daily view (Journal reflection + Workout summary + Accounting daily spend/balance).
