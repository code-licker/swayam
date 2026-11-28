# Journaling Module — Requirements (MVP)

## 1. MVP Scope
- **Target Platform (MVP):** Pure React Native CLI (`apps/mobile` — Android first, iOS parity).
- **Web & Server Sync:** Deferred to v1.1, but schemas, UUIDs, and UI components are built portable and sync-ready from Day 1.
- **Physical Page Target (MVP):** Daily Page capture (Monthly Spread and Goals 2027 scanners deferred to v1.2+).

---

## 2. Functional Requirements

| ID | Requirement | Acceptance Criteria |
| :--- | :--- | :--- |
| **JRN-01** | **Guided Photo Capture & Gallery Import** | User opens camera with translucent Daily Page alignment guides (top-right postmark, bottom-right postcard) or picks an existing photo from device gallery. |
| **JRN-02** | **100% Offline Local AI Extraction** | Captured/selected image is deskewed and analyzed strictly on-device (zero internet calls) to extract: `entryDate`, `starRating` (1–5), `reflectionText`, `stampNotes`, `triviaQuestion`, and `triviaAnswer`. |
| **JRN-03** | **Quick Review & Edit** | Before saving, user sees the extracted fields alongside a thumbnail of the original photo and can tap any field (or star rating) to correct OCR errors or add missing tags/text. Manual text entry without a photo is also supported. |
| **JRN-04** | **Local-First Storage & Android SAF Folder** | Live entry persists in local SQLite (WAL mode). On Android, first launch prompts user via SAF to pick/create `Documents/Swayam/`; every save mirrors the original compressed JPEG (`Documents/Swayam/photos/...`) and an updated SQLite/JSON backup into that user-owned folder. |
| **JRN-05** | **Daylio-Style Timeline Feed** | Main screen lists entries reverse-chronologically grouped by month, rendered via the active theme (`jagruk-journal-27` postmark + airmail cards or `swayam-classic-light` pill cards). |
| **JRN-06** | **Monthly Calendar Heatmap** | Interactive month grid showing each day color-coded by 1–5 star rating; tapping a date opens that entry or starts capture for that day. |
| **JRN-07** | **Streaks & Rating Analytics** | Displays current streak, longest streak, monthly entry count, and average star rating trend chart (`react-native-svg`). |
| **JRN-08** | **Instant Full-Text Search** | Offline search bar querying across `reflectionText`, `stampNotes`, and `triviaAnswer` via `SearchAdapter` (SQLite `FTS5`). |
| **JRN-09** | **1-Click Theme & Language Switching** | Switching between `jagruk-journal-27` and `swayam-classic-light` or `en` and `hi` updates the entire module immediately without restart. |

---

## 3. Non-Functional Requirements
- **Privacy:** Zero telemetry, zero analytics SDKs, zero network permissions required for MVP.
- **Performance:** Default OCR extraction completes in under 3 seconds on mid-range Android devices (4 GB RAM).
- **FOSS Compliance:** Zero proprietary libraries (no Expo/EAS, no Google ML Kit).
