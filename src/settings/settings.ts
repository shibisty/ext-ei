import { DEFAULT_SETTINGS, type Settings } from '@/core/types';
import { getStorage } from '@/platform/storage';
import { setLanguage, isRtlLanguage } from '@/i18n';

const SETTINGS_KEY = 'embedInserter:settings';

export async function loadSettings(): Promise<Settings> {
  const stored = await getStorage().get<Partial<Settings>>(SETTINGS_KEY);
  const settings: Settings = { ...DEFAULT_SETTINGS, ...stored };
  setLanguage(settings.language);
  applyTheme(settings.theme);
  applyDirection(settings.language);
  return settings;
}

export async function saveSettings(settings: Settings): Promise<void> {
  await getStorage().set(SETTINGS_KEY, settings);
  setLanguage(settings.language);
  applyTheme(settings.theme);
  applyDirection(settings.language);
}

export async function patchSettings(patch: Partial<Settings>): Promise<Settings> {
  const current = await loadSettings();
  const next = { ...current, ...patch };
  await saveSettings(next);
  return next;
}

export function onSettingsChanged(cb: (settings: Settings) => void): () => void {
  return getStorage().onChanged(SETTINGS_KEY, (value) => {
    const settings: Settings = { ...DEFAULT_SETTINGS, ...(value as Partial<Settings> | undefined) };
    setLanguage(settings.language);
    applyTheme(settings.theme);
    applyDirection(settings.language);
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

export { SETTINGS_KEY };
