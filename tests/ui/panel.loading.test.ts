import { describe, it, expect, beforeAll, beforeEach, vi } from 'vitest';

// Controlled in each test via `(loadHandle as unknown as Mock).mockReturnValue(...)`
// so we can hold `hydrateList` pending and inspect the DOM mid-flight.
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

describe('Panel — instant loading placeholder', () => {
  beforeAll(() => {
    registerDefaultModules();
  });

  beforeEach(() => {
    setStorage(new MemoryStorageAdapter());
    vi.mocked(loadHandle).mockReset();
  });

  it('shows a loading card immediately for a persisted local-file item, then swaps in the real preview once hydrated', async () => {
    // Persisted shape for a previously-inserted local file: `src` was
    // stripped before saving (see `toPersisted`) and hasn't come back yet.
    await getStorage().set('test-slot', {
      items: [{ kind: 'image', label: 'photo.png', ref: { type: 'handle', key: 'k1' } }],
      activeIndex: 0,
    });

    let resolveLoad!: (h: unknown) => void;
    const pending = new Promise((resolve) => {
      resolveLoad = resolve;
    });
    vi.mocked(loadHandle).mockReturnValue(pending as Promise<FileSystemFileHandle | null>);

    const root = document.createElement('div');
    const panel = new Panel({ storageKey: 'test-slot' });
    const mounted = panel.mount(root);

    // Let `getStorage().get()` resolve and the panel's synchronous,
    // pre-hydration render run — but `hydrateList` is still stuck on our
    // pending `loadHandle` call.
    await flushMacrotask();

    expect(root.querySelector('.loading-card')).not.toBeNull();
    expect(root.querySelector('.loading-card .doc-name')?.textContent).toBe('photo.png');
    // The real preview (an <img>, for an image item) hasn't been rendered yet.
    expect(root.querySelector('img.preview-media')).toBeNull();
    // Slide chrome (footer actions) is already correct even before hydration.
    expect(root.querySelector('.panel')?.classList.contains('has-content')).toBe(true);

    resolveLoad({
      queryPermission: async () => 'granted',
      getFile: async () => new File(['fake-bytes'], 'photo.png', { type: 'image/png' }),
    });
    await mounted;

    expect(root.querySelector('.loading-card')).toBeNull();
    expect(root.querySelector('img.preview-media')).not.toBeNull();
  });

  it('shows the empty state (no loading card) when the slot has no persisted items', async () => {
    const root = document.createElement('div');
    const panel = new Panel({ storageKey: 'empty-slot' });
    await panel.mount(root);

    expect(root.querySelector('.loading-card')).toBeNull();
    expect(root.querySelector('.panel')?.classList.contains('has-content')).toBe(false);
  });

  it('a pasted-link item (no ref) renders immediately, with no loading state at all', async () => {
    await getStorage().set('link-slot', {
      items: [{ kind: 'iframe', src: 'https://example.com', label: 'example.com' }],
      activeIndex: 0,
    });

    const root = document.createElement('div');
    const panel = new Panel({ storageKey: 'link-slot' });
    await panel.mount(root);

    expect(root.querySelector('.loading-card')).toBeNull();
    expect(root.querySelector('iframe')).not.toBeNull();
  });
});
