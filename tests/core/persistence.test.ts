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
  makeKey: vi.fn(() => 'file-test-key'),
}));

import { toPersisted, hydrate, revokeIfBlob } from '@/core/persistence';
import { resetRegistry } from '@/core/registry';
import { registerDefaultModules } from '@/core/modules';
import { loadHandle } from '@/platform/fileStore';

describe('persistence', () => {
  beforeEach(() => {
    resetRegistry();
    registerDefaultModules();
    vi.mocked(loadHandle).mockReset();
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
