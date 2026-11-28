# 0004 — Decoupled Theme Engine: Semantic Tokens + Declarative Motifs

- **Status:** Accepted
- **Date:** 2026-11-28

## Context
Swayam must allow users to switch themes with one click (starting with `jagruk-journal-27` and `swayam-classic-light`) without modifying module code, even when themes include distinctive physical motifs like postmark date stamps, airmail borders, or Rajasthani arches.

## Decision
Centralize all themes in `@swayam/themes` (`packages/themes`) as self-contained objects combining **semantic color/typography/spacing tokens** with **declarative motif flags** (`cardFrame`, `dateBadge`, `header`, `paperTexture`). `@swayam/ui` primitives inspect these flags; feature modules never branch on theme IDs and never hardcode colors.

## Consequences
- **Positive:** Instant runtime 1-click theme switching across all modules and platforms; adding a new theme touches zero feature files.
- **Negative:** New structural motif types (beyond tokens) must be added to `@swayam/ui` primitives once before theme packs can select them.
