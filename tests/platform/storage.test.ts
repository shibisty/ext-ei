import { describe, it, expect } from 'vitest';
import { MemoryStorageAdapter } from '@/platform/storage';

describe('MemoryStorageAdapter', () => {
  it('returns undefined for a key that was never set', async () => {
    const storage = new MemoryStorageAdapter();
    expect(await storage.get('missing')).toBeUndefined();
  });

  it('round-trips a value through set/get', async () => {
    const storage = new MemoryStorageAdapter();
    await storage.set('key', { a: 1 });
    expect(await storage.get('key')).toEqual({ a: 1 });
  });

  it('removes a value', async () => {
    const storage = new MemoryStorageAdapter();
    await storage.set('key', 'value');
    await storage.remove('key');
    expect(await storage.get('key')).toBeUndefined();
  });

  it('notifies onChanged listeners on set and remove, scoped to their key', async () => {
    const storage = new MemoryStorageAdapter();
    const seenA: unknown[] = [];
    const seenB: unknown[] = [];
    storage.onChanged('a', (v) => seenA.push(v));
    storage.onChanged('b', (v) => seenB.push(v));

    await storage.set('a', 1);
    await storage.set('b', 2);
    await storage.remove('a');

    expect(seenA).toEqual([1, undefined]);
    expect(seenB).toEqual([2]);
  });

  it('unsubscribe stops further notifications', async () => {
    const storage = new MemoryStorageAdapter();
    const seen: unknown[] = [];
    const unsubscribe = storage.onChanged('a', (v) => seen.push(v));
    await storage.set('a', 1);
    unsubscribe();
    await storage.set('a', 2);
    expect(seen).toEqual([1]);
  });
});
