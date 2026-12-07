import { DEFAULT_SETTINGS, type Settings } from '@/core/types';
import { getStorage } from '@/platform/storage';
import { setLanguage, isRtlLanguage } from '@/i18n';

const SETTINGS_KEY = 'embedInserter:settings';

/**
 * Builds a full `Settings` object from whatever was actually in storage,
 * handling `onboardingDone` specially: a brand-new install (nothing stored
 * at all) defaults it to `false` so the first-run accessibility setup + tour
 * shows once, but an *existing* user upgrading to a version that just added
 * this field (they have other settings stored, just not this one) is never
 * made to see onboarding they never asked for — their implicit default is
 * `true`. An explicit stored value (including a later "replay tour" reset)
 * always wins over either default.
 */
function mergeSettings(stored: Partial<Settings> | null | undefined): Settings {
  const isNewInstall = stored == null;
  return {
    ...DEFAULT_SETTINGS,
    onboardingDone: !isNewInstall,
    ...stored,
  };
}

export async function loadSettings(): Promise<Settings> {
  const stored = await getStorage().get<Partial<Settings>>(SETTINGS_KEY);
  const settings = mergeSettings(stored);
  setLanguage(settings.language);
  applyTheme(settings.theme);
  applyDirection(settings.language);
  applyAccessibility(settings);
  return settings;
}

export async function saveSettings(settings: Settings): Promise<void> {
  await getStorage().set(SETTINGS_KEY, settings);
  setLanguage(settings.language);
  applyTheme(settings.theme);
  applyDirection(settings.language);
  applyAccessibility(settings);
}

export async function patchSettings(patch: Partial<Settings>): Promise<Settings> {
  const current = await loadSettings();
  const next = { ...current, ...patch };
  await saveSettings(next);
  return next;
}

export function onSettingsChanged(cb: (settings: Settings) => void): () => void {
  return getStorage().onChanged(SETTINGS_KEY, (value) => {
    const settings = mergeSettings(value as Partial<Settings> | undefined);
    setLanguage(settings.language);
    applyTheme(settings.theme);
    applyDirection(settings.language);
    applyAccessibility(settings);
    cb(settings);
  });
}

export function applyTheme(theme: Settings['theme']): void {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-theme', theme);
}

/** Flips the whole page `dir` for right-to-left languages (Arabic, Hebrew, Persian, ...). */
export function applyDirection(language: Settings['language']): void {
  if (typeof document === 'undefined') return;
  document.documentElement.dir = isRtlLanguage(language) ? 'rtl' : 'ltr';
}

/**
 * Reflects the accessibility settings onto `<html>` as data attributes so
 * plain CSS (see `styles/theme.css`) can react to them — reduced motion,
 * high contrast, and text scale all apply globally this way, independent of
 * which specific panel/control a user is looking at.
 */
export function applyAccessibility(settings: Pick<Settings, 'reduceMotion' | 'highContrast' | 'textSize'>): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.setAttribute('data-reduce-motion', settings.reduceMotion ? 'on' : 'off');
  root.setAttribute('data-high-contrast', settings.highContrast ? 'on' : 'off');
  root.setAttribute('data-text-size', settings.textSize);
}

export { SETTINGS_KEY };
