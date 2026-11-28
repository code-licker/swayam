# 0003 — Universal Consistent UI via React Native + react-native-web

- **Status:** Accepted
- **Date:** 2026-11-28

## Context
Users may access Swayam from Android, iOS, or Web browsers and expect an identical UI, layout, and visual theme across every platform.

## Decision
Author shared components and module screens **once** in `packages/ui` and `packages/modules/*` using `react-native` primitives and `react-native-svg` (MIT), rendered on Web via `react-native-web` (MIT) and Vite. Platform-specific hardware features (Camera, SAF Storage, SQLite driver) sit behind core interfaces or `.native.ts` / `.web.ts` module split files.

## Consequences
- **Positive:** Single UI codebase across 3 platforms, guaranteed visual parity, and instant propagation of theme changes to mobile and web simultaneously.
- **Negative:** Web layout responsiveness and desktop keyboard/hover polish require intentional responsive styling within React Native's layout model (`useWindowDimensions` / media breakpoints).
