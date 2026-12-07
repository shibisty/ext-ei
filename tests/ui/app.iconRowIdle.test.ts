import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
// Importing `App` self-registers the default content modules (see
// `src/ui/app.ts`), so this file doesn't call `registerDefaultModules()`
// itself — doing so would throw "already registered".
import { App } from '@/ui/app';
import { MemoryStorageAdapter, setStorage } from '@/platform/storage';
import { saveSettings } from '@/settings/settings';
import { DEFAULT_SETTINGS, type Settings } from '@/core/types';

async function flushMicrotasks(times = 5): Promise<void> {
  for (let i = 0; i < times; i++) await Promise.resolve();
}

async function mountApp(overrides: Partial<Settings> = {}): Promise<HTMLElement> {
  setStorage(new MemoryStorageAdapter());
  // `onboardingDone: true` skips the first-run tour, which would otherwise
  // force the icon row visible on its own (see `App.iconRowForcedVisible`)
  // and confound these tests — covered separately below.
  await saveSettings({ ...DEFAULT_SETTINGS, onboardingDone: true, ...overrides });
  const root = document.createElement('div');
  const app = new App(root);
  await app.init();
  return root;
}

/**
 * The settings/presets/split-toggle/reconnect-all icon row (and the top
 * padding reserved for it — see `.content` in `styles/base.css`) hides
 * itself after a moment of no mouse/keyboard activity, same idea as the
 * carousel's own nav auto-hide (`tests/ui/panel.idleNav.test.ts`), just
 * scoped to the whole window. Uses fake timers throughout so the idle
 * delay can be asserted precisely rather than racing a real one.
 */
describe('App — icon row auto-hides when idle', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('starts idle-hidden, reveals on mouse movement, and re-hides after the idle delay', async () => {
    const root = await mountApp();
    expect(root.classList.contains('icons-idle')).toBe(true);

    root.dispatchEvent(new MouseEvent('mousemove', { bubbles: true }));
    expect(root.classList.contains('icons-idle')).toBe(false);

    vi.advanceTimersByTime(1499);
    expect(root.classList.contains('icons-idle')).toBe(false);
    vi.advanceTimersByTime(1);
    expect(root.classList.contains('icons-idle')).toBe(true);
  });

  it('a click (not just movement) also reveals it', async () => {
    const root = await mountApp();
    root.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    expect(root.classList.contains('icons-idle')).toBe(false);
  });

  it('never gets idle-hidden while "always show controls" is on', async () => {
    const root = await mountApp({ keepNavVisible: true });
    expect(root.classList.contains('icons-idle')).toBe(false);
    vi.advanceTimersByTime(10_000);
    expect(root.classList.contains('icons-idle')).toBe(false);
  });

  it('keyboard focus on an icon button holds it visible past the idle delay, then the normal countdown resumes on blur', async () => {
    const root = await mountApp();
    const settingsBtn = root.querySelector<HTMLButtonElement>('.settings-toggle-btn')!;

    settingsBtn.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    expect(root.classList.contains('icons-idle')).toBe(false);

    vi.advanceTimersByTime(10_000);
    expect(root.classList.contains('icons-idle')).toBe(false); // held open by focus, not racing a timer

    settingsBtn.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
    expect(root.classList.contains('icons-idle')).toBe(false); // still visible right as focus leaves...
    vi.advanceTimersByTime(1499);
    expect(root.classList.contains('icons-idle')).toBe(false);
    vi.advanceTimersByTime(1);
    expect(root.classList.contains('icons-idle')).toBe(true); // ...but the normal countdown now applies
  });

  it('turning "always show controls" on mid-session immediately reveals an idle-hidden row and keeps it that way', async () => {
    const root = await mountApp();
    vi.advanceTimersByTime(1500);
    expect(root.classList.contains('icons-idle')).toBe(true);

    root.querySelector<HTMLButtonElement>('.settings-toggle-btn')!.click();
    const select = root.querySelector<HTMLSelectElement>('.keep-nav-visible-select')!;
    select.value = 'on';
    select.dispatchEvent(new Event('change'));
    await flushMicrotasks();

    root.querySelector<HTMLButtonElement>('.settings-back-btn')!.click();
    expect(root.classList.contains('icons-idle')).toBe(false);
    vi.advanceTimersByTime(10_000);
    expect(root.classList.contains('icons-idle')).toBe(false);
  });

  it('stays visible for the duration of the first-run tour, then resumes auto-hiding once it ends', async () => {
    setStorage(new MemoryStorageAdapter());
    // No seeded settings at all: a brand-new install, so the tour starts
    // automatically (see `App.maybeStartOnboarding`).
    const root = document.createElement('div');
    const app = new App(root);
    await app.init();

    expect(root.classList.contains('icons-idle')).toBe(false);
    vi.advanceTimersByTime(10_000);
    expect(root.classList.contains('icons-idle')).toBe(false); // the tour is pointing at the gear — can't hide mid-tour

    // Welcome screen's "Continue" into the tooltip steps, then "Skip tour".
    root.querySelector<HTMLButtonElement>('.onboarding-welcome-footer .onboarding-btn-primary')!.click();
    root.querySelector<HTMLButtonElement>('.onboarding-tooltip-actions .onboarding-btn-ghost')!.click();
    await flushMicrotasks();

    // Tour is over; the normal idle countdown now applies again.
    vi.advanceTimersByTime(1500);
    expect(root.classList.contains('icons-idle')).toBe(true);
  });
});
