import enCommon from '../locales/en/common.json';
import enJournaling from '../locales/en/journaling.json';
import hiCommon from '../locales/hi/common.json';
import hiJournaling from '../locales/hi/journaling.json';

export const SUPPORTED_LANGUAGES = ['en', 'hi'] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export const I18N_RESOURCES = {
  en: {
    common: enCommon,
    journaling: enJournaling,
  },
  hi: {
    common: hiCommon,
    journaling: hiJournaling,
  },
} as const;
