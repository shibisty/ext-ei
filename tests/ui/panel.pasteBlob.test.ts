import { describe, it, expect, beforeAll, beforeEach } from 'vitest';
import { Panel } from '@/ui/panel';
import { getStorage, MemoryStorageAdapter, setStorage } from '@/platform/storage';
import { registerDefaultModules } from '@/core/modules';
import { BLOB_SIZE_LIMIT } from '@/platform/fileStore';

/**
 * Regression coverage for the "Ctrl+V-pasted content is always lost on
 * reload" bug: a pasted file has no FileSystemFileHandle to fall back on,
 * so before `ingestSessionFile` learned to store small files' bytes in
 * IndexedDB (`ref: { type: 'blob' }`), every pasted file became
 * `ref: { type: 'session' }` — bytes that only ever existed for that one
 * page instance — and came back as a "choose file again" prompt on the very
 * next open. These tests exercise the real storage + IndexedDB round-trip
 * (no mocks — see `tests/setup.ts` for why a real `Blob`/`File` survives
 * `fake-indexeddb`'s clone-on-insert here), simulating "reopen the
 * popup/sidebar" as mounting a *second*, independent `Panel` on the same
 * storage key.
 */
function makeFakePaste(files: File[]): ClipboardEvent {
  const clipboardData = {
    files,
    items: files.map((file) => ({ kind: 'file', getAsFile: () => file }) as DataTransferItem),
    getData: () => '',
  } as unknown as DataTransfer;

  // jsdom doesn't implement a global `ClipboardEvent` constructor — a plain
  // `Event` with `clipboardData` attached manually is indistinguishable to
  // `panel.ts`, which only ever reads `event.clipboardData`.
  const event = new Event('paste', { bubbles: true, cancelable: true });
  Object.defineProperty(event, 'clipboardData', { value: clipboardData });
  return event as unknown as ClipboardEvent;
}

describe('Panel — pasted files persist across reopen (small files only)', () => {
  beforeAll(() => {
    registerDefaultModules();
  });

  beforeEach(() => {
    setStorage(new MemoryStorageAdapter());
  });

  it('a small pasted image gets a blob ref and survives a simulated reopen', async () => {
    const root = document.createElement('div');
    const panel = new Panel({ storageKey: 'paste-slot' });
    await panel.mount(root);

    const file = new File(['fake-png-bytes'], 'screenshot.png', { type: 'image/png' });
    panel.element.dispatchEvent(makeFakePaste([file]));
    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(root.querySelector('img.preview-media')).not.toBeNull();

    const stored = await getStorage().get<{ items: Array<{ ref?: { type: string } }> }>('paste-slot');
    expect(stored?.items[0]?.ref?.type).toBe('blob');

    // Simulate reopening the popup/sidebar: a brand-new Panel instance,
    // mounted fresh, reading the same storage key.
    const reopenedRoot = document.createElement('div');
    const reopened = new Panel({ storageKey: 'paste-slot' });
    await reopened.mount(reopenedRoot);

    expect(reopenedRoot.querySelector('.reconnect, .doc-open')).toBeNull();
    expect(reopenedRoot.querySelector('img.preview-media')).not.toBeNull();
  });

  it('a pasted file over the size cap falls back to a session ref (needs reselect after reopen), same as before', async () => {
    const root = document.createElement('div');
    const panel = new Panel({ storageKey: 'paste-slot-big' });
    await panel.mount(root);

    const file = new File(['small-content'], 'huge.bin', { type: 'application/octet-stream' });
    Object.defineProperty(file, 'size', { value: BLOB_SIZE_LIMIT + 1 });
    panel.element.dispatchEvent(makeFakePaste([file]));
    await new Promise((resolve) => setTimeout(resolve, 50));

    const stored = await getStorage().get<{ items: Array<{ ref?: { type: string } }> }>('paste-slot-big');
    expect(stored?.items[0]?.ref?.type).toBe('session');

    const reopenedRoot = document.createElement('div');
    const reopened = new Panel({ storageKey: 'paste-slot-big' });
    await reopened.mount(reopenedRoot);

    // Session-only bytes are genuinely gone — the reconnect/"choose file
    // again" card is the correct, expected outcome here, not a regression.
    expect(reopenedRoot.querySelector('.doc-open')).not.toBeNull();
  });
});
