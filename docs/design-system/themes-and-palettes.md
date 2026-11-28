# Design System, Color Palettes & Theme Architecture

## 1. How the Decoupled Theme Engine Works

Themes live exclusively in `packages/themes` (`@swayam/themes`). Feature code (`packages/modules/*`, `apps/*`) **never** checks theme names (`if (theme.id === ...)`) and **never** uses hardcoded hex colors.

Every theme implements `SwayamTheme`:
1. **`tokens`**: Semantic color slots (`bgCanvas`, `bgSurface`, `bgElevated`, `bgAccentSoft`, `textPrimary`, `textSecondary`, `textMuted`, `textOnAccent`, `accentPrimary`, `accentSecondary`, `accentHighlight`, `borderSubtle`, `borderAccent`, `statusSuccess`, `statusWarning`, `statusDanger`, `starFilled`, `starEmpty`), typography families (`displayFamily`, `bodyFamily`, `monoFamily`), spacing, and radii.
2. **`motifs`**: Declarative visual style descriptors interpreted by `@swayam/ui` primitives:
   - `cardFrame`: `'clean' | 'airmail' | 'perforated' | 'brick-window'`
   - `dateBadge`: `'pill' | 'postmark'`
   - `header`: `'flat' | 'jharokha-arch' | 'roadmap-bar'`
   - `paperTexture`: `'none' | 'cream-grain' | 'faint-map'`

Adding a new theme requires **only** creating a new file in `packages/themes` implementing `SwayamTheme`, registering it in `SWAYAM_THEMES`, and adding its display name keys to `packages/i18n`.

---

## 2. Theme 1: `jagruk-journal-27` (*Inspired by 2027 Jagruk Journal*)

Visual reference derived from the 2027 physical journal launch, packaging box, Volume 1 & 2 covers, Daily Page, Monthly Road-Map Spread, and Goals Page.

### Color Palette

| Semantic Role | Hex | Visual Inspiration in Physical Journal |
| :--- | :--- | :--- |
| `bgCanvas` | `#FAF7F2` | Warm cream uncoated journal paper |
| `bgSurface` | `#FFFFFF` | Crisp writing canvas & box arch cutout |
| `bgElevated` | `#F4EFE6` | Subtle aged-paper secondary card surface |
| `bgAccentSoft` | `#F3B8CE` | Daily Page signature soft-pink map border |
| `accentPrimary` | `#153E90` | Royal Blue Vol. 1 cover & Rajasthani packaging box |
| `accentSecondary` | `#0E6B47` | Emerald Green Vol. 2 cover & hill illustrations |
| `accentHighlight` | `#C95B3C` | Terracotta brick-wall Goals 2027 background |
| `borderSubtle` | `#E5DEC9` | Warm paper ruling & subtle dividers |
| `borderAccent` | `#D85C8A` | Deep pink postage-stamp strip perforations |
| `statusSuccess` | `#0E6B47` | Emerald habit completion & streak indicators |
| `statusWarning` | `#E6B84C` | Mustard gold `"भारत INDIA"` stamp & goal pillars |
| `statusDanger` | `#C83E37` | Airmail red postcard stripe & station clock-tower |
| `starFilled` | `#D85C8A` | Filled 5-star postmark day rating |
| `starEmpty` | `#C7BFA9` | Unfilled postmark star outline |
| `textPrimary` | `#1E242B` | Deep charcoal fountain-pen ink |
| `textSecondary` | `#5A636E` | Muted graphite subheadings |
| `textMuted` | `#8B949E` | Dotted rule lines & timestamps |

**Supporting Illustration Accents (SVG Motifs Only):**
- Airmail Blue: `#2A5CAA` (paired with `#C83E37` for alternating diagonal postcard borders)
- Teal Pillar Accent: `#2C7A7B` (Personal Goals column & monthly edge tabs)
- Asphalt Road Dark: `#2D3134` (Monthly road-map divider motif)

### Typography & Motifs
- **Display Serif (`displayFamily`):** `Georgia` / `Noto Serif` / `Noto Serif Devanagari` for headings like *"I will remember today by..."* and month headers.
- **Body (`bodyFamily`):** `System` / `Noto Sans` / `Noto Sans Devanagari` for crisp legibility across Latin & Indic scripts.
- **Mono Stamp (`monoFamily`):** `Courier` / `JetBrains Mono` for postmark dates (`29/01/27 • FRIDAY`).
- **Declarative Motifs Enabled:**
  - `header: 'jharokha-arch'` — Top screen banners use a subtle SVG Rajasthani scalloped *jharokha* arch silhouette in Royal Blue (`#153E90`) over cream paper.
  - `dateBadge: 'postmark'` — Date headers render inside a rectangular ink-stamp outline with wavy cancellation lines and 5 interactive rating stars (`★`).
  - `cardFrame: 'airmail'` — Trivia/prompt & highlighted reflection cards render thin alternating `#C83E37` / `#2A5CAA` diagonal border stripes (or perforated stamp notches for `stampNotes`).
  - `paperTexture: 'cream-grain'` — Gentle warm paper canvas contrast instead of harsh pure-white screens.

---

## 3. Theme 2: `swayam-classic-light` (Clean Default)

A clean, distraction-free light theme (`#F8F9FA` canvas, `#FFFFFF` cards, `#2563EB` primary blue, `#0F766E` secondary teal) using `cardFrame: 'clean'`, `dateBadge: 'pill'`, `header: 'flat'`, and `paperTexture: 'none'`—proving that 1-click theme switching completely transforms the visual presentation without altering a single line of module logic.

*(Future planned themes: `swayam-classic-dark`, `terracotta-goals`, `monochrome-ink`.)*
