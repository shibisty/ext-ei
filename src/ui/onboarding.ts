import type { Settings, TextSize } from '@/core/types';
import { patchSettings } from '@/settings/settings';
import { t, type TranslationKey } from '@/i18n';
import { icons } from './icons';

export interface OnboardingTargets {
  /** The paste-link/drop-file form — visible even on a brand-new, empty panel. */
  input: HTMLElement;
  /** The whole click-or-drop area (including the empty-state hint). */
  drop: HTMLElement;
  /** The settings gear in the top-right corner. */
  settings: HTMLElement;
}

export interface OnboardingOptions {
  settings: Settings;
  targets: OnboardingTargets;
  /** Called every time a setting is changed during onboarding, so the rest of the live UI (other panels, the settings tab if somehow open) stays in sync — same contract as `SettingsPanelOptions.onChange`. */
  onSettingsChange: (settings: Settings) => void;
  /** Called once the overlay is fully dismissed, however it was dismissed (finished, skipped, or `destroy()`d from outside). */
  onComplete: () => void;
}

interface TourStep {
  target: HTMLElement;
  titleKey: TranslationKey;
  bodyKey: TranslationKey;
}

/**
 * First-run experience, shown once on a brand-new install (see the
 * `onboardingDone` doc comment in `core/types.ts`) and replayable any time
 * from the settings tab's "Replay welcome tour" button. Two phases:
 *
 * 1. **Accessibility setup** — the same reduce-motion/high-contrast/text-size/
 *    always-visible-nav/disable-autoplay controls as the settings tab,
 *    presented up front so a user who needs them never has to sit through
 *    default motion/contrast/timing first. Every change here patches and
 *    applies immediately, exactly like the settings tab — "Continue" doesn't
 *    "save" anything, it just moves on.
 * 2. **Window tour** — a short, skippable spotlight walkthrough of the
 *    paste/drop area, multi-item slideshow, and settings gear, anchored to
 *    the *real*, already-mounted elements of the first panel rather than a
 *    static screenshot.
 */
export class Onboarding {
  private root: HTMLElement;
  private welcomeEl!: HTMLElement;
  private tourEl!: HTMLElement;
  private spotlightEl!: HTMLElement;
  private tooltipEl!: HTMLElement;
  private tooltipTitleEl!: HTMLElement;
  private tooltipBodyEl!: HTMLElement;
  private tooltipProgressEl!: HTMLElement;
  private tooltipBackBtn!: HTMLButtonElement;
  private tooltipNextBtn!: HTMLButtonElement;
  private tooltipSkipBtn!: HTMLButtonElement;
  private announceEl!: HTMLElement;

  private settings: Settings;
  private steps: TourStep[];
  private stepIndex = 0;
  private resizeHandler = () => this.positionStep();

  constructor(private options: OnboardingOptions) {
    this.settings = options.settings;
    this.steps = [
      { target: options.targets.input, titleKey: 'onboarding.tour.input.title', bodyKey: 'onboarding.tour.input.body' },
      { target: options.targets.drop, titleKey: 'onboarding.tour.drop.title', bodyKey: 'onboarding.tour.drop.body' },
      {
        target: options.targets.settings,
        titleKey: 'onboarding.tour.settings.title',
        bodyKey: 'onboarding.tour.settings.body',
      },
    ];

    this.root = document.createElement('div');
    this.root.className = 'onboarding-overlay';
    this.build();
    this.showWelcome();

    window.addEventListener('resize', this.resizeHandler);
    this.root.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.finish();
    });
  }

  get element(): HTMLElement {
    return this.root;
  }

  destroy(): void {
    window.removeEventListener('resize', this.resizeHandler);
    this.root.remove();
  }

  private build(): void {
    this.announceEl = document.createElement('div');
    this.announceEl.className = 'sr-only';
    this.announceEl.setAttribute('aria-live', 'polite');
    this.root.appendChild(this.announceEl);

    this.buildWelcome();
    this.buildTour();
    this.root.appendChild(this.welcomeEl);
    this.root.appendChild(this.tourEl);
  }

  // --- Phase 1: accessibility setup ---------------------------------------

  private buildWelcome(): void {
    const el = document.createElement('div');
    el.className = 'onboarding-welcome settings-panel';

    const header = document.createElement('div');
    header.className = 'settings-header onboarding-welcome-header';
    const title = document.createElement('div');
    title.className = 'settings-title';
    title.textContent = t('onboarding.welcomeTitle');
    header.appendChild(title);

    const subtitle = document.createElement('div');
    subtitle.className = 'onboarding-welcome-subtitle';
    subtitle.textContent = t('onboarding.welcomeSubtitle');

    const body = document.createElement('div');
    body.className = 'settings-body';
    body.appendChild(subtitle);

    const reduceMotion = this.buildToggleRow(
      'settings.reduceMotion',
      () => this.settings.reduceMotion,
      (value) => this.patch({ reduceMotion: value }),
    );
    const highContrast = this.buildToggleRow(
      'settings.highContrast',
      () => this.settings.highContrast,
      (value) => this.patch({ highContrast: value }),
    );
    const textSize = this.buildTextSizeRow();
    const keepNavVisible = this.buildToggleRow(
      'settings.keepNavVisible',
      () => this.settings.keepNavVisible,
      (value) => this.patch({ keepNavVisible: value }),
    );
    const disableAutoplay = this.buildToggleRow(
      'settings.disableAutoplay',
      () => this.settings.disableAutoplay,
      (value) => this.patch({ disableAutoplay: value }),
    );

    body.appendChild(reduceMotion);
    body.appendChild(highContrast);
    body.appendChild(textSize);
    body.appendChild(keepNavVisible);
    body.appendChild(disableAutoplay);

    const footer = document.createElement('div');
    footer.className = 'onboarding-welcome-footer';
    const continueBtn = document.createElement('button');
    continueBtn.type = 'button';
    continueBtn.className = 'onboarding-btn onboarding-btn-primary';
    continueBtn.textContent = t('onboarding.continue');
    continueBtn.addEventListener('click', () => this.showTour());
    footer.appendChild(continueBtn);
    body.appendChild(footer);

    el.appendChild(header);
    el.appendChild(body);
    this.welcomeEl = el;
  }

  private buildRow(labelKey: TranslationKey): { row: HTMLElement; select: HTMLSelectElement } {
    const row = document.createElement('div');
    row.className = 'settings-row';
    const label = document.createElement('div');
    label.className = 'settings-label';
    label.textContent = t(labelKey);
    const select = document.createElement('select');
    select.className = 'settings-select';
    row.appendChild(label);
    row.appendChild(select);
    return { row, select };
  }

  private buildToggleRow(
    labelKey: TranslationKey,
    getValue: () => boolean,
    onChange: (value: boolean) => void,
  ): HTMLElement {
    const { row, select } = this.buildRow(labelKey);
    const onOpt = document.createElement('option');
    onOpt.value = 'on';
    onOpt.textContent = t('common.on');
    const offOpt = document.createElement('option');
    offOpt.value = 'off';
    offOpt.textContent = t('common.off');
    select.appendChild(onOpt);
    select.appendChild(offOpt);
    select.value = getValue() ? 'on' : 'off';
    select.addEventListener('change', () => onChange(select.value === 'on'));
    return row;
  }

  private buildTextSizeRow(): HTMLElement {
    const { row, select } = this.buildRow('settings.textSize');
    const sizes: TextSize[] = ['normal', 'large', 'xlarge'];
    for (const size of sizes) {
      const opt = document.createElement('option');
      opt.value = size;
      opt.textContent = t(`settings.textSize.${size}`);
      select.appendChild(opt);
    }
    select.value = this.settings.textSize;
    select.addEventListener('change', () => this.patch({ textSize: select.value as TextSize }));
    return row;
  }

  /** Every onboarding control patches and applies immediately — no separate "Save" step, same as the settings tab. */
  private patch(partial: Partial<Settings>): void {
    void (async () => {
      const next = await patchSettings(partial);
      this.settings = next;
      this.options.onSettingsChange(next);
    })();
  }

  private showWelcome(): void {
    this.welcomeEl.hidden = false;
    this.tourEl.hidden = true;
  }

  // --- Phase 2: window tour ------------------------------------------------

  private buildTour(): void {
    const el = document.createElement('div');
    el.className = 'onboarding-tour';
    el.hidden = true;

    this.spotlightEl = document.createElement('div');
    this.spotlightEl.className = 'onboarding-spotlight';

    this.tooltipEl = document.createElement('div');
    this.tooltipEl.className = 'onboarding-tooltip';
    this.tooltipEl.tabIndex = -1;

    this.tooltipProgressEl = document.createElement('div');
    this.tooltipProgressEl.className = 'onboarding-tooltip-progress';

    this.tooltipTitleEl = document.createElement('div');
    this.tooltipTitleEl.className = 'onboarding-tooltip-title';

    this.tooltipBodyEl = document.createElement('div');
    this.tooltipBodyEl.className = 'onboarding-tooltip-body';

    const actions = document.createElement('div');
    actions.className = 'onboarding-tooltip-actions';

    this.tooltipSkipBtn = document.createElement('button');
    this.tooltipSkipBtn.type = 'button';
    this.tooltipSkipBtn.className = 'onboarding-btn onboarding-btn-ghost';
    this.tooltipSkipBtn.textContent = t('onboarding.skip');
    this.tooltipSkipBtn.addEventListener('click', () => this.finish());

    this.tooltipBackBtn = document.createElement('button');
    this.tooltipBackBtn.type = 'button';
    this.tooltipBackBtn.className = 'onboarding-btn onboarding-btn-ghost';
    this.tooltipBackBtn.innerHTML = icons.chevronLeft;
    this.tooltipBackBtn.setAttribute('aria-label', t('onboarding.back'));
    this.tooltipBackBtn.addEventListener('click', () => this.goToStep(this.stepIndex - 1));

    this.tooltipNextBtn = document.createElement('button');
    this.tooltipNextBtn.type = 'button';
    this.tooltipNextBtn.className = 'onboarding-btn onboarding-btn-primary';
    this.tooltipNextBtn.addEventListener('click', () => {
      if (this.stepIndex >= this.steps.length - 1) {
        this.finish();
      } else {
        this.goToStep(this.stepIndex + 1);
      }
    });

    actions.appendChild(this.tooltipSkipBtn);
    actions.appendChild(this.tooltipBackBtn);
    actions.appendChild(this.tooltipNextBtn);

    this.tooltipEl.appendChild(this.tooltipProgressEl);
    this.tooltipEl.appendChild(this.tooltipTitleEl);
    this.tooltipEl.appendChild(this.tooltipBodyEl);
    this.tooltipEl.appendChild(actions);

    el.appendChild(this.spotlightEl);
    el.appendChild(this.tooltipEl);
    this.tourEl = el;
  }

  private showTour(): void {
    this.welcomeEl.hidden = true;
    this.tourEl.hidden = false;
    this.goToStep(0);
  }

  private goToStep(index: number): void {
    if (index < 0 || index >= this.steps.length) return;
    this.stepIndex = index;
    this.positionStep();
    this.tooltipEl.focus();
  }

  private positionStep(): void {
    const step = this.steps[this.stepIndex];
    if (!step) return;

    const rect = step.target.getBoundingClientRect();
    const pad = 6;
    this.spotlightEl.style.left = `${rect.left - pad}px`;
    this.spotlightEl.style.top = `${rect.top - pad}px`;
    this.spotlightEl.style.width = `${rect.width + pad * 2}px`;
    this.spotlightEl.style.height = `${rect.height + pad * 2}px`;

    const isLast = this.stepIndex === this.steps.length - 1;
    this.tooltipBackBtn.hidden = this.stepIndex === 0;
    this.tooltipSkipBtn.hidden = isLast;
    this.tooltipNextBtn.textContent = isLast ? t('onboarding.done') : t('onboarding.next');
    this.tooltipProgressEl.textContent = t('onboarding.stepOf', {
      current: this.stepIndex + 1,
      total: this.steps.length,
    });
    this.tooltipTitleEl.textContent = t(step.titleKey);
    this.tooltipBodyEl.textContent = t(step.bodyKey);
    this.announceEl.textContent = `${this.tooltipProgressEl.textContent}. ${t(step.titleKey)}. ${t(step.bodyKey)}`;

    const viewportW = window.innerWidth || document.documentElement.clientWidth || 360;
    const viewportH = window.innerHeight || document.documentElement.clientHeight || 440;
    const margin = 10;
    const tw = this.tooltipEl.offsetWidth || 240;
    const th = this.tooltipEl.offsetHeight || 120;

    let top = rect.bottom + margin;
    if (top + th > viewportH) top = rect.top - th - margin;
    top = Math.max(margin, Math.min(top, viewportH - th - margin));

    const left = Math.max(margin, Math.min(rect.left, viewportW - tw - margin));

    this.tooltipEl.style.top = `${top}px`;
    this.tooltipEl.style.left = `${left}px`;
  }

  private finish(): void {
    this.patch({ onboardingDone: true });
    this.destroy();
    this.options.onComplete();
  }
}
