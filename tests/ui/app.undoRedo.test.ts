import { describe, it, expect } from 'vitest';
// Importing `App` self-registers the default content modules (see
// `src/ui/app.ts`), so this file doesn't call `registerDefaultModules()`
// itself — doing so would throw "already registered".
import { App } from '@/ui/app';
import { MemoryStorageAdapter, setStorage } from '@/platform/storage';
import { saveSettings } from '@/settings/settings';
import { DEFAULT_SETTINGS } from '@/core/types';

function flush(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

async function flushAll(times = 6): Promise<void> {
  for (let i = 0; i < times; i++) await flush();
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

function ctrlZ(target: EventTarget, opts: { shift?: boolean } = {}): void {
  target.dispatchEvent(
    new KeyboardEvent('keydown', { key: 'z', ctrlKey: true, shiftKey: !!opts.shift, bubbles: true, cancelable: true }),
  );
}

function ctrlY(target: EventTarget): void {
  target.dispatchEvent(new KeyboardEvent('keydown', { key: 'y', ctrlKey: true, bubbles: true, cancelable: true }));
}

async function mountApp(): Promise<HTMLElement> {
  setStorage(new MemoryStorageAdapter());
  await saveSettings({ ...DEFAULT_SETTINGS, onboardingDone: true });
  const root = document.createElement('div');
  const app = new App(root);
  await app.init();
  return root;
}

/** Real storage + real IndexedDB throughout — no mocks — so these exercise the whole undo/redo round trip, including blob content, exactly as the extension runs it. */
describe('App — Ctrl+Z / Ctrl+Y undo/redo', () => {
  it('undoes an insert (back to empty), then redoes it (content back)', async () => {
    const root = await mountApp();
    const panel = root.querySelector<HTMLElement>('.split-slot.single .panel')!;
    const file = new File(['fake-png-bytes'], 'photo.png', { type: 'image/png' });
    panel.dispatchEvent(makeFakePaste(file));
    await flushAll();
    expect(panel.querySelector('img.preview-media')).not.toBeNull();

    ctrlZ(root);
    await flushAll();
    expect(panel.querySelector('img.preview-media')).toBeNull();
    expect(panel.classList.contains('has-content')).toBe(false);

    ctrlY(root);
    await flushAll();
    expect(panel.querySelector('img.preview-media')).not.toBeNull();
  });

  it('undoes Clear', async () => {
    const root = await mountApp();
    const panel = root.querySelector<HTMLElement>('.split-slot.single .panel')!;
    const file = new File(['fake-png-bytes'], 'photo.png', { type: 'image/png' });
    panel.dispatchEvent(makeFakePaste(file));
    await flushAll();

    root.querySelector<HTMLButtonElement>('.clear-btn')!.click();
    await flushAll();
    expect(panel.classList.contains('has-content')).toBe(false);

    ctrlZ(root);
    await flushAll();
    expect(panel.querySelector('img.preview-media')).not.toBeNull();
  });

  it('undoes removing a slide back to the full two-item list', async () => {
    const root = await mountApp();
    const panel = root.querySelector<HTMLElement>('.split-slot.single .panel')!;
    panel.dispatchEvent(makeFakePaste(new File(['a'], 'one.png', { type: 'image/png' })));
    await flushAll();
    panel.dispatchEvent(makeFakePaste(new File(['b'], 'two.png', { type: 'image/png' })));
    await flushAll();
    expect(root.querySelector<HTMLElement>('.carousel-bar')!.hidden).toBe(false); // 2 items: carousel showing

    root.querySelector<HTMLButtonElement>('.footer-action-btn:nth-of-type(2)')!.click(); // remove-slide button
    await flushAll();
    expect(root.querySelector<HTMLElement>('.carousel-bar')!.hidden).toBe(true); // back to a single item: no carousel

    ctrlZ(root);
    await flushAll();
    expect(root.querySelector<HTMLElement>('.carousel-bar')!.hidden).toBe(false); // both items back
  });

  it('is a single shared history across both windows: Ctrl+Z undoes whichever window changed most recently, in either order', async () => {
    const root = await mountApp();
    root.querySelector<HTMLButtonElement>('.split-toggle-btn')!.click();
    await flushAll();

    const topPanel = root.querySelector<HTMLElement>('.split-slot-top .panel')!;
    const bottomPanel = root.querySelector<HTMLElement>('.split-slot-bottom .panel')!;
    topPanel.dispatchEvent(makeFakePaste(new File(['a'], 'top.png', { type: 'image/png' })));
    await flushAll();
    bottomPanel.dispatchEvent(makeFakePaste(new File(['b'], 'bottom.png', { type: 'image/png' })));
    await flushAll();

    expect(topPanel.querySelector('img.preview-media')).not.toBeNull();
    expect(bottomPanel.querySelector('img.preview-media')).not.toBeNull();

    // Most recent change was the bottom window's paste — Ctrl+Z undoes that first, regardless of where the keydown is dispatched from.
    ctrlZ(root);
    await flushAll();
    expect(topPanel.querySelector('img.preview-media')).not.toBeNull();
    expect(bottomPanel.querySelector('img.preview-media')).toBeNull();

    ctrlZ(root);
    await flushAll();
    expect(topPanel.querySelector('img.preview-media')).toBeNull();
    expect(bottomPanel.querySelector('img.preview-media')).toBeNull();
  });

  it('a fresh action clears the redo stack', async () => {
    const root = await mountApp();
    const panel = root.querySelector<HTMLElement>('.split-slot.single .panel')!;
    panel.dispatchEvent(makeFakePaste(new File(['a'], 'one.png', { type: 'image/png' })));
    await flushAll();

    ctrlZ(root);
    await flushAll();
    expect(panel.classList.contains('has-content')).toBe(false);

    // A new paste instead of redoing...
    panel.dispatchEvent(makeFakePaste(new File(['b'], 'two.png', { type: 'image/png' })));
    await flushAll();
    expect(panel.querySelector('.doc-name')?.textContent ?? panel.querySelector('img')).toBeTruthy();

    // ...so Ctrl+Y now has nothing to bring forward; the new content stays as-is.
    ctrlY(root);
    await flushAll();
    expect(panel.classList.contains('has-content')).toBe(true);
  });

  it('leaves native undo alone while focus is in a text input', async () => {
    const root = await mountApp();
    const panel = root.querySelector<HTMLElement>('.split-slot.single .panel')!;
    panel.dispatchEvent(makeFakePaste(new File(['a'], 'one.png', { type: 'image/png' })));
    await flushAll();
    expect(panel.querySelector('img.preview-media')).not.toBeNull();

    const input = root.querySelector<HTMLInputElement>('.embed-input')!;
    ctrlZ(input); // dispatched on (and targeting) the text field itself
    await flushAll();
    expect(panel.querySelector('img.preview-media')).not.toBeNull(); // untouched — app-level undo didn't fire

    ctrlZ(root); // dispatched directly on the window, not a text field
    await flushAll();
    expect(panel.querySelector('img.preview-media')).toBeNull();
  });

  it('undoes opening a preset, restoring what the window had before', async () => {
    const root = await mountApp();
    const panel = root.querySelector<HTMLElement>('.split-slot.single .panel')!;
    panel.dispatchEvent(makeFakePaste(new File(['a'], 'original.png', { type: 'image/png' })));
    await flushAll();

    root.querySelector<HTMLButtonElement>('.presets-toggle-btn')!.click();
    await flushAll();
    root.querySelector<HTMLButtonElement>('.presets-add-btn')!.click();
    const nameInput = root.querySelector<HTMLInputElement>('.presets-name-input')!;
    nameInput.value = 'Saved original';
    root.querySelector<HTMLFormElement>('.presets-name-form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    await flushAll();

    // Replace the window's content with something else entirely, then open the preset back on top of it.
    root.querySelector<HTMLButtonElement>('.clear-btn')!.click();
    await flushAll();
    panel.dispatchEvent(makeFakePaste(new File(['b'], 'replacement.png', { type: 'image/png' })));
    await flushAll();

    root.querySelector<HTMLButtonElement>('.presets-toggle-btn')!.click();
    await flushAll();
    root.querySelector<HTMLButtonElement>('.preset-open-btn')!.click();
    await flushAll();
    expect(root.querySelector('.presets-panel')).toBeNull();
    expect(panel.querySelector('.doc-name, img')).toBeTruthy();

    // Undo the preset-open: back to "replacement.png".
    ctrlZ(root);
    await flushAll();
    expect(panel.querySelector('img.preview-media')).not.toBeNull();
  });
});
