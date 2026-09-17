import { describe, it, expect, beforeEach, vi } from 'vitest';

vi.mock('@/platform/fileStore', () => ({
  loadHandle: vi.fn(),
  saveHandle: vi.fn(async () => {}),
  deleteHandle: vi.fn(async () => {}),
  makeKey: vi.fn(() => 'mock-key'),
}));

import { loadHandle } from '@/platform/fileStore';
// Importing `App` self-registers the default content modules (see
// `src/ui/app.ts`), so this file doesn't call `registerDefaultModules()`
// itself — doing so would throw "already registered".
import { App } from '@/ui/app';
import { getStorage, MemoryStorageAdapter, setStorage } from '@/platform/storage';
import { saveSettings } from '@/settings/settings';
import { DEFAULT_SETTINGS as SETTINGS_DEFAULTS } from '@/core/types';

function flushMacrotask(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

function makeHandle(name: string): FileSystemFileHandle {
  return {
    queryPermission: async () => 'prompt',
    requestPermission: async () => 'granted',
    getFile: async () => new File(['fake-bytes'], name, { type: 'image/png' }),
  } as unknown as FileSystemFileHandle;
}

/**
 * The app-level "Reconnect all" button (next to the settings gear): shown
 * only while at least one panel has a slide waiting on a re-granted file
 * handle permission, and one click reconnects every such slide across
 * *both* split-view panels at once — not just the panel you're looking at.
 */
describe('App — the "Reconnect all" button', () => {
  beforeEach(() => {
    setStorage(new MemoryStorageAdapter());
    vi.mocked(loadHandle).mockReset();
  });

  it('is hidden when nothing needs reconnecting, and reconnects every pending slide across both split panels in one click', async () => {
    const handles: Record<string, FileSystemFileHandle> = {
      top0: makeHandle('top.png'),
      bottom0: makeHandle('bottom.png'),
    };
    vi.mocked(loadHandle).mockImplementation(async (key: string) => handles[key] ?? null);

    await saveSettings({ ...SETTINGS_DEFAULTS, windowLayout: 2 });
    await getStorage().set('embedInserter:last', {
      items: [{ kind: 'image', label: 'top.png', ref: { type: 'handle', key: 'top0' } }],
      activeIndex: 0,
    });
    await getStorage().set('embedInserter:slot:bottom', {
      items: [{ kind: 'image', label: 'bottom.png', ref: { type: 'handle', key: 'bottom0' } }],
      activeIndex: 0,
    });

    const root = document.createElement('div');
    const app = new App(root);
    await app.init();

    const reconnectAllBtn = root.querySelector<HTMLButtonElement>('.reconnect-all-btn')!;
    expect(reconnectAllBtn.hidden).toBe(false);

    reconnectAllBtn.click();
    await flushMacrotask();
    await flushMacrotask();

    // Both panels' reconnect cards are gone — one click fixed both, even
    // though only one panel's card was ever visible on screen at a time.
    expect(root.querySelectorAll('.doc-open').length).toBe(0);
    expect(root.querySelectorAll('img.preview-media').length).toBe(2);
    // And the button hides itself again now that nothing is pending.
    expect(reconnectAllBtn.hidden).toBe(true);
  });

  it('stays hidden for a single-window layout with nothing to reconnect', async () => {
    await saveSettings({ ...SETTINGS_DEFAULTS });
    const root = document.createElement('div');
    const app = new App(root);
    await app.init();

    expect(root.querySelector<HTMLButtonElement>('.reconnect-all-btn')!.hidden).toBe(true);
  });
});
