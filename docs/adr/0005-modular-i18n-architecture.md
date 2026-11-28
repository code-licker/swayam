# 0005 — Modular Multilingual i18n via i18next Namespaces

- **Status:** Accepted
- **Date:** 2026-11-28

## Context
Swayam must support multiple languages (shipping English `en` and Hindi `hi` in MVP) with zero hardcoded UI strings and minimal contributor effort to add new languages.

## Decision
Use `i18next` + `react-i18next` (MIT) inside `@swayam/i18n`, organizing translations into per-locale JSON files split by module namespace (`common.json`, `journaling.json`, future `exercise.json`, `accounting.json`), enforced by `pnpm i18n:check` and ESLint `no-literal-string` rules.

## Consequences
- **Positive:** Strict TypeScript key checking, effortless community PRs for new languages, and clean separation of translations per module.
- **Negative:** Requires bundling or referencing Devanagari-capable fallback fonts (`Noto Sans Devanagari`) so Indic scripts render without clipping.
