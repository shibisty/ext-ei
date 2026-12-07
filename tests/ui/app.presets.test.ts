import { describe, it, expect } from 'vitest';
// Importing `App` self-registers the default content modules (see
// `src/ui/app.ts`), so this file doesn't call `registerDefaultModules()`
// itself — doing so would throw "already registered".
import { App } from '@/ui/app';
import { MemoryStorageAdapter, setStorage } from '@/platform/storage';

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

/** Real storage + real IndexedDB throughout — no mocks — so this exercises the whole save/open/rename/delete round trip exactly as the extension runs it. */
describe('App — Presets', () => {
  it('saves the current (single) window as a named preset, then opening it after Clear brings the content back', async () => {
    setStorage(new MemoryStorageAdapter());
    const root = document.createElement('div');
    const app = new App(root);
    await app.init();

    const panel = root.querySelector<HTMLElement>('.split-slot.single .panel')!;
    const file = new File(['fake-png-bytes'], 'photo.png', { type: 'image/png' });
    panel.dispatchEvent(makeFakePaste(file));
    await flushAll();
    expect(panel.querySelector('img.preview-media')).not.toBeNull();

    root.querySelector<HTMLButtonElement>('.presets-toggle-btn')!.click();
    await flushAll();
    expect(root.querySelector('.presets-panel')).not.toBeNull();

    // Single-window layout: no top/bottom chooser, straight to the name form.
    root.querySelector<HTMLButtonElement>('.presets-add-btn')!.click();
    const nameInput = root.querySelector<HTMLInputElement>('.presets-name-input')!;
    nameInput.value = 'My Snapshot';
    root.querySelector<HTMLFormElement>('.presets-name-form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    await flushAll();

    expect(root.querySelector('.preset-name')?.textContent).toBe('My Snapshot');

    // Clear the live window, then reopen it from the preset.
    root.querySelector<HTMLButtonElement>('.clear-btn')!.click();
    await flushAll();
    expect(panel.querySelector('img.preview-media')).toBeNull();

    root.querySelector<HTMLButtonElement>('.presets-toggle-btn')!.click();
    await flushAll();
    root.querySelector<HTMLButtonElement>('.preset-open-btn')!.click();
    await flushAll();

    // Opening closes the overlay and the content is back.
    expect(root.querySelector('.presets-panel')).toBeNull();
    const panelAfter = root.querySelector<HTMLElement>('.split-slot.single .panel')!;
    expect(panelAfter.querySelector('img.preview-media')).not.toBeNull();
  });

  it('renames and deletes a preset', async () => {
    setStorage(new MemoryStorageAdapter());
    const root = document.createElement('div');
    const app = new App(root);
    await app.init();

    const panel = root.querySelector<HTMLElement>('.split-slot.single .panel')!;
    const file = new File(['fake-png-bytes'], 'photo.png', { type: 'image/png' });
    panel.dispatchEvent(makeFakePaste(file));
    await flushAll();

    root.querySelector<HTMLButtonElement>('.presets-toggle-btn')!.click();
    await flushAll();
    root.querySelector<HTMLButtonElement>('.presets-add-btn')!.click();
    const nameInput = root.querySelector<HTMLInputElement>('.presets-name-input')!;
    nameInput.value = 'Original name';
    root.querySelector<HTMLFormElement>('.presets-name-form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    await flushAll();

    root.querySelector<HTMLButtonElement>('.preset-action-btn')!.click(); // rename is the first action button
    const renameInput = root.querySelector<HTMLInputElement>('.preset-name-input')!;
    renameInput.value = 'Renamed';
    renameInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    await flushAll();

    expect(root.querySelector('.preset-name')?.textContent).toBe('Renamed');

    const deleteBtn = root.querySelectorAll<HTMLButtonElement>('.preset-action-btn')[1]!;
    deleteBtn.click();
    await flushAll();

    expect(root.querySelector('.preset-row')).toBeNull();
    expect(root.querySelector('.presets-empty')).not.toBeNull();
  });

  it('split layout: saves into the chosen window via the inline chooser, and opening also asks which window', async () => {
    setStorage(new MemoryStorageAdapter());
    const root = document.createElement('div');
    const app = new App(root);
    await app.init();

    root.querySelector<HTMLButtonElement>('.split-toggle-btn')!.click();
    await flushAll();
    expect(root.querySelectorAll('.panel').length).toBe(2);

    const bottomPanel = root.querySelector<HTMLElement>('.split-slot-bottom .panel')!;
    const file = new File(['fake-png-bytes'], 'bottom.png', { type: 'image/png' });
    bottomPanel.dispatchEvent(makeFakePaste(file));
    await flushAll();

    root.querySelector<HTMLButtonElement>('.presets-toggle-btn')!.click();
    await flushAll();
    root.querySelector<HTMLButtonElement>('.presets-add-btn')!.click();
    expect(root.querySelector('.presets-window-chooser')).not.toBeNull();

    const windowBtns = root.querySelectorAll<HTMLButtonElement>('.presets-window-btn');
    expect(windowBtns.length).toBe(2);
    windowBtns[1]!.click(); // "Bottom"
    await flushAll();

    const nameInput = root.querySelector<HTMLInputElement>('.presets-name-input')!;
    nameInput.value = 'Bottom snapshot';
    root.querySelector<HTMLFormElement>('.presets-name-form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    await flushAll();
    expect(root.querySelector('.preset-name')?.textContent).toBe('Bottom snapshot');

    // Opening it back, still in split layout, should ask which window too.
    root.querySelector<HTMLButtonElement>('.preset-open-btn')!.click();
    await flushAll();
    const openChooserBtns = root.querySelectorAll<HTMLButtonElement>('.presets-window-btn');
    expect(openChooserBtns.length).toBe(2);

    // Replace the TOP window with the bottom-saved content this time.
    openChooserBtns[0]!.click();
    await flushAll();

    expect(root.querySelector('.presets-panel')).toBeNull();
    const topPanel = root.querySelector<HTMLElement>('.split-slot-top .panel')!;
    expect(topPanel.querySelector('img.preview-media')).not.toBeNull();
  });
});
