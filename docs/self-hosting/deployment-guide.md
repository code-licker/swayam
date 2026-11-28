# Self-Hosting & Deployment Guide (v1.1 Target)

Swayam is designed to run **100% locally on your phone (MVP)** or **self-hosted on your own hardware** via Docker, Docker Compose, or Kubernetes (`v1.1`).

---

## 1. Flexible Database & Storage Configuration

Self-hosters control persistence entirely via environment variables:

| Variable | Values | Purpose |
| :--- | :--- | :--- |
| `SWAYAM_DB_DIALECT` | `sqlite` \| `postgres` | Default database engine for `apps/server` |
| `SWAYAM_DB_URL` | File path (e.g. `/data/swayam.db`) or `postgres://...` | Default database connection |
| `SWAYAM_MODULE_<NAME>_DB_DIALECT` | `sqlite` \| `postgres` | Optional per-module dialect override (e.g. `ACCOUNTING` on Postgres while `JOURNALING` uses SQLite) |
| `SWAYAM_MODULE_<NAME>_DB_URL` | File path or Postgres URI | Optional per-module connection override |
| `SWAYAM_BLOB_DRIVER` | `local` \| `s3` | Photo/media storage (`local` volume or S3-compatible **MinIO**) |
| `SWAYAM_E2EE_REQUIRED` | `true` \| `false` | Require client-side zero-knowledge encrypted payloads |

---

## 2. Deployment Topologies

### A. Single-Container Local / Home Server (SQLite + Local Volume)
- Zero external database dependencies.
- Mount `/data` volume containing `swayam.db` (WAL mode) and `/data/blobs/` photos.
- Ideal for Raspberry Pi, home NAS, or lightweight VPS.

### B. Production Docker Compose (PostgreSQL + MinIO)
- `swayam-server` (Node/Hono API + serving static `apps/web` bundle)
- `postgres:17-alpine` (with `GIN`/`tsvector` full-text search)
- Optional `minio` container for object storage (or mounted host disk)

### C. Kubernetes / Helm (`infra/k8s/`, v1.1)
- Stateless `Deployment` for `swayam-server` + `apps/web`
- `StatefulSet` or external managed/operator PostgreSQL (e.g. CloudNativePG) or `ReadWriteOnce` PVC for SQLite single-replica deployments
- Ingress with TLS (`cert-manager` / Let's Encrypt)

---

## 3. Sync Options for Mobile Users
1. **Swayam Self-Hosted Server (`apps/server`):** Delta-sync (`UUIDv7` + `updated_at` + `deleted_at`) + optional E2EE.
2. **Zero-Server Folder Sync (MVP-compatible):** Sync the Android `Documents/Swayam/` folder directly via **Nextcloud**, **Syncthing** (P2P), or **Google Drive**.
