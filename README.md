# Swayam (स्वयं) — Knowledge of Oneself

**Swayam** is a 100% open-source (`Apache-2.0`), privacy-first, local-first, and self-hostable personal knowledge and life-tracking companion across **Android, iOS, and Web**.

- **Modular by design:** Ships with **Journaling** first, followed by **Exercise**, **Accounting**, and a unified **Swayam Home** daily overview.
- **100% FOSS stack:** Pure React Native CLI, React (`react-native-web`), `pnpm` + local `Turborepo`, Drizzle ORM (`SQLite` locally + `PostgreSQL` / `SQLite` / multi-DB self-hosted), and open-source on-device AI (`PaddleOCR` / `Tesseract` via ONNX Runtime + OpenCV + optional `llama.cpp` VLM). Zero paid tools, zero proprietary binaries.
- **One-click themes & multilingual:** Decoupled theme packs (including the `jagruk-journal-27` tribute theme) and modular JSON translations (`en`, `hi`, and community locales).

---

## Monorepo Layout

```text
swayam/
├── apps/
│   ├── mobile/                # Pure React Native CLI (Android & iOS) — MVP target
│   ├── web/                   # React + Vite + react-native-web — v1.1 target
│   └── server/                # Self-hosted FOSS API (Hono/Fastify + Drizzle) — v1.1 target
├── packages/
│   ├── core/                  # Module manifest, DaySummary contract, sync & adapter interfaces
│   ├── themes/                # Decoupled theme packs (swayam-classic-light, jagruk-journal-27)
│   ├── i18n/                  # Typed i18next JSON namespaces (en, hi, ...)
│   ├── ui/                    # Universal React Native + Web components driven by @swayam/themes
│   └── modules/
│       └── journaling/        # Isolated Journaling module (MVP)
├── infra/                     # Docker, Docker Compose, and Kubernetes manifests (v1.1)
├── docs/                      # Product vision, ADRs, design system, i18n, module specs, AI logs
└── scripts/                   # i18n:check, docs:check, docs:ai-context
```

---

## Documentation Index

> **Rule:** `README.md` stays concise and links out to authoritative docs. Whenever architecture, themes, schemas, or language rules change, update the linked documentation, create/update an ADR if architectural, and log the session in `docs/ai/sessions/`.

- **AI Agent Rules:** [AGENTS.md](./AGENTS.md)
- **Product Vision & Roadmap:** [docs/product-vision.md](./docs/product-vision.md)
- **System Architecture:** [docs/architecture/overview.md](./docs/architecture/overview.md)
- **Architecture Decision Records (ADRs):** [docs/adr/README.md](./docs/adr/README.md)
- **Design System, Color Palettes & Themes:** [docs/design-system/themes-and-palettes.md](./docs/design-system/themes-and-palettes.md)
- **Multilingual & Language Rules:** [docs/i18n/language-rules.md](./docs/i18n/language-rules.md)
- **Module Documentation:**
  - [Journaling Module](./docs/modules/journaling/README.md) ([Requirements](./docs/modules/journaling/requirements.md) | [Schema](./docs/modules/journaling/schema.md) | [UI Spec](./docs/modules/journaling/ui-spec.md) | [Local AI Pipeline](./docs/modules/journaling/ai-pipeline.md))
  - [Future Modules & Home Summary Contract](./docs/modules/future-modules.md)
- **Self-Hosting (Local / Docker / Kubernetes):** [docs/self-hosting/deployment-guide.md](./docs/self-hosting/deployment-guide.md)
- **Step-by-Step Development Guide:** [docs/development-guide.md](./docs/development-guide.md)
- **AI Session Logs:** [docs/ai/INDEX.md](./docs/ai/INDEX.md)

---

## Quickstart Commands

```bash
# Install dependencies (requires Node >= 22 and pnpm >= 10)
pnpm install

# Run TypeScript checks across all packages
pnpm typecheck

# Validate i18n locale key parity (en vs hi, etc.)
pnpm i18n:check

# Validate documentation structure and ADR links
pnpm docs:check

# Bundle all architectural docs into .generated/ai-context.md for any AI agent
pnpm docs:ai-context
```
