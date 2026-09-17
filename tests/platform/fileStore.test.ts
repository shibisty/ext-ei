import { describe, it, expect } from 'vitest';
import { saveHandle, loadHandle, deleteHandle, makeKey } from '@/platform/fileStore';

// Real FileSystemFileHandle objects are opaque, method-bearing platform
// objects that only a real browser knows how to structured-clone. These
// tests exercise the actual IndexedDB round-trip (via fake-indexeddb) using
// plain, cloneable stand-ins — fileStore.ts itself never inspects the
// handle's shape, it just stores and retrieves it by key.
describe('fileStore (IndexedDB)', () => {
  it('makeKey returns distinct, prefixed keys', () => {
    const a = makeKey();
    const b = makeKey();
    expect(a).not.toBe(b);
    expect(a).toMatch(/^file-/);
  });

  it('returns null for a key that was never stored', async () => {
    expect(await loadHandle(`missing-${makeKey()}`)).toBeNull();
  });

  it('round-trips a stored value by key', async () => {
    const key = makeKey();
    const stub = { kind: 'file', name: 'demo.txt' } as unknown as FileSystemFileHandle;
    await saveHandle(key, stub);
    expect(await loadHandle(key)).toEqual(stub);
  });

  it('deleteHandle removes the stored entry', async () => {
    const key = makeKey();
    await saveHandle(key, { kind: 'file', name: 'x' } as unknown as FileSystemFileHandle);
    await deleteHandle(key);
    expect(await loadHandle(key)).toBeNull();
  });

  it('overwriting a key with a new save replaces the old value', async () => {
    const key = makeKey();
    await saveHandle(key, { kind: 'file', name: 'first' } as unknown as FileSystemFileHandle);
    await saveHandle(key, { kind: 'file', name: 'second' } as unknown as FileSystemFileHandle);
    const loaded = await loadHandle(key);
    expect((loaded as unknown as { name: string }).name).toBe('second');
  });
});
