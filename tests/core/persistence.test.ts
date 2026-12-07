import { describe, it, expect, beforeEach, vi } from 'vitest';

// Real FileSystemFileHandle objects carry methods, which the structured-clone
// algorithm fake-indexeddb uses can't serialize (only real browsers can clone
// these opaque platform handles). Mocking the module lets these tests focus
// on hydrate()'s branching logic without fighting that library limitation —
// `tests/platform/fileStore.test.ts` covers the real IndexedDB round-trip
// separately with plain, cloneable stand-ins.
vi.mock('@/platform/fileStore', () => ({
  loadHandle: vi.fn(),
  saveHandle: vi.fn(),
  deleteHandle: vi.fn(),
  loadBlob: vi.fn(),
  saveBlob: vi.fn(),
  deleteBlob: vi.fn(),
  makeKey: vi.fn(() => 'file-test-key'),
}));

import { toPersisted, hydrate, revokeIfBlob, duplicateItemRefs } from '@/core/persistence';
import { resetRegistry } from '@/core/registry';
import { registerDefaultModules } from '@/core/modules';
import { loadHandle, saveHandle, loadBlob, saveBlob, makeKey } from '@/platform/fileStore';

describe('persistence', () => {
  beforeEach(() => {
    resetRegistry();
    registerDefaultModules();
    vi.mocked(loadHandle).mockReset();
    vi.mocked(saveHandle).mockReset();
    vi.mocked(loadBlob).mockReset();
    vi.mocked(saveBlob).mockReset();
    vi.mocked(makeKey).mockReset().mockReturnValue('file-test-key');
  });

  describe('toPersisted', () => {
    it('passes through content with no ref unchanged', () => {
      const item = { kind: 'iframe' as const, src: 'https://example.com', label: 'https://example.com' };
      expect(toPersisted(item)).toEqual(item);
    });

    it('strips session-only fields when a ref is present', () => {
      const item = {
        kind: 'image' as const,
        label: 'cat.png',
        src: 'blob:abc',
        needsReselect: false,
        ref: { type: 'session' as const },
      };
      expect(toPersisted(item)).toEqual({ kind: 'image', label: 'cat.png', ref: { type: 'session' } });
    });
  });

  describe('hydrate', () => {
    it('returns null for null input', async () => {
      expect(await hydrate(null)).toBeNull();
    });

    it('passes through content with no ref unchanged', async () => {
      const item = { kind: 'iframe' as const, src: 'https://example.com' };
      expect(await hydrate(item)).toEqual(item);
    });

    it('flags a session ref as needing reselect (bytes are gone after reload)', async () => {
      const item = { kind: 'image' as const, label: 'cat.png', ref: { type: 'session' as const } };
      const result = await hydrate(item);
      expect(result?.needsReselect).toBe(true);
    });

    it('flags a handle ref as needing reselect when the handle was never stored', async () => {
      vi.mocked(loadHandle).mockResolvedValue(null);
      const item = { kind: 'image' as const, label: 'cat.png', ref: { type: 'handle' as const, key: 'missing' } };
      const result = await hydrate(item);
      expect(result?.needsReselect).toBe(true);
    });

    it('flags a handle ref as needing reselect (with the live handle attached) when permission is not granted', async () => {
      const fakeHandle = {
        kind: 'file',
        getFile: vi.fn(),
        queryPermission: vi.fn().mockResolvedValue('prompt'),
        requestPermission: vi.fn(),
      } as unknown as FileSystemFileHandle;
      vi.mocked(loadHandle).mockResolvedValue(fakeHandle);

      const item = { kind: 'image' as const, label: 'cat.png', ref: { type: 'handle' as const, key: 'k' } };
      const result = await hydrate(item);
      expect(result?.needsReselect).toBe(true);
      expect(result?.handle).toBe(fakeHandle);
    });

    it('resolves a handle ref with granted permission into a fresh object URL', async () => {
      const fakeFile = new File(['x'], 'cat.png', { type: 'image/png' });
      const fakeHandle = {
        kind: 'file',
        getFile: vi.fn().mockResolvedValue(fakeFile),
        queryPermission: vi.fn().mockResolvedValue('granted'),
        requestPermission: vi.fn(),
      } as unknown as FileSystemFileHandle;
      vi.mocked(loadHandle).mockResolvedValue(fakeHandle);

      const item = { kind: 'image' as const, label: 'cat.png', ref: { type: 'handle' as const, key: 'k' } };
      const result = await hydrate(item);
      expect(result?.needsReselect).toBeFalsy();
      expect(result?.src).toMatch(/^blob:/);
    });

    it('decodes text for a text-kind item with a granted handle', async () => {
      const fakeFile = new File(['hello world'], 'notes.txt', { type: 'text/plain' });
      const fakeHandle = {
        kind: 'file',
        getFile: vi.fn().mockResolvedValue(fakeFile),
        queryPermission: vi.fn().mockResolvedValue('granted'),
        requestPermission: vi.fn(),
      } as unknown as FileSystemFileHandle;
      vi.mocked(loadHandle).mockResolvedValue(fakeHandle);

      const item = { kind: 'text' as const, label: 'notes.txt', ref: { type: 'handle' as const, key: 'k' } };
      const result = await hydrate(item);
      expect(result?.text).toBe('hello world');
    });

    it('flags a blob ref as needing reselect when nothing was stored under that key', async () => {
      vi.mocked(loadBlob).mockResolvedValue(null);
      const item = { kind: 'image' as const, label: 'cat.png', ref: { type: 'blob' as const, key: 'missing' } };
      const result = await hydrate(item);
      expect(result?.needsReselect).toBe(true);
    });

    it('resolves a blob ref into a fresh object URL', async () => {
      vi.mocked(loadBlob).mockResolvedValue(new Blob(['x'], { type: 'image/png' }));
      const item = { kind: 'image' as const, label: 'cat.png', ref: { type: 'blob' as const, key: 'k' } };
      const result = await hydrate(item);
      expect(result?.needsReselect).toBeFalsy();
      expect(result?.src).toMatch(/^blob:/);
    });

    it('decodes text for a text-kind item with a blob ref', async () => {
      vi.mocked(loadBlob).mockResolvedValue(new Blob(['hello world'], { type: 'text/plain' }));
      const item = { kind: 'text' as const, label: 'notes.txt', ref: { type: 'blob' as const, key: 'k' } };
      const result = await hydrate(item);
      expect(result?.text).toBe('hello world');
    });
  });

  describe('duplicateItemRefs', () => {
    it('leaves a ref-less item (a plain URL/iframe) unchanged', async () => {
      const items = [{ kind: 'iframe' as const, src: 'https://example.com', label: 'example.com' }];
      expect(await duplicateItemRefs(items)).toEqual(items);
    });

    it('duplicates a handle-ref item under a freshly-generated key', async () => {
      const fakeHandle = { kind: 'file', name: 'cat.png' } as unknown as FileSystemFileHandle;
      vi.mocked(loadHandle).mockResolvedValue(fakeHandle);
      vi.mocked(makeKey).mockReturnValue('new-key');

      const items = [{ kind: 'image' as const, label: 'cat.png', ref: { type: 'handle' as const, key: 'old-key' } }];
      const result = await duplicateItemRefs(items);

      expect(loadHandle).toHaveBeenCalledWith('old-key');
      expect(saveHandle).toHaveBeenCalledWith('new-key', fakeHandle);
      expect(result).toEqual([{ kind: 'image', label: 'cat.png', ref: { type: 'handle', key: 'new-key' } }]);
    });

    it('duplicates a blob-ref item under a freshly-generated key', async () => {
      const fakeBlob = new Blob(['x'], { type: 'image/png' });
      vi.mocked(loadBlob).mockResolvedValue(fakeBlob);
      vi.mocked(makeKey).mockReturnValue('new-key');

      const items = [{ kind: 'image' as const, label: 'cat.png', ref: { type: 'blob' as const, key: 'old-key' } }];
      const result = await duplicateItemRefs(items);

      expect(loadBlob).toHaveBeenCalledWith('old-key');
      expect(saveBlob).toHaveBeenCalledWith('new-key', fakeBlob);
      expect(result).toEqual([{ kind: 'image', label: 'cat.png', ref: { type: 'blob', key: 'new-key' } }]);
    });

    it('leaves a session-ref item’s key alone (nothing durable to duplicate)', async () => {
      const items = [{ kind: 'image' as const, label: 'cat.png', ref: { type: 'session' as const } }];
      const result = await duplicateItemRefs(items);
      expect(result).toEqual(items);
      expect(saveHandle).not.toHaveBeenCalled();
      expect(saveBlob).not.toHaveBeenCalled();
    });

    it('falls back to the original (now-dangling) ref when the handle/blob is gone', async () => {
      vi.mocked(loadHandle).mockResolvedValue(null);
      const items = [{ kind: 'image' as const, label: 'cat.png', ref: { type: 'handle' as const, key: 'gone' } }];
      const result = await duplicateItemRefs(items);
      expect(result).toEqual(items);
      expect(saveHandle).not.toHaveBeenCalled();
    });

    it('strips session-only fields (src/text/handle/needsReselect) from the duplicate, same as toPersisted', async () => {
      vi.mocked(loadBlob).mockResolvedValue(new Blob(['x']));
      const items = [
        {
          kind: 'image' as const,
          label: 'cat.png',
          src: 'blob:live-only',
          needsReselect: false,
          ref: { type: 'blob' as const, key: 'old-key' },
        },
      ];
      const result = await duplicateItemRefs(items);
      expect(result[0]).not.toHaveProperty('src');
      expect(result[0]).not.toHaveProperty('needsReselect');
    });
  });

  it('revokeIfBlob only revokes blob: URLs', () => {
    let revoked = '';
    const original = URL.revokeObjectURL;
    URL.revokeObjectURL = (url: string) => {
      revoked = url;
    };
    revokeIfBlob({ kind: 'iframe', src: 'https://example.com' });
    expect(revoked).toBe('');
    revokeIfBlob({ kind: 'image', src: 'blob:xyz' });
    expect(revoked).toBe('blob:xyz');
    URL.revokeObjectURL = original;
  });
});
