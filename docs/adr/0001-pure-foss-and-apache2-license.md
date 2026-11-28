# 0001 — 100% Pure FOSS Stack & Apache-2.0 Open-Core Model

- **Status:** Accepted
- **Date:** 2026-11-28

## Context
Swayam must remain completely free and open source, self-hostable on user hardware, free of paid developer tooling lock-in, and compatible with pure-FOSS distribution channels (such as F-Droid) while leaving room for future optional paid cloud offerings (Managed Sync / Hosted AI).

## Decision
1. License the entire Swayam client, modules, and self-hostable server repository under **Apache-2.0**.
2. Use **Pure React Native CLI** (`@react-native-community/cli`) instead of managed wrappers or paid cloud build ecosystems.
3. Prohibit proprietary mobile binaries (such as closed-source Google Play Services ML SDKs or proprietary analytics/crash SDKs).
4. Keep any future paid freemium features (Managed Encrypted Sync, Cloud VLM Inference) strictly as **separate commercial cloud APIs**, never gating features inside the open-source self-hostable codebase.

## Consequences
- **Positive:** Zero vendor/build-service lock-in, zero App Store / F-Droid licensing conflicts, contributor-friendly patent grant, and complete user auditability.
- **Negative:** Native Android/iOS build setup and on-device OCR require configuring Gradle/Xcode and bundling open-source ONNX/OpenCV models directly rather than relying on one-click proprietary cloud SDKs.
