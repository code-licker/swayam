# Multilingual & Internationalization (i18n) Rules

## 1. Core Rule: Zero Hardcoded User-Facing Strings
Every visible string in Swayam—labels, buttons, navigation tabs, empty states, error messages, OCR status banners, and date/number formats—**must** live in `packages/i18n/locales/<lang>/<namespace>.json`.

Developers and AI agents **must never** write literal text directly in JSX (e.g. `<Text>Save</Text>` is forbidden; write `<Text>{t('common:actions.save')}</Text>`).

---

## 2. Directory & Namespace Structure

Translations are split by **language code** (ISO 639-1) and **module namespace**:

```text
packages/i18n/
  locales/
    en/                  # Canonical source-of-truth language
      common.json        # Navigation, shared actions, theme names, storage/sync prompts
      journaling.json    # Journaling capture, OCR review, Daylio-style timeline/stats
    hi/                  # Hindi (Devanagari) — MVP secondary language
      common.json
      journaling.json
  src/
    index.ts             # Exports SUPPORTED_LANGUAGES and I18N_RESOURCES
```

When future modules are added (`exercise`, `accounting`), each receives its own `<module>.json` namespace per language so translation files stay modular and small.

---

## 3. Developer & Contributor Workflow

### Adding New UI Text
1. Add the key to `packages/i18n/locales/en/<namespace>.json` first.
2. Add the corresponding translation to `packages/i18n/locales/hi/<namespace>.json` (and any other active locales).
3. Use `const { t } = useTranslation('<namespace>')` in UI code.
4. Run `pnpm i18n:check` to verify 100% key coverage across all locales.

### Adding a New Language (e.g., Marathi `mr` or Spanish `es`)
1. Copy `packages/i18n/locales/en/` to `packages/i18n/locales/<new-lang>/`.
2. Translate the JSON values (never change keys or `{{interpolation}}` variable names).
3. Register the locale in `packages/i18n/src/index.ts`.
4. Run `pnpm i18n:check` and `pnpm typecheck`. Zero component code changes are required.

---

## 4. Typography, Fonts & Locale Formatting
- **Indic Script Support:** Mobile and Web themes bundle/configure fallback fonts supporting **Devanagari** (`Noto Sans Devanagari` / `Noto Serif Devanagari`) so Hindi text renders cleanly inside postmark stamps and reflection cards without clipping ascenders/matras (`lineHeight >= 1.4 * fontSize`).
- **Dates & Numbers:** Format display dates and numbers using standard `Intl.DateTimeFormat(currentLang)` and `Intl.NumberFormat(currentLang)` while always storing ISO `YYYY-MM-DD` strings in the database.
- **CI Guardrails:**
  - `pnpm i18n:check` fails if any locale is missing keys present in `en`.
  - ESLint (`eslint-plugin-i18next` `no-literal-string`) prevents hardcoded JSX text from merging.
