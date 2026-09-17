import { describe, it, expect, beforeAll, beforeEach } from 'vitest';
import { Panel } from '@/ui/panel';
import { MemoryStorageAdapter, setStorage } from '@/platform/storage';
import { registerDefaultModules } from '@/core/modules';
import { icons } from '@/ui/icons';

// jsdom re-serializes self-closing SVG tags (`<path .../>` becomes
// `<path ...></path>`) when read back via `.innerHTML`, so comparing a raw
// `icons.*` string against a live element's `innerHTML` never matches even
// when the markup is identical. Route both sides through the same
// normalization instead of asserting on serialization details.
function normalizedHtml(html: string): string {
  const scratch = document.createElement('div');
  scratch.innerHTML = html;
  return scratch.innerHTML;
}

async function insertLink(root: HTMLElement, value: string): Promise<void> {
  const input = root.querySelector<HTMLInputElement>('.embed-input')!;
  const form = root.querySelector<HTMLFormElement>('.embed-form')!;
  input.value = value;
  form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
  // Let the async insert/persist chain settle.
  await Promise.resolve();
  await Promise.resolve();
  await Promise.resolve();
}

describe('Panel — the edit button is the only close control, for either flow', () => {
  beforeAll(() => {
    registerDefaultModules();
  });

  beforeEach(() => {
    setStorage(new MemoryStorageAdapter());
  });

  it('there is no separate floating close button anywhere in the DOM', async () => {
    const root = document.createElement('div');
    const panel = new Panel({ storageKey: 'no-close-btn-slot' });
    await panel.mount(root);

    await insertLink(root, 'https://example.com/one');
    await insertLink(root, 'https://example.com/two');
    root.querySelectorAll<HTMLButtonElement>('.footer-action-btn')[0]!.click();

    expect(root.querySelector('.close-controls-btn')).toBeNull();
  });

  it('turns into an X and cancels the replace form when clicked again', async () => {
    const root = document.createElement('div');
    const panel = new Panel({ storageKey: 'replace-toggle-slot' });
    await panel.mount(root);

    await insertLink(root, 'https://example.com/one');
    await insertLink(root, 'https://example.com/two');

    const editBtn = root.querySelectorAll<HTMLButtonElement>('.footer-action-btn')[0]!;
    expect(editBtn.innerHTML).toBe(normalizedHtml(icons.edit));
    expect(editBtn.classList.contains('active')).toBe(false);
    expect(root.querySelector('.panel')?.classList.contains('controls-open')).toBe(false);

    // Opening replace mode swaps the icon and marks it active/open.
    editBtn.click();
    expect(root.querySelector('.panel')?.classList.contains('controls-open')).toBe(true);
    expect(editBtn.innerHTML).toBe(normalizedHtml(icons.close));
    expect(editBtn.classList.contains('active')).toBe(true);

    // Clicking the same button again cancels — no separate X needed.
    editBtn.click();
    expect(root.querySelector('.panel')?.classList.contains('controls-open')).toBe(false);
    expect(editBtn.innerHTML).toBe(normalizedHtml(icons.edit));
    expect(editBtn.classList.contains('active')).toBe(false);
  });

  it('also closes the "add new" form, not just replace — the edit button is the one universal close control', async () => {
    const root = document.createElement('div');
    const panel = new Panel({ storageKey: 'add-new-close-slot' });
    await panel.mount(root);

    await insertLink(root, 'https://example.com/one');
    await insertLink(root, 'https://example.com/two');

    // Open the "add new" form (not replace).
    root.querySelector<HTMLButtonElement>('.add-new-btn')!.click();
    expect(root.querySelector('.panel')?.classList.contains('controls-open')).toBe(true);

    const editBtn = root.querySelectorAll<HTMLButtonElement>('.footer-action-btn')[0]!;
    // The edit button reflects "a form is open" even though *it* didn't
    // open this one.
    expect(editBtn.innerHTML).toBe(normalizedHtml(icons.close));
    expect(editBtn.classList.contains('active')).toBe(true);

    // Clicking it closes the add-new form too.
    editBtn.click();
    expect(root.querySelector('.panel')?.classList.contains('controls-open')).toBe(false);
    expect(editBtn.innerHTML).toBe(normalizedHtml(icons.edit));

    // Submitting a link afterward appended a new slide rather than
    // replacing — closing via the edit button didn't switch it into
    // replace mode.
    root.querySelector<HTMLButtonElement>('.add-new-btn')!.click();
    await insertLink(root, 'https://example.com/three');
    expect(root.querySelectorAll('.carousel-dot').length).toBe(3);
  });

  it('reverts the edit button to its pencil icon after a successful replace', async () => {
    const root = document.createElement('div');
    const panel = new Panel({ storageKey: 'replace-toggle-slot-2' });
    await panel.mount(root);

    await insertLink(root, 'https://example.com/one');
    await insertLink(root, 'https://example.com/two');

    const editBtn = root.querySelectorAll<HTMLButtonElement>('.footer-action-btn')[0]!;
    editBtn.click();
    expect(editBtn.innerHTML).toBe(normalizedHtml(icons.close));

    await insertLink(root, 'https://example.com/two-replaced');

    expect(editBtn.innerHTML).toBe(normalizedHtml(icons.edit));
    expect(editBtn.classList.contains('active')).toBe(false);
    expect(root.querySelector('.panel')?.classList.contains('controls-open')).toBe(false);
    // Still exactly 2 slides — a replace, not an append.
    expect(root.querySelectorAll('.carousel-dot').length).toBe(2);
  });

  it('opening "add new" while replacing switches the form over instead of closing it', async () => {
    const root = document.createElement('div');
    const panel = new Panel({ storageKey: 'replace-toggle-slot-3' });
    await panel.mount(root);

    await insertLink(root, 'https://example.com/one');
    await insertLink(root, 'https://example.com/two');

    const editBtn = root.querySelectorAll<HTMLButtonElement>('.footer-action-btn')[0]!;
    editBtn.click();
    expect(editBtn.innerHTML).toBe(normalizedHtml(icons.close));

    root.querySelector<HTMLButtonElement>('.add-new-btn')!.click();

    // Still open (add-new took over the already-open form) — the edit
    // button stays in its "open" state, since a form is still open.
    expect(editBtn.innerHTML).toBe(normalizedHtml(icons.close));
    expect(root.querySelector('.panel')?.classList.contains('controls-open')).toBe(true);

    await insertLink(root, 'https://example.com/three');
    // Appended, not replaced — add-new won out.
    expect(root.querySelectorAll('.carousel-dot').length).toBe(3);
  });
});
