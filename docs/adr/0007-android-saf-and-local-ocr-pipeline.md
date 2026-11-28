# 0007 — Local-First Android SAF Storage & Pure FOSS On-Device OCR

- **Status:** Accepted
- **Date:** 2026-11-28

## Context
For MVP, mobile users scan a physical journal page and run an on-device AI model completely offline while storing data in a visible `Swayam` folder on Android (ready for future Nextcloud/Syncthing/Google Drive sync), without using proprietary Google Play Services APIs or unsafe broad storage permissions.

## Decision
1. **Storage:** Run live transactional SQLite (`WAL` mode) inside fast app-private storage, and on Android launch prompt the user via **Storage Access Framework (SAF)** to select/create `Documents/Swayam/`. Automatically mirror all photos and SQLite/JSON backups to the user-owned SAF folder on every write.
2. **On-Device AI:** Use a pure FOSS 2-tier pipeline:
   - **Default (fast, all phones):** OpenCV (Apache-2.0) perspective deskew + fixed-layout 4-region cropping + **PaddleOCR / Tesseract via ONNX Runtime** (Apache-2.0 / MIT) + pixel-density 5-star detection.
   - **Optional (high-RAM phones, Phase 4):** Downloadable quantized open-weight VLM via `llama.rn` (`llama.cpp`, MIT).

## Consequences
- **Positive:** Google Play & F-Droid compliant, zero SQLite SAF file-locking corruption, user owns their files in `Documents/Swayam/`, and fast offline extraction even on 4 GB RAM Android phones.
- **Negative:** Cursive handwriting accuracy on default lightweight OCR requires a smooth 1-tap review/edit screen before saving.
