# 0002 — Monorepo Tooling: pnpm Workspaces + Local Turborepo

- **Status:** Accepted
- **Date:** 2026-11-28

## Context
Swayam shares domain logic, database schemas, themes, translations, and UI primitives across mobile, web, and a self-hosted server, plus multiple feature modules (`journaling`, `exercise`, `accounting`).

## Decision
Use **pnpm workspaces** (MIT) paired with **Turborepo** (MPL-2.0) running **strictly locally** (zero Vercel account or paid remote cache dependency).

## Consequences
- **Positive:** Fast disk-efficient installs via `pnpm`, strict dependency boundaries across workspace packages, and parallel cached `typecheck` / `lint` / `build` pipelines.
- **Negative:** Requires configuring React Native Metro bundler symlinks/hoisting rules to resolve `pnpm` workspace packages cleanly.
