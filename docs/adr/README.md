# Architecture Decision Records (ADRs)

Swayam records architectural decisions using the lightweight **MADR** (Markdown Architectural Decision Records) format. Any significant change to stack, storage, theming, i18n, or module contracts requires a new ADR (marking any replaced decision as `Superseded by NNNN`).

| ID | Decision | Status |
| :--- | :--- | :--- |
| [0001](./0001-pure-foss-and-apache2-license.md) | 100% Pure FOSS Stack & Apache-2.0 Open-Core Model | Accepted |
| [0002](./0002-monorepo-pnpm-turborepo.md) | Monorepo Tooling: pnpm Workspaces + Local Turborepo | Accepted |
| [0003](./0003-universal-ui-react-native-web.md) | Universal Consistent UI via React Native + react-native-web | Accepted |
| [0004](./0004-decoupled-theme-motif-engine.md) | Decoupled Theme Engine: Semantic Tokens + Declarative Motifs | Accepted |
| [0005](./0005-modular-i18n-architecture.md) | Modular Multilingual i18n via i18next Namespaces | Accepted |
| [0006](./0006-dual-db-sqlite-and-postgresql.md) | Dual-Database Portability: SQLite + PostgreSQL via Drizzle ORM | Accepted |
| [0007](./0007-android-saf-and-local-ocr-pipeline.md) | Local-First Android SAF Storage & Pure FOSS On-Device OCR | Accepted |
| [0008](./0008-modular-plugin-and-home-summary.md) | Strictly Isolated Modules + Swayam Home Day-Summary Contract | Accepted |
