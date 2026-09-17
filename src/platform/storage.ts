import { ext } from './browser';

/**
 * A tiny key/value + change-notification interface. Every piece of app code
 * (panels, settings) talks to a `StorageAdapter` instead of `chrome.storage`
 * directly, which is what lets `tests/` exercise the real logic with an
 * in-memory adapter instead of mocking the extension APIs.
 */
export interface StorageAdapter {
  get<T>(key: string): Promise<T | undefined>;
  set(key: string, value: unknown): Promise<void>;
  remove(key: string): Promise<void>;
  /** Subscribe to changes for a given key. Returns an unsubscribe function. */
  onChanged(key: string, cb: (newValue: unknown) => void): () => void;
}

class ChromeStorageAdapter implements StorageAdapter {
  async get<T>(key: string): Promise<T | undefined> {
    const data = await ext.storage.local.get(key);
    return data[key] as T | undefined;
  }

  async set(key: string, value: unknown): Promise<void> {
    await ext.storage.local.set({ [key]: value });
  }

  async remove(key: string): Promise<void> {
    await ext.storage.local.remove(key);
  }

  onChanged(key: string, cb: (newValue: unknown) => void): () => void {
    const listener = (
      changes: Record<string, chrome.storage.StorageChange>,
      area: string,
    ) => {
      if (area === 'local' && Object.prototype.hasOwnProperty.call(changes, key)) {
        cb(changes[key]?.newValue);
      }
    };
    ext.storage.onChanged.addListener(listener);
    return () => ext.storage.onChanged.removeListener(listener);
  }
}

/** In-memory adapter used by tests and any non-extension context. */
export class MemoryStorageAdapter implements StorageAdapter {
  private store = new Map<string, unknown>();
  private listeners = new Map<string, Set<(v: unknown) => void>>();

  async get<T>(key: string): Promise<T | undefined> {
    return this.store.get(key) as T | undefined;
  }

  async set(key: string, value: unknown): Promise<void> {
    this.store.set(key, value);
    this.listeners.get(key)?.forEach((cb) => cb(value));
  }

  async remove(key: string): Promise<void> {
    this.store.delete(key);
    this.listeners.get(key)?.forEach((cb) => cb(undefined));
  }

  onChanged(key: string, cb: (newValue: unknown) => void): () => void {
    if (!this.listeners.has(key)) this.listeners.set(key, new Set());
    this.listeners.get(key)!.add(cb);
    return () => this.listeners.get(key)?.delete(cb);
  }
}

let adapter: StorageAdapter = new ChromeStorageAdapter();

export function getStorage(): StorageAdapter {
  return adapter;
}

/** Test hook: swap in a `MemoryStorageAdapter` (or any fake) for the duration of a suite. */
export function setStorage(next: StorageAdapter): void {
  adapter = next;
}
