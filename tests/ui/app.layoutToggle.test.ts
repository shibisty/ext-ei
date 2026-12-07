import { describe, it, expect } from 'vitest';
// Importing `App` self-registers the default content modules (see
// `src/ui/app.ts`), so this file doesn't call `registerDefaultModules()`
// itself — doing so would throw "already registered".
import { App } from '@/ui/app';
import { MemoryStorageAdapter, setStorage } from '@/platform/storage';

function flush(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

function makeFakePaste(file: File): ClipboardEvent {
  const clipboardData = {
    files: [file],
    items: [{ kind: 'file', getAsFile: () => file } as DataTransferItem],
    getData: () => '',
  } as unknown as DataTransfer;
  const event = new Event('paste', { bubbles: true, cancelable: true });
  Object.defineProperty(event, 'clipboardData', { value: clipboardData });
  return event as unknown as ClipboardEvent;
}

/**
 * Regression test for "turning split view off and back on loses whatever
 * was in the bottom window" — not a layout-toggle-specific bug, it turned
 * out, but the same root cause as any pasted item never surviving a
 * reload: switching `windowLayout` destroys and recreates every `Panel`
 * instance (see `App.buildLayout`), and before `ingestSessionFile` learned
 * to persist small pasted files' bytes to IndexedDB, a *handle-less* item
 * (pasted, or dropped on a source that doesn't yield a handle) had nothing
 * left to rehydrate from on the next mount — toggling the layout just
 * happened to be the easiest way to notice it. This exercises the real
 * storage + IndexedDB stack (no mocks), through the actual split-toggle
 * button, confirming it's fixed now that paste goes through a blob ref.
 */
describe('App — split-view toggle preserves pasted content', () => {
  it('a small pasted image in the bottom window survives switching to 1 window and back to 2', async () => {
    setStorage(new MemoryStorageAdapter());
    const root = document.createElement('div');
    const app = new App(root);
    await app.init();

    root.querySelector<HTMLButtonElement>('.split-toggle-btn')!.click();
    await flush();
    await flush();
    expect(root.querySelectorAll('.panel').length).toBe(2);

    const bottomPanel = root.querySelector<HTMLElement>('.split-slot-bottom .panel')!;
    const file = new File(['fake-png-bytes'], 'screenshot.png', { type: 'image/png' });
    bottomPanel.dispatchEvent(makeFakePaste(file));
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(bottomPanel.querySelector('img.preview-media')).not.toBeNull();

    // Off, then back on.
    root.querySelector<HTMLButtonElement>('.split-toggle-btn')!.click();
    await flush();
    await flush();
    expect(root.querySelectorAll('.panel').length).toBe(1);

    root.querySelector<HTMLButtonElement>('.split-toggle-btn')!.click();
    await flush();
    await flush();
    expect(root.querySelectorAll('.panel').length).toBe(2);

    const bottomPanelAgain = root.querySelector<HTMLElement>('.split-slot-bottom .panel')!;
    expect(bottomPanelAgain.querySelector('img.preview-media')).not.toBeNull();
    expect(bottomPanelAgain.querySelector('.doc-open')).toBeNull();
  });
});
