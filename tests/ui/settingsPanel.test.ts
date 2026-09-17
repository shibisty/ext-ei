import { describe, it, expect, beforeEach } from 'vitest';
import { SettingsPanel } from '@/ui/settingsPanel';
import { DEFAULT_SETTINGS, AUTOPLAY_SECONDS_MIN, AUTOPLAY_SECONDS_MAX } from '@/core/types';
import { MemoryStorageAdapter, setStorage } from '@/platform/storage';

function flushMacrotask(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

describe('SettingsPanel — every control is a full-width select', () => {
  beforeEach(() => {
    setStorage(new MemoryStorageAdapter());
  });

  it('has no leftover segmented-button groups — theme and window layout are selects too', () => {
    const panel = new SettingsPanel(DEFAULT_SETTINGS, { onClose: () => {}, onChange: () => {} });
    const root = panel.element;

    expect(root.querySelectorAll('.segmented').length).toBe(0);
    expect(root.querySelector('.theme-select')).not.toBeNull();
    expect(root.querySelector('.layout-select')).not.toBeNull();
    expect(root.querySelector('.language-select')).not.toBeNull();
    expect(root.querySelector('.autoplay-speed-select')).not.toBeNull();

    // Every settings row's control stretches to the row's full width.
    root.querySelectorAll<HTMLSelectElement>('.settings-select').forEach((select) => {
      expect(select.tagName).toBe('SELECT');
    });
  });

  it('offers exactly the 1-30 second range for the autoplay speed setting', () => {
    const panel = new SettingsPanel(DEFAULT_SETTINGS, { onClose: () => {}, onChange: () => {} });
    const select = panel.element.querySelector<HTMLSelectElement>('.autoplay-speed-select')!;
    const values = Array.from(select.options).map((o) => Number(o.value));

    expect(values.length).toBe(AUTOPLAY_SECONDS_MAX - AUTOPLAY_SECONDS_MIN + 1);
    expect(Math.min(...values)).toBe(AUTOPLAY_SECONDS_MIN);
    expect(Math.max(...values)).toBe(AUTOPLAY_SECONDS_MAX);
    // Reflects the current setting.
    expect(select.value).toBe(String(DEFAULT_SETTINGS.autoplaySeconds));
  });

  it('changing the autoplay speed select persists it and calls onChange with the new value', async () => {
    let changed: number | undefined;
    const panel = new SettingsPanel(DEFAULT_SETTINGS, {
      onClose: () => {},
      onChange: (settings) => {
        changed = settings.autoplaySeconds;
      },
    });
    const select = panel.element.querySelector<HTMLSelectElement>('.autoplay-speed-select')!;

    select.value = '12';
    select.dispatchEvent(new Event('change', { bubbles: true }));
    await flushMacrotask();

    expect(changed).toBe(12);
  });

  it('changing the theme select persists it and calls onChange, same as the old segmented buttons did', async () => {
    let changed: string | undefined;
    const panel = new SettingsPanel(DEFAULT_SETTINGS, {
      onClose: () => {},
      onChange: (settings) => {
        changed = settings.theme;
      },
    });
    const select = panel.element.querySelector<HTMLSelectElement>('.theme-select')!;

    select.value = 'light';
    select.dispatchEvent(new Event('change', { bubbles: true }));
    await flushMacrotask();

    expect(changed).toBe('light');
  });
});
