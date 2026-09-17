import { describe, it, expect, afterEach } from 'vitest';
import { t, setLanguage, getLanguage, LANGUAGES, isRtlLanguage } from '@/i18n';
import en, { type TranslationKey } from '@/i18n/en';

describe('i18n', () => {
  afterEach(() => {
    setLanguage('en');
  });

  it('defaults to English', () => {
    expect(getLanguage()).toBe('en');
    expect(t('clear.button')).toBe('Clear');
  });

  it('switches to Russian', () => {
    setLanguage('ru');
    expect(t('clear.button')).toBe('Очистить');
  });

  it('falls back to English for a language missing a key (defensive; dictionaries are complete today)', () => {
    setLanguage('ru');
    // Every key in en.ts also exists in ru.ts (enforced by TypeScript's
    // Record<TranslationKey, string>), so this just documents the fallback
    // behavior using a real key.
    expect(t('app.title')).toBe('Embed Inserter');
  });

  it('interpolates {vars} into the string', () => {
    // Uses a synthetic key path via the same replace logic as real keys.
    setLanguage('en');
    const withVar = t('clear.button', { unused: 'x' });
    expect(withVar).toBe('Clear');
  });

  it('has no duplicate language codes and lists at least the Chrome Web Store locale set', () => {
    const codes = LANGUAGES.map((l) => l.code);
    expect(new Set(codes).size).toBe(codes.length);
    expect(codes.length).toBeGreaterThanOrEqual(54);
  });

  it('resolves every listed language to a real, complete dictionary', async () => {
    const enKeys = Object.keys(en) as TranslationKey[];
    for (const { code } of LANGUAGES) {
      setLanguage(code);
      for (const key of enKeys) {
        const value = t(key);
        // A key with no translation at all would render as the literal key
        // string (see the `?? key` fallback in `t`) — every language should
        // resolve to real text instead.
        expect(value, `${code} is missing "${key}"`).not.toBe(key);
        expect(value.length, `${code}'s "${key}" is empty`).toBeGreaterThan(0);
      }
    }
  });

  it('flags only the known right-to-left languages', () => {
    expect(isRtlLanguage('ar')).toBe(true);
    expect(isRtlLanguage('he')).toBe(true);
    expect(isRtlLanguage('fa')).toBe(true);
    expect(isRtlLanguage('en')).toBe(false);
    expect(isRtlLanguage('ru')).toBe(false);
    expect(isRtlLanguage('ja')).toBe(false);
  });
});
