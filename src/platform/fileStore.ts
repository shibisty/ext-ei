// Stores FileSystemFileHandle objects in IndexedDB, keyed by a short id.
// chrome.storage.local only ever holds { kind, label, ref: { type: 'handle', key } }
// — never the file's bytes — so there's no practical size limit on inserted files.
// Firefox doesn't yet implement the File System Access API, so `handle` is
// simply never available there; callers fall back to `ref: { type: 'session' }`.

const DB_NAME = 'embed-inserter';
const STORE_NAME = 'file-handles';
const DB_VERSION = 1;

// Reused across every load/save/delete call instead of reopening a fresh
// connection each time. A cold `indexedDB.open()` isn't free — on a
// short-lived popup/sidebar page opening several items at once (or two
// panels in split view, each hydrating in parallel), reopening per call
// measurably added to the "why is nothing showing yet" delay on open.
let dbPromise: Promise<IDBDatabase> | null = null;

function openDb(): Promise<IDBDatabase> {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(STORE_NAME)) {
          req.result.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => {
        // If the connection is ever closed elsewhere (or lost, e.g. the
        // browser reclaiming it), forget it so the next call reopens
        // instead of reusing a dead handle forever.
        req.result.onclose = () => {
          if (dbPromise) dbPromise = null;
        };
        resolve(req.result);
      };
      req.onerror = () => {
        dbPromise = null;
        reject(req.error as Error);
      };
    });
  }
  return dbPromise;
}

export async function saveHandle(key: string, handle: FileSystemFileHandle): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(handle, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error as Error);
  });
}

export async function loadHandle(key: string): Promise<FileSystemFileHandle | null> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const req = tx.objectStore(STORE_NAME).get(key);
    req.onsuccess = () => resolve((req.result as FileSystemFileHandle | undefined) ?? null);
    req.onerror = () => reject(req.error as Error);
  });
}

export async function deleteHandle(key: string): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error as Error);
  });
}

export function makeKey(): string {
  return `file-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
