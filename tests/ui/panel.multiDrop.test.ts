import { describe, it, expect, beforeAll, beforeEach } from 'vitest';
import { Panel } from '@/ui/panel';
import { MemoryStorageAdapter, setStorage } from '@/platform/storage';
import { registerDefaultModules } from '@/core/modules';

/**
 * Regression test for the multi-file drag-and-drop bug: dropping several
 * files at once silently kept only the first one, because the old
 * `handleDropEvent` awaited each item's `getAsFileSystemHandle()` and then
 * fully ingested it (disk read + IndexedDB save + persist) before moving on
 * to the next `DataTransferItem`. Real `DataTransferItem`s are only
 * reliably readable *synchronously*, during the drop event's own dispatch —
 * once a handler crosses an `await`, the browser invalidates the rest of
 * the list and later items start returning nothing.
 *
 * jsdom doesn't model that invalidation itself, so this fake item models it
 * directly: it answers normally only while still inside the synchronous
 * call stack of the event dispatch, and returns nothing once a microtask
 * has elapsed — exactly the window a per-item `await` inside the drop
 * handler would cross. The fix (capture every item's data synchronously in
 * one pass, *then* await) never gives the invalidation a chance to kick in;
 * the old code (await per item, inside the loop) would.
 */
function makeFakeItem(file: File): DataTransferItem {
  let expired = false;
  queueMicrotask(() => {
    expired = true;
  });

  // Deliberately has no `getAsFileSystemHandle` — a real
  // `FileSystemFileHandle` can't be structured-cloned by fake-indexeddb the
  // way a browser clones it natively, so that branch isn't exercisable in a
  // unit test. This still hits the exact code path the bug lived in: the
  // plain `getAsFile()` capture, read either synchronously up front (fixed)
  // or lazily interleaved with awaits (broken).
  return {
    kind: 'file',
    type: file.type,
    getAsFile: () => (expired ? null : file),
  } as unknown as DataTransferItem;
}

function makeFakeDrop(files: File[]): DragEvent {
  const items = files.map((file) => makeFakeItem(file));
  const dataTransfer = {
    items,
    files,
    getData: () => '',
  } as unknown as DataTransfer;

  // jsdom doesn't implement a global `DragEvent` constructor (drag-and-drop
  // isn't part of its supported feature set), so a plain `Event` is used
  // instead and `dataTransfer` is attached manually — `panel.ts` only reads
  // `event.dataTransfer`, so this is indistinguishable to the code under
  // test from a real `DragEvent`.
  const event = new Event('drop', { bubbles: true, cancelable: true });
  Object.defineProperty(event, 'dataTransfer', { value: dataTransfer });
  return event as unknown as DragEvent;
}

describe('Panel — dropping multiple files at once', () => {
  beforeAll(() => {
    registerDefaultModules();
  });

  beforeEach(() => {
    setStorage(new MemoryStorageAdapter());
  });

  it('ingests every file from a single drop, not just the first', async () => {
    const root = document.createElement('div');
    const panel = new Panel({ storageKey: 'multi-drop-slot' });
    await panel.mount(root);

    const files = [
      new File(['one'], 'one.txt', { type: 'text/plain' }),
      new File(['two'], 'two.txt', { type: 'text/plain' }),
      new File(['three'], 'three.txt', { type: 'text/plain' }),
    ];
    const event = makeFakeDrop(files);

    const dropzone = root.querySelector<HTMLDivElement>('.dropzone')!;
    dropzone.dispatchEvent(event);

    // Let the whole async ingestion chain (Promise.all + sequential commits
    // + persist) settle.
    await new Promise((resolve) => setTimeout(resolve, 100));

    expect(root.querySelectorAll('.carousel-dot').length).toBe(3);
  });
});
