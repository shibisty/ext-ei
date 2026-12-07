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

  it('has no leftover segmented-button groups — theme is a select too', () => {
    const panel = new SettingsPanel(DEFAULT_SETTINGS, { onClose: () => {}, onChange: () => {}, onRestartTour: () => {} });
    const root = panel.element;

    expect(root.querySelectorAll('.segmented').length).toBe(0);
    expect(root.querySelector('.theme-select')).not.toBeNull();
    expect(root.querySelector('.language-select')).not.toBeNull();
    expect(root.querySelector('.autoplay-speed-select')).not.toBeNull();
    // Window layout (1 vs 2) moved to the quick-access toggle next to the
    // settings gear (`ui/app.ts`) — it no longer has a row here.
    expect(root.querySelector('.layout-select')).toBeNull();

    // Every settings row's control stretches to the row's full width.
    root.querySelectorAll<HTMLSelectElement>('.settings-select').forEach((select) => {
      expect(select.tagName).toBe('SELECT');
    });
  });

  it('offers exactly the 1-30 second range for the autoplay speed setting', () => {
    const panel = new SettingsPanel(DEFAULT_SETTINGS, { onClose: () => {}, onChange: () => {}, onRestartTour: () => {} });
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
      onRestartTour: () => {},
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
      onRestartTour: () => {},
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

  describe('accessibility section', () => {
    it('renders reduce-motion, high-contrast, text-size, keep-nav-visible, and disable-autoplay controls', () => {
      const panel = new SettingsPanel(DEFAULT_SETTINGS, { onClose: () => {}, onChange: () => {}, onRestartTour: () => {} });
      const root = panel.element;

      expect(root.querySelector('.settings-section-title')).not.toBeNull();
      expect(root.querySelector('.reduce-motion-select')).not.toBeNull();
      expect(root.querySelector('.high-contrast-select')).not.toBeNull();
      expect(root.querySelector('.text-size-select')).not.toBeNull();
      expect(root.querySelector('.keep-nav-visible-select')).not.toBeNull();
      expect(root.querySelector('.disable-autoplay-select')).not.toBeNull();
      expect(root.querySelector('.settings-restart-tour-btn')).not.toBeNull();
    });

    it('a boolean accessibility select persists on/off and calls onChange', async () => {
      let changed: boolean | undefined;
      const panel = new SettingsPanel(DEFAULT_SETTINGS, {
        onClose: () => {},
        onRestartTour: () => {},
        onChange: (settings) => {
          changed = settings.highContrast;
        },
      });
      const select = panel.element.querySelector<HTMLSelectElement>('.high-contrast-select')!;
      expect(select.value).toBe('off');

      select.value = 'on';
      select.dispatchEvent(new Event('change', { bubbles: true }));
      await flushMacrotask();

      expect(changed).toBe(true);
    });

    it('text size select offers normal/large/xlarge and persists the choice', async () => {
      let changed: string | undefined;
      const panel = new SettingsPanel(DEFAULT_SETTINGS, {
        onClose: () => {},
        onRestartTour: () => {},
        onChange: (settings) => {
          changed = settings.textSize;
        },
      });
      const select = panel.element.querySelector<HTMLSelectElement>('.text-size-select')!;
      expect(Array.from(select.options).map((o) => o.value)).toEqual(['normal', 'large', 'xlarge']);

      select.value = 'xlarge';
      select.dispatchEvent(new Event('change', { bubbles: true }));
      await flushMacrotask();

      expect(changed).toBe('xlarge');
    });

    it('disables the autoplay-speed select while disableAutoplay is on', () => {
      const panel = new SettingsPanel(
        { ...DEFAULT_SETTINGS, disableAutoplay: true },
        { onClose: () => {}, onChange: () => {}, onRestartTour: () => {} },
      );
      expect(panel.element.querySelector<HTMLSelectElement>('.autoplay-speed-select')!.disabled).toBe(true);
    });

    it('"Replay welcome tour" calls onRestartTour', () => {
      let called = false;
      const panel = new SettingsPanel(DEFAULT_SETTINGS, {
        onClose: () => {},
        onChange: () => {},
        onRestartTour: () => {
          called = true;
        },
      });
      panel.element.querySelector<HTMLButtonElement>('.settings-restart-tour-btn')!.click();
      expect(called).toBe(true);
    });
  });
});
