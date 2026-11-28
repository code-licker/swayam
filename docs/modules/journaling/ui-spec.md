# Journaling Module — UI Specification

All components live in `@swayam/ui` or `@swayam/module-journaling` using `react-native` + `react-native-svg` (`react-native-web` compatible) and read **only** `@swayam/themes` tokens/motifs and `@swayam/i18n` translation keys.

---

## 1. Navigation Structure (Mobile MVP)

1. **Journal (Timeline Feed):** Main Daylio-style vertical stream grouped by month headers (`January 2027`). Floating primary action button (`+` / Camera icon) triggers **Scan Journal Page** (with quick menu for Gallery or Manual Entry).
2. **Calendar (Heatmap):** Monthly calendar view where each day cell is shaded/badged by its `starRating` (1–5). Tapping a filled day opens the entry detail view; tapping an empty day opens capture pre-filled with that date.
3. **Stats:** Current streak, longest streak, total entries, and a star-rating distribution / trend chart rendered in `react-native-svg`.
4. **Settings:** 1-click Theme selector (`jagruk-journal-27` ↔ `swayam-classic-light`), Language selector (`en` ↔ `hi`), `Swayam/` SAF folder status & manual export trigger, and local OCR engine info.

*(Note: When additional modules launch in v1.2+, a top-level **Swayam Home** tab wraps these module screens via `getDaySummary`.)*

---

## 2. How Theme Motifs Render on Each Screen

| UI Element | `jagruk-journal-27` Motif Rendering | `swayam-classic-light` Motif Rendering |
| :--- | :--- | :--- |
| **Screen Header** | Royal Blue (`#153E90`) header with SVG Rajasthani *Jharokha* arch bottom edge over Cream (`#FAF7F2`) canvas | Clean flat white/blue header bar |
| **Date & Rating Badge** | Rectangular postmark stamp outline (`29/01/27 • FRI`) with wavy lines + 5 pink (`#D85C8A`) stars | Rounded pill badge + amber stars |
| **Timeline Card** | Warm cream/white card with optional perforated stamp-edge accents and trivia airmail ribbon (`#C83E37` / `#2A5CAA`) | Clean rounded white card with subtle gray border |
| **Entry Detail View** | Full scanned photo header + postmark date/stars + *"I will remember today by..."* serif reflection + perforated notes strip + airmail trivia card | Clean structured sections with photo banner |

---

## 3. Guided Viewfinder & Review Flow
1. **Camera Screen:** Live preview with corner alignment brackets, subtle guide box at top-right (postmark) and bottom-right (airmail postcard), torch toggle, shutter button, and Gallery icon.
2. **Processing State:** Non-blocking cream/themed overlay displaying localized `journaling:ocr.processingLocal`.
3. **Review & Edit Screen:** Side-by-side / collapsible original photo preview + editable Date picker, interactive 5-Star tap bar, multiline Reflection editor, Stamp Notes list editor, and Trivia Answer input.
