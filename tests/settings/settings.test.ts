import { describe, it, expect, beforeEach } from 'vitest';
import { MemoryStorageAdapter, setStorage } from '@/platform/storage';
import { loadSettings, saveSettings, patchSettings } from '@/settings/settings';
import { DEFAULT_SETTINGS } from '@/core/types';
import { getLanguage } from '@/i18n';

describe('settings', () => {
  beforeEach(() => {
    setStorage(new MemoryStorageAdapter());
    document.documentElement.removeAttribute('data-theme');
  });

  it('loadSettings returns defaults when nothing is stored', async () => {
    const settings = await loadSettings();
    expect(settings).toEqual(DEFAULT_SETTINGS);
  });

  it('loadSettings applies the theme to <html data-theme>', async () => {
    await saveSettings({ ...DEFAULT_SETTINGS, theme: 'light' });
    await loadSettings();
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });

  it('loadSettings sets the active i18n language', async () => {
    await saveSettings({ ...DEFAULT_SETTINGS, language: 'ru' });
    await loadSettings();
    expect(getLanguage()).toBe('ru');
  });

  it('loadSettings sets <html dir="rtl"> for a right-to-left language', async () => {
    await saveSettings({ ...DEFAULT_SETTINGS, language: 'ar' });
    await loadSettings();
    expect(document.documentElement.dir).toBe('rtl');
  });

  it('loadSettings sets <html dir="ltr"> for a left-to-right language', async () => {
    await saveSettings({ ...DEFAULT_SETTINGS, language: 'ar' });
    await loadSettings();
    await saveSettings({ ...DEFAULT_SETTINGS, language: 'en' });
    await loadSettings();
    expect(document.documentElement.dir).toBe('ltr');
  });

  it('patchSettings merges into existing settings and persists the result', async () => {
    await saveSettings(DEFAULT_SETTINGS);
    const next = await patchSettings({ windowLayout: 2 });
    expect(next.windowLayout).toBe(2);
    expect(next.theme).toBe(DEFAULT_SETTINGS.theme);

    const reloaded = await loadSettings();
    expect(reloaded.windowLayout).toBe(2);
  });

  it('merges partial stored settings with defaults (forward-compatible with new fields)', async () => {
    setStorage(new MemoryStorageAdapter());
    await saveSettings({ ...DEFAULT_SETTINGS, theme: 'light' } as typeof DEFAULT_SETTINGS);
    const settings = await loadSettings();
    expect(settings.language).toBe(DEFAULT_SETTINGS.language);
    expect(settings.theme).toBe('light');
  });
});
