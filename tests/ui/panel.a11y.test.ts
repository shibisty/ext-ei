import { describe, it, expect, beforeAll, beforeEach, afterEach, vi } from 'vitest';
import { Panel, type PanelOptions } from '@/ui/panel';
import { getStorage, MemoryStorageAdapter, setStorage } from '@/platform/storage';
import { registerDefaultModules } from '@/core/modules';

/**
 * Two of the accessibility settings (`disableAutoplay`, `keepNavVisible`)
 * live as Panel-level behavior rather than pure CSS — see `core/types.ts`
 * for what each means and why.
 */
describe('Panel — accessibility: disableAutoplay and keepNavVisible', () => {
  beforeAll(() => {
    registerDefaultModules();
  });

  beforeEach(() => {
    setStorage(new MemoryStorageAdapter());
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  async function mountTwoSlidePanel(
    storageKey: string,
    root: HTMLElement,
    extra: Partial<Omit<PanelOptions, 'storageKey'>> = {},
  ) {
    await getStorage().set(storageKey, {
      items: [
        { kind: 'iframe', src: 'https://example.com/one', label: 'one' },
        { kind: 'iframe', src: 'https://example.com/two', label: 'two' },
      ],
      activeIndex: 0,
    });
    const panel = new Panel({ storageKey, ...extra });
    await panel.mount(root);
    return panel;
  }

  describe('disableAutoplay', () => {
    it('never advances on its own when set from the constructor, and hides the play/pause button', async () => {
      const root = document.createElement('div');
      await mountTwoSlidePanel('a11y-slot-1', root, { autoplaySeconds: 1, disableAutoplay: true });

      await vi.advanceTimersByTimeAsync(5000);
      expect(root.querySelectorAll<HTMLElement>('.carousel-dot')[0]?.classList.contains('active')).toBe(true);
      expect(root.querySelector<HTMLButtonElement>('.carousel-play')?.hidden).toBe(true);
    });

    it('setAutoplayEnabled(false) stops a running slideshow immediately and re-shows it on true', async () => {
      const root = document.createElement('div');
      const panel = await mountTwoSlidePanel('a11y-slot-2', root, { autoplaySeconds: 1 });

      panel.setAutoplayEnabled(false);
      await vi.advanceTimersByTimeAsync(5000);
      expect(root.querySelectorAll<HTMLElement>('.carousel-dot')[0]?.classList.contains('active')).toBe(true);
      expect(root.querySelector<HTMLButtonElement>('.carousel-play')?.hidden).toBe(true);

      panel.setAutoplayEnabled(true);
      expect(root.querySelector<HTMLButtonElement>('.carousel-play')?.hidden).toBe(false);
      await vi.advanceTimersByTimeAsync(1010);
      expect(root.querySelectorAll<HTMLElement>('.carousel-dot')[1]?.classList.contains('active')).toBe(true);
    });
  });

  describe('keepNavVisible', () => {
    it('never gets the nav-idle class when set from the constructor, even with no mouse activity', async () => {
      const root = document.createElement('div');
      await mountTwoSlidePanel('a11y-slot-3', root, { keepNavVisible: true });
      expect(root.querySelector('.carousel-bar')?.classList.contains('nav-idle')).toBe(false);
    });

    it('setKeepNavVisible(true) reveals it immediately and cancels the idle timer', async () => {
      const root = document.createElement('div');
      const panel = await mountTwoSlidePanel('a11y-slot-4', root);
      // Starts idle (no mouse activity yet) — see panel.idleNav.test.ts.
      expect(root.querySelector('.carousel-bar')?.classList.contains('nav-idle')).toBe(true);

      panel.setKeepNavVisible(true);
      expect(root.querySelector('.carousel-bar')?.classList.contains('nav-idle')).toBe(false);

      // Mouse activity no longer matters while kept visible.
      const panelEl = root.querySelector('.panel')!;
      panelEl.dispatchEvent(new Event('mouseleave', { bubbles: true }));
      expect(root.querySelector('.carousel-bar')?.classList.contains('nav-idle')).toBe(false);
    });

    it('setKeepNavVisible(false) resumes normal idle-hide behavior', async () => {
      const root = document.createElement('div');
      const panel = await mountTwoSlidePanel('a11y-slot-5', root, { keepNavVisible: true });
      expect(root.querySelector('.carousel-bar')?.classList.contains('nav-idle')).toBe(false);

      panel.setKeepNavVisible(false);
      expect(root.querySelector('.carousel-bar')?.classList.contains('nav-idle')).toBe(true);
    });
  });
});
