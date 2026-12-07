import { describe, it, expect } from 'vitest';
import { saveHandle, loadHandle, deleteHandle, saveBlob, loadBlob, deleteBlob, makeKey } from '@/platform/fileStore';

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

// Unlike a handle (an opaque, platform-only reference), a Blob is a real,
// structured-cloneable value — these round-trip actual bytes through
// IndexedDB (via `tests/setup.ts`'s Node-Blob swap, see the comment there
// for why that's needed under jsdom), the same path `ingestSessionFile`
// and `hydrate`'s `ref.type === 'blob'` branch rely on in the app itself.
describe('fileStore (IndexedDB) — blobs', () => {
  it('returns null for a key that was never stored', async () => {
    expect(await loadBlob(`missing-${makeKey()}`)).toBeNull();
  });

  it('round-trips a blob’s bytes and mime type by key', async () => {
    const key = makeKey();
    const blob = new Blob(['hello world'], { type: 'text/plain' });
    await saveBlob(key, blob);
    const loaded = await loadBlob(key);
    expect(loaded).not.toBeNull();
    expect(loaded!.type).toBe('text/plain');
    expect(await loaded!.text()).toBe('hello world');
  });

  it('deleteBlob removes the stored entry', async () => {
    const key = makeKey();
    await saveBlob(key, new Blob(['x']));
    await deleteBlob(key);
    expect(await loadBlob(key)).toBeNull();
  });

  it('overwriting a key with a new save replaces the old value', async () => {
    const key = makeKey();
    await saveBlob(key, new Blob(['first'], { type: 'text/plain' }));
    await saveBlob(key, new Blob(['second'], { type: 'text/plain' }));
    const loaded = await loadBlob(key);
    expect(await loaded!.text()).toBe('second');
  });

  it('handles and blobs live under independent keys, even when reused', async () => {
    // Both stores are opened on the same underlying IndexedDB connection
    // (see `openDb` in fileStore.ts) — this guards against a key for one
    // ever accidentally resolving to a value saved in the other.
    const key = makeKey();
    await saveHandle(key, { kind: 'file', name: 'handle-value' } as unknown as FileSystemFileHandle);
    await saveBlob(key, new Blob(['blob-value'], { type: 'text/plain' }));
    expect((await loadHandle(key) as unknown as { name: string }).name).toBe('handle-value');
    expect(await (await loadBlob(key))!.text()).toBe('blob-value');
  });
});
