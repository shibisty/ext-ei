import { describe, it, expect, beforeAll, beforeEach, afterEach, vi } from 'vitest';
import { Panel } from '@/ui/panel';
import { getStorage, MemoryStorageAdapter, setStorage } from '@/platform/storage';
import { registerDefaultModules } from '@/core/modules';

/**
 * The carousel's prev/next/dots/play-pause controls auto-hide once the
 * cursor is off the panel, or hasn't moved over it for a moment — like a
 * video player's scrubber — so they don't sit on screen cluttering the view
 * indefinitely. They come back instantly on any movement or re-entry. This
 * deliberately doesn't touch the footer (replace/remove/clear) or the
 * "+ Add new" overlay, since those are editing actions, not navigation.
 */
describe('Panel — carousel navigation auto-hides when idle', () => {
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

  async function mountTwoSlidePanel(storageKey: string, root: HTMLElement): Promise<Panel> {
    await getStorage().set(storageKey, {
      items: [
        { kind: 'iframe', src: 'https://example.com/one', label: 'one' },
        { kind: 'iframe', src: 'https://example.com/two', label: 'two' },
      ],
      activeIndex: 0,
    });
    const panel = new Panel({ storageKey });
    await panel.mount(root);
    return panel;
  }

  it('starts hidden, since nothing has moved the mouse over the panel yet', async () => {
    const root = document.createElement('div');
    await mountTwoSlidePanel('idle-slot-1', root);

    expect(root.querySelector('.carousel-bar')?.classList.contains('nav-idle')).toBe(true);
  });

  it('shows the controls on mousemove and hides them again after a moment of no further movement', async () => {
    const root = document.createElement('div');
    await mountTwoSlidePanel('idle-slot-2', root);

    const panelEl = root.querySelector('.panel')!;
    panelEl.dispatchEvent(new Event('mousemove', { bubbles: true }));

    expect(root.querySelector('.carousel-bar')?.classList.contains('nav-idle')).toBe(false);

    await vi.advanceTimersByTimeAsync(2000);

    expect(root.querySelector('.carousel-bar')?.classList.contains('nav-idle')).toBe(true);
  });

  it('hides immediately on mouseleave, even before the idle timeout would have fired', async () => {
    const root = document.createElement('div');
    await mountTwoSlidePanel('idle-slot-3', root);

    const panelEl = root.querySelector('.panel')!;
    panelEl.dispatchEvent(new Event('mousemove', { bubbles: true }));
    expect(root.querySelector('.carousel-bar')?.classList.contains('nav-idle')).toBe(false);

    panelEl.dispatchEvent(new Event('mouseleave', { bubbles: true }));
    expect(root.querySelector('.carousel-bar')?.classList.contains('nav-idle')).toBe(true);
  });

  it('does not hide the footer actions or the "+ Add new" button — only the carousel bar', async () => {
    const root = document.createElement('div');
    await mountTwoSlidePanel('idle-slot-4', root);

    // Idle from the start (see the first test) — footer/add-new stay
    // exactly as visible as they always were; nothing here ever gets a
    // `nav-idle` class.
    expect(root.querySelector('.footer-actions')?.classList.contains('nav-idle')).toBe(false);
    expect(root.querySelector('.add-new-btn')?.classList.contains('nav-idle')).toBe(false);
  });
});
