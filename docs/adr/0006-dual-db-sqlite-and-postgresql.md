# 0006 — Dual-Database Portability: SQLite + PostgreSQL via Drizzle ORM

- **Status:** Accepted
- **Date:** 2026-11-28

## Context
Local mobile deployments run SQLite, while self-hosted deployments (Docker, Kubernetes) must allow users to choose SQLite, PostgreSQL, or multiple databases per module.

## Decision
1. Define core module schemas using **Drizzle ORM** (Apache-2.0) restricted to portable types (`TEXT` UUIDv7, `INTEGER/BIGINT` epoch ms UTC, `TEXT` ISO `'YYYY-MM-DD'`, JSON-serialized `TEXT`).
2. Maintain separate dialect migration sets (`sqlite` and `postgres`) generated from the schema contract.
3. Isolate engine-specific full-text search behind `SearchAdapter` (SQLite `FTS5` vs. PostgreSQL `tsvector` + GIN).
4. Isolate binary/photo persistence behind `BlobStorageAdapter` (Android SAF/local disk vs. server volume/MinIO S3).

## Consequences
- **Positive:** ~95% shared repository/domain logic across mobile and server, plus complete self-hoster flexibility to run SQLite, PostgreSQL, or per-module database connections.
- **Negative:** Requires disciplined adherence to portable SQL types and maintaining dual Drizzle migration folders when schemas evolve.
