import { describe, it, expect, beforeEach } from 'vitest';
import { Onboarding } from '@/ui/onboarding';
import { DEFAULT_SETTINGS } from '@/core/types';
import { MemoryStorageAdapter, setStorage } from '@/platform/storage';

function flushMacrotask(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

function makeTargets() {
  return {
    input: document.createElement('div'),
    drop: document.createElement('div'),
    settings: document.createElement('button'),
  };
}

/**
 * The first-run accessibility setup + window tour (see ui/onboarding.ts).
 * Covers the two phases and the controls that move between/through them —
 * not pixel-accurate spotlight positioning, which jsdom can't meaningfully
 * lay out anyway.
 */
describe('Onboarding', () => {
  beforeEach(() => {
    setStorage(new MemoryStorageAdapter());
  });

  it('shows the accessibility setup phase first, with the tour hidden', () => {
    const onboarding = new Onboarding({
      settings: DEFAULT_SETTINGS,
      targets: makeTargets(),
      onSettingsChange: () => {},
      onComplete: () => {},
    });
    const root = onboarding.element;

    expect(root.querySelector('.onboarding-welcome')?.hasAttribute('hidden')).toBe(false);
    expect(root.querySelector('.onboarding-tour')?.hasAttribute('hidden')).toBe(true);
    expect(root.querySelector('.reduce-motion-select, select')).not.toBeNull();
  });

  it('toggling an accessibility control during setup persists it and calls onSettingsChange', async () => {
    let changed: boolean | undefined;
    const onboarding = new Onboarding({
      settings: DEFAULT_SETTINGS,
      targets: makeTargets(),
      onSettingsChange: (settings) => {
        changed = settings.reduceMotion;
      },
      onComplete: () => {},
    });

    const selects = Array.from(onboarding.element.querySelectorAll<HTMLSelectElement>('select'));
    const reduceMotionSelect = selects.find((s) => Array.from(s.options).some((o) => o.value === 'on'))!;
    reduceMotionSelect.value = 'on';
    reduceMotionSelect.dispatchEvent(new Event('change', { bubbles: true }));
    await flushMacrotask();

    expect(changed).toBe(true);
  });

  it('Continue moves to the tour, which steps through all targets and finishes on the last Next click', async () => {
    let completed = false;
    const onboarding = new Onboarding({
      settings: DEFAULT_SETTINGS,
      targets: makeTargets(),
      onSettingsChange: () => {},
      onComplete: () => {
        completed = true;
      },
    });
    const root = onboarding.element;
    document.body.appendChild(root);

    root.querySelector<HTMLButtonElement>('.onboarding-welcome-footer .onboarding-btn-primary')!.click();
    expect(root.querySelector('.onboarding-welcome')?.hasAttribute('hidden')).toBe(true);
    expect(root.querySelector('.onboarding-tour')?.hasAttribute('hidden')).toBe(false);
    expect(root.querySelector('.onboarding-tooltip-progress')?.textContent).toContain('1');

    const next = () => root.querySelector<HTMLButtonElement>('.onboarding-tooltip-actions .onboarding-btn-primary')!;
    next().click(); // step 2
    expect(root.querySelector('.onboarding-tooltip-progress')?.textContent).toContain('2');
    next().click(); // step 3 (last)
    expect(root.querySelector('.onboarding-tooltip-progress')?.textContent).toContain('3');

    expect(completed).toBe(false);
    next().click(); // "Done" on the last step
    expect(completed).toBe(true);
    // The overlay removes itself once finished.
    expect(root.isConnected).toBe(false);
  });

  it('"Skip tour" finishes immediately from any tour step', () => {
    let completed = false;
    const onboarding = new Onboarding({
      settings: DEFAULT_SETTINGS,
      targets: makeTargets(),
      onSettingsChange: () => {},
      onComplete: () => {
        completed = true;
      },
    });
    const root = onboarding.element;
    root.querySelector<HTMLButtonElement>('.onboarding-welcome-footer .onboarding-btn-primary')!.click();

    root.querySelector<HTMLButtonElement>('.onboarding-tooltip-actions .onboarding-btn-ghost')!.click();
    expect(completed).toBe(true);
  });

  it('persists onboardingDone: true once finished', async () => {
    const onboarding = new Onboarding({
      settings: DEFAULT_SETTINGS,
      targets: makeTargets(),
      onSettingsChange: () => {},
      onComplete: () => {},
    });
    const root = onboarding.element;
    root.querySelector<HTMLButtonElement>('.onboarding-welcome-footer .onboarding-btn-primary')!.click();
    root.querySelector<HTMLButtonElement>('.onboarding-tooltip-actions .onboarding-btn-ghost')!.click();
    await flushMacrotask();

    const { loadSettings } = await import('@/settings/settings');
    expect((await loadSettings()).onboardingDone).toBe(true);
  });
});
