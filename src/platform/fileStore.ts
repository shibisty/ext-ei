// Stores two different things in IndexedDB, keyed by a short id each:
// FileSystemFileHandle objects (`file-handles`, Chromium only — chrome.storage.local
// itself only ever holds { kind, label, ref: { type: 'handle', key } }, never
// the file's bytes, so there's no practical size limit for these) and, for
// files with no such handle to fall back on (anything Ctrl+V-pasted, or a
// drop on a browser/source that doesn't yield one), the file's own bytes as
// a Blob (`file-blobs`, see BLOB_SIZE_LIMIT below for the size this applies
// up to).

const DB_NAME = 'embed-inserter';
const STORE_NAME = 'file-handles';
const BLOB_STORE_NAME = 'file-blobs';
const DB_VERSION = 2;

/**
 * Ctrl+V-pasted files (and any drop that doesn't yield a FileSystemFileHandle)
 * have no persistent reference to re-read from — only their actual bytes,
 * which only ever exist in memory, would let them survive a reload. Storing
 * those bytes as a Blob in IndexedDB (rather than leaving them session-only)
 * fixes that, but unlike a handle this *does* copy the file's bytes into
 * extension storage — so it's capped to "small" files. Above this, a pasted/
 * dropped file falls back to the previous behavior: a "choose file again"
 * prompt after reload.
 */
export const BLOB_SIZE_LIMIT = 15 * 1024 * 1024; // 15 MB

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
        if (!req.result.objectStoreNames.contains(BLOB_STORE_NAME)) {
          req.result.createObjectStore(BLOB_STORE_NAME);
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

export async function saveBlob(key: string, blob: Blob): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(BLOB_STORE_NAME, 'readwrite');
    tx.objectStore(BLOB_STORE_NAME).put(blob, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error as Error);
  });
}

export async function loadBlob(key: string): Promise<Blob | null> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(BLOB_STORE_NAME, 'readonly');
    const req = tx.objectStore(BLOB_STORE_NAME).get(key);
    req.onsuccess = () => resolve((req.result as Blob | undefined) ?? null);
    req.onerror = () => reject(req.error as Error);
  });
}

export async function deleteBlob(key: string): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(BLOB_STORE_NAME, 'readwrite');
    tx.objectStore(BLOB_STORE_NAME).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error as Error);
  });
}

export function makeKey(): string {
  return `file-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
