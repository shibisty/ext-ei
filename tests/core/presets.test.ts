import { describe, it, expect, beforeEach, vi } from 'vitest';

// Same reasoning as tests/core/persistence.test.ts: mocking the fileStore
// module lets these tests focus on presets.ts's own bookkeeping (id/name/
// createdAt, duplication, cleanup-on-delete) without needing cloneable
// stand-ins for every ref type — the real IndexedDB round-trip for blobs is
// already covered by tests/platform/fileStore.test.ts and
// tests/ui/panel.pasteBlob.test.ts.
vi.mock('@/platform/fileStore', () => ({
  loadHandle: vi.fn(),
  saveHandle: vi.fn(async () => {}),
  deleteHandle: vi.fn(async () => {}),
  loadBlob: vi.fn(),
  saveBlob: vi.fn(async () => {}),
  deleteBlob: vi.fn(async () => {}),
  makeKey: vi.fn(),
}));

import {
  loadPresets,
  savePreset,
  renamePreset,
  deletePreset,
  openPresetItems,
} from '@/core/presets';
import { resetRegistry } from '@/core/registry';
import { registerDefaultModules } from '@/core/modules';
import { MemoryStorageAdapter, setStorage } from '@/platform/storage';
import { loadHandle, saveHandle, deleteHandle, loadBlob, saveBlob, deleteBlob, makeKey } from '@/platform/fileStore';
import type { ContentItem } from '@/core/types';

function makeBlob(): Blob {
  return new Blob(['x'], { type: 'image/png' });
}

describe('core/presets', () => {
  beforeEach(() => {
    resetRegistry();
    registerDefaultModules();
    setStorage(new MemoryStorageAdapter());
    vi.mocked(loadHandle).mockReset();
    vi.mocked(saveHandle).mockReset().mockImplementation(async () => {});
    vi.mocked(deleteHandle).mockReset().mockImplementation(async () => {});
    vi.mocked(loadBlob).mockReset();
    vi.mocked(saveBlob).mockReset().mockImplementation(async () => {});
    vi.mocked(deleteBlob).mockReset().mockImplementation(async () => {});
    vi.mocked(makeKey).mockReset().mockReturnValue('new-key');
  });

  it('starts empty', async () => {
    expect(await loadPresets()).toEqual([]);
  });

  it('savePreset creates a named entry with an id and timestamp, and persists it', async () => {
    const items: ContentItem[] = [{ kind: 'iframe', src: 'https://example.com', label: 'Example' }];
    const presets = await savePreset('My preset', items, 0);
    expect(presets).toHaveLength(1);
    expect(presets[0]!.name).toBe('My preset');
    expect(presets[0]!.id).toBeTruthy();
    expect(presets[0]!.createdAt).toBeGreaterThan(0);
    expect(presets[0]!.items[0]!.src).toBe('https://example.com');
    expect(await loadPresets()).toEqual(presets);
  });

  it('savePreset duplicates a blob-backed item under a fresh key, independent of the source', async () => {
    const blob = makeBlob();
    vi.mocked(loadBlob).mockResolvedValue(blob);
    const items: ContentItem[] = [{ kind: 'image', src: 'blob:live', label: 'pic.png', ref: { type: 'blob', key: 'live-key' } }];

    const presets = await savePreset('Pic preset', items, 0);

    expect(saveBlob).toHaveBeenCalledWith('new-key', blob);
    expect(presets[0]!.items[0]!.ref).toEqual({ type: 'blob', key: 'new-key' });
    // The persisted copy carries none of the session-only fields.
    expect(presets[0]!.items[0]!.src).toBeUndefined();
  });

  it('renamePreset updates just the targeted preset', async () => {
    await savePreset('First', [{ kind: 'iframe', src: 'https://a.com', label: 'a' }], 0);
    const [first] = await loadPresets();
    const renamed = await renamePreset(first!.id, 'Renamed');
    expect(renamed[0]!.name).toBe('Renamed');
    expect(renamed[0]!.id).toBe(first!.id);
  });

  it('deletePreset removes it and releases its duplicated handle/blob storage', async () => {
    vi.mocked(loadBlob).mockResolvedValue(makeBlob());
    const items: ContentItem[] = [{ kind: 'image', src: 'blob:live', label: 'pic.png', ref: { type: 'blob', key: 'live-key' } }];
    await savePreset('Pic preset', items, 0);
    const [saved] = await loadPresets();

    const remaining = await deletePreset(saved!.id);

    expect(remaining).toEqual([]);
    expect(await loadPresets()).toEqual([]);
    expect(deleteBlob).toHaveBeenCalledWith('new-key');
  });

  it('deletePreset leaves other presets untouched', async () => {
    await savePreset('Keep me', [{ kind: 'iframe', src: 'https://a.com', label: 'a' }], 0);
    await savePreset('Delete me', [{ kind: 'iframe', src: 'https://b.com', label: 'b' }], 0);
    const [keep, remove] = await loadPresets();

    const remaining = await deletePreset(remove!.id);

    expect(remaining).toHaveLength(1);
    expect(remaining[0]!.id).toBe(keep!.id);
  });

  it('openPresetItems duplicates refs again and hydrates for live rendering', async () => {
    const blob = makeBlob();
    vi.mocked(loadBlob).mockResolvedValue(blob);
    vi.mocked(makeKey).mockReturnValue('opened-key');
    const items: ContentItem[] = [{ kind: 'image', label: 'pic.png', ref: { type: 'blob', key: 'preset-key' } }];
    const preset = { id: 'p1', name: 'Pic', createdAt: 1, items, activeIndex: 0 };

    const opened = await openPresetItems(preset);

    expect(saveBlob).toHaveBeenCalledWith('opened-key', blob);
    expect(opened[0]!.ref).toEqual({ type: 'blob', key: 'opened-key' });
    expect(opened[0]!.src).toMatch(/^blob:/); // hydrated, ready to render
  });

  it('openPresetItems drops an item whose durable bytes are gone (flags it for reselect instead of rendering stale data)', async () => {
    vi.mocked(loadBlob).mockResolvedValue(undefined as unknown as Blob);
    const items: ContentItem[] = [{ kind: 'image', label: 'pic.png', ref: { type: 'blob', key: 'preset-key' } }];
    const preset = { id: 'p1', name: 'Pic', createdAt: 1, items, activeIndex: 0 };

    const opened = await openPresetItems(preset);

    expect(opened).toHaveLength(1);
    expect(opened[0]!.needsReselect).toBe(true);
  });
});
