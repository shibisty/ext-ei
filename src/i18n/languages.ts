/**
 * Single source of truth for every UI language: its code, its name as shown
 * in its own script in the settings language picker, and whether it's
 * written right-to-left. `Language` (used everywhere else — Settings,
 * Panel, the registry) is derived from this list, so adding a language is
 * always a two-step change: add a dictionary file (see `./en.ts` for the
 * key list) and add one entry here.
 *
 * Locale codes match Chrome's supported UI locales
 * (https://developer.chrome.com/docs/webstore/i18n/#localeTable), so the
 * same codes can double as `_locales/<code>/messages.json` folder names if
 * this ever needs a manifest-driven `chrome.i18n` locale instead.
 */
export interface LanguageInfo {
  code: string;
  /** Shown in the language <select>, written in that language's own script. */
  name: string;
  /** True for right-to-left scripts — flips the whole UI via `dir="rtl"`. */
  rtl?: boolean;
}

export const LANGUAGES = [
  { code: 'ar', name: 'العربية', rtl: true },
  { code: 'am', name: 'አማርኛ' },
  { code: 'bg', name: 'Български' },
  { code: 'bn', name: 'বাংলা' },
  { code: 'ca', name: 'Català' },
  { code: 'cs', name: 'Čeština' },
  { code: 'da', name: 'Dansk' },
  { code: 'de', name: 'Deutsch' },
  { code: 'el', name: 'Ελληνικά' },
  { code: 'en', name: 'English' },
  { code: 'en_GB', name: 'English (UK)' },
  { code: 'en_US', name: 'English (US)' },
  { code: 'es', name: 'Español' },
  { code: 'es_419', name: 'Español (Latinoamérica)' },
  { code: 'et', name: 'Eesti' },
  { code: 'fa', name: 'فارسی', rtl: true },
  { code: 'fi', name: 'Suomi' },
  { code: 'fil', name: 'Filipino' },
  { code: 'fr', name: 'Français' },
  { code: 'gu', name: 'ગુજરાતી' },
  { code: 'he', name: 'עברית', rtl: true },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'hr', name: 'Hrvatski' },
  { code: 'hu', name: 'Magyar' },
  { code: 'id', name: 'Indonesia' },
  { code: 'it', name: 'Italiano' },
  { code: 'ja', name: '日本語' },
  { code: 'kn', name: 'ಕನ್ನಡ' },
  { code: 'ko', name: '한국어' },
  { code: 'lt', name: 'Lietuvių' },
  { code: 'lv', name: 'Latviešu' },
  { code: 'ml', name: 'മലയാളം' },
  { code: 'mr', name: 'मराठी' },
  { code: 'ms', name: 'Bahasa Melayu' },
  { code: 'nl', name: 'Nederlands' },
  { code: 'no', name: 'Norsk' },
  { code: 'pl', name: 'Polski' },
  { code: 'pt_BR', name: 'Português (Brasil)' },
  { code: 'pt_PT', name: 'Português (Portugal)' },
  { code: 'ro', name: 'Română' },
  { code: 'ru', name: 'Русский' },
  { code: 'sk', name: 'Slovenčina' },
  { code: 'sl', name: 'Slovenščina' },
  { code: 'sr', name: 'Српски' },
  { code: 'sv', name: 'Svenska' },
  { code: 'sw', name: 'Kiswahili' },
  { code: 'ta', name: 'தமிழ்' },
  { code: 'te', name: 'తెలుగు' },
  { code: 'th', name: 'ไทย' },
  { code: 'tr', name: 'Türkçe' },
  { code: 'uk', name: 'Українська' },
  { code: 'vi', name: 'Tiếng Việt' },
  { code: 'zh_CN', name: '中文（简体）' },
  { code: 'zh_TW', name: '中文（繁體）' },
] as const;

export type Language = (typeof LANGUAGES)[number]['code'];

// Widen to the plain interface just for this computation — LANGUAGES itself
// stays `as const` so `Language` above stays a literal union of codes.
const RTL_CODES = new Set((LANGUAGES as readonly LanguageInfo[]).filter((l) => l.rtl).map((l) => l.code));

/** Whether `lang` should render the UI right-to-left. */
export function isRtlLanguage(lang: string): boolean {
  return RTL_CODES.has(lang);
}
