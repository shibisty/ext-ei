import { describe, it, expect, beforeAll, beforeEach, vi } from 'vitest';

// Controlled per test via `(loadHandle as unknown as Mock).mockImplementation(...)`,
// same approach as panel.loading.test.ts.
vi.mock('@/platform/fileStore', () => ({
  loadHandle: vi.fn(),
  saveHandle: vi.fn(async () => {}),
  deleteHandle: vi.fn(async () => {}),
  makeKey: vi.fn(() => 'mock-key'),
}));

import { loadHandle } from '@/platform/fileStore';
import { Panel } from '@/ui/panel';
import { getStorage, MemoryStorageAdapter, setStorage } from '@/platform/storage';
import { registerDefaultModules } from '@/core/modules';

function flushMacrotask(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

/**
 * Regression coverage for the "clicking Reconnect only fixed the one slide
 * you were looking at" complaint: after something like a browser restart,
 * every handle-backed slide in a multi-item slideshow loses its permission
 * at once (`queryPermission()` no longer reports 'granted'), so every slide
 * shows the reconnect card — but only the *active* slide's card is ever in
 * the DOM at a time (see `render()`), so reconnecting the rest meant paging
 * through the whole carousel and clicking "Reconnect" again and again.
 *
 * `requestPermission()` genuinely requires a user gesture and can't be
 * triggered with zero clicks — that's a hard browser security requirement,
 * not a bug — but one click should still be able to cover every pending
 * handle, not just the one slide it happened to be on.
 */
function makeHandle(name: string): FileSystemFileHandle {
  return {
    queryPermission: async () => 'prompt',
    requestPermission: async () => 'granted',
    getFile: async () => new File(['fake-bytes'], name, { type: 'image/png' }),
  } as unknown as FileSystemFileHandle;
}

describe('Panel — reconnecting one slide reconnects every pending slide', () => {
  beforeAll(() => {
    registerDefaultModules();
  });

  beforeEach(() => {
    setStorage(new MemoryStorageAdapter());
    vi.mocked(loadHandle).mockReset();
  });

  it('a single "Reconnect" click resolves every handle-backed slide, not just the visible one', async () => {
    const handles: Record<string, FileSystemFileHandle> = {
      k0: makeHandle('one.png'),
      k1: makeHandle('two.png'),
      k2: makeHandle('three.png'),
    };
    vi.mocked(loadHandle).mockImplementation(async (key: string) => handles[key] ?? null);

    await getStorage().set('reconnect-all-slot', {
      items: [
        { kind: 'image', label: 'one.png', ref: { type: 'handle', key: 'k0' } },
        { kind: 'image', label: 'two.png', ref: { type: 'handle', key: 'k1' } },
        { kind: 'image', label: 'three.png', ref: { type: 'handle', key: 'k2' } },
      ],
      activeIndex: 0,
    });

    const root = document.createElement('div');
    const panel = new Panel({ storageKey: 'reconnect-all-slot' });
    await panel.mount(root);

    // All three slides lost their permission — the active one (0) shows
    // the reconnect card.
    expect(root.querySelector('.doc-open')).not.toBeNull();

    // Click "Reconnect" on the one visible card.
    root.querySelector<HTMLButtonElement>('.doc-open')!.click();
    await flushMacrotask();

    // Slide 0 is fixed now.
    expect(root.querySelector('.doc-open')).toBeNull();
    expect(root.querySelector('img.preview-media')).not.toBeNull();

    // Paging to slide 1 and 2 shows their real previews too — reconnecting
    // slide 0 silently fixed them as well, with no further clicks and no
    // need to have ever visited them.
    const dots = root.querySelectorAll<HTMLButtonElement>('.carousel-dot');
    expect(dots.length).toBe(3);

    dots[1]!.click();
    expect(root.querySelector('.doc-open')).toBeNull();
    expect(root.querySelector('img.preview-media')).not.toBeNull();

    dots[2]!.click();
    expect(root.querySelector('.doc-open')).toBeNull();
    expect(root.querySelector('img.preview-media')).not.toBeNull();
  });

  it('a handle that fails to reconnect stays on its own reconnect card while the rest still succeed', async () => {
    const badHandle = {
      queryPermission: async () => 'prompt',
      requestPermission: async () => 'denied',
      getFile: async () => new File(['fake-bytes'], 'bad.png', { type: 'image/png' }),
    } as unknown as FileSystemFileHandle;

    const handles: Record<string, FileSystemFileHandle> = {
      k0: makeHandle('one.png'),
      k1: badHandle,
    };
    vi.mocked(loadHandle).mockImplementation(async (key: string) => handles[key] ?? null);

    await getStorage().set('reconnect-partial-slot', {
      items: [
        { kind: 'image', label: 'one.png', ref: { type: 'handle', key: 'k0' } },
        { kind: 'image', label: 'bad.png', ref: { type: 'handle', key: 'k1' } },
      ],
      activeIndex: 0,
    });

    const root = document.createElement('div');
    const panel = new Panel({ storageKey: 'reconnect-partial-slot' });
    await panel.mount(root);

    root.querySelector<HTMLButtonElement>('.doc-open')!.click();
    await flushMacrotask();

    // Slide 0 succeeded.
    expect(root.querySelector('.doc-open')).toBeNull();

    // Slide 1's permission was denied — it's still showing its own
    // reconnect card, not silently stuck or crashed.
    root.querySelectorAll<HTMLButtonElement>('.carousel-dot')[1]!.click();
    expect(root.querySelector('.doc-open')).not.toBeNull();
  });
});
