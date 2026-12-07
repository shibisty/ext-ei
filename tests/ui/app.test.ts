import { describe, it, expect, beforeEach } from 'vitest';
import { App } from '@/ui/app';
import type { StorageAdapter } from '@/platform/storage';
import { setStorage } from '@/platform/storage';

/** Flushes pending microtasks *and* one macrotask turn — enough for the
 * settings-patch promise chain and the resulting `Panel.mount()` calls
 * (each of which does its own async storage round trip) to fully settle. */
function flush(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

/**
 * A storage adapter that behaves like `chrome.storage.local` for get/set,
 * but — unlike `MemoryStorageAdapter` — never calls back into `onChanged`
 * listeners at all. This stands in for what was actually observed in
 * Firefox: a settings change written by a page isn't (reliably, or at
 * least not promptly) echoed back to that same page's own
 * `storage.onChanged` listener. If a setting only ever gets applied via
 * that listener, it never applies until the page is torn down and rebuilt
 * (i.e. the sidebar/popup is reopened) — which was the reported bug for
 * the "number of windows" setting specifically.
 */
class SilentStorageAdapter implements StorageAdapter {
  private store = new Map<string, unknown>();

  async get<T>(key: string): Promise<T | undefined> {
    return this.store.get(key) as T | undefined;
  }

  async set(key: string, value: unknown): Promise<void> {
    this.store.set(key, value);
    // Deliberately does not notify onChanged listeners.
  }

  async remove(key: string): Promise<void> {
    this.store.delete(key);
  }

  onChanged(): () => void {
    return () => {};
  }
}

describe('App — settings applied in the same window', () => {
  beforeEach(() => {
    setStorage(new SilentStorageAdapter());
  });

  it('rebuilds into the two-window split layout as soon as the setting is changed from its own settings tab, even if the storage change event never reaches this page', async () => {
    const root = document.createElement('div');
    const app = new App(root);
    await app.init();

    expect(root.querySelectorAll('.panel').length).toBe(1);

    root.querySelector<HTMLButtonElement>('.split-toggle-btn')!.click();

    // `patchSettings` is a promise chain (load -> save) followed by
    // `buildLayout()` mounting two fresh `Panel`s (each its own async
    // storage round trip); let all of that settle without relying on any
    // storage.onChanged round trip.
    await flush();
    await flush();

    expect(root.querySelectorAll('.panel').length).toBe(2);
    expect(root.querySelector('.split-view')).not.toBeNull();
  });

  it('switches back to the single-window layout the same way', async () => {
    const root = document.createElement('div');
    const app = new App(root);
    await app.init();

    const toggle = () => root.querySelector<HTMLButtonElement>('.split-toggle-btn')!;

    toggle().click();
    await flush();
    await flush();
    expect(root.querySelectorAll('.panel').length).toBe(2);

    toggle().click();
    await flush();
    await flush();
    expect(root.querySelectorAll('.panel').length).toBe(1);
    expect(root.querySelector('.split-view')).toBeNull();
  });

  it('reflects the current layout on the split-toggle button (aria-pressed + active class)', async () => {
    const root = document.createElement('div');
    const app = new App(root);
    await app.init();

    const toggle = () => root.querySelector<HTMLButtonElement>('.split-toggle-btn')!;
    expect(toggle().getAttribute('aria-pressed')).toBe('false');
    expect(toggle().classList.contains('active')).toBe(false);

    toggle().click();
    await flush();
    await flush();
    expect(toggle().getAttribute('aria-pressed')).toBe('true');
    expect(toggle().classList.contains('active')).toBe(true);
  });
});
