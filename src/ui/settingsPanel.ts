import type { Settings, Language, Theme, TextSize } from '@/core/types';
import { AUTOPLAY_SECONDS_MIN, AUTOPLAY_SECONDS_MAX } from '@/core/types';
import { patchSettings } from '@/settings/settings';
import { t, LANGUAGES } from '@/i18n';
import { icons } from './icons';

export interface SettingsPanelOptions {
  onClose: () => void;
  /** Called after a setting is changed and persisted, with the new settings. */
  onChange: (settings: Settings) => void;
  /** "Replay welcome tour" button — re-runs the first-run accessibility setup + window tour on demand. */
  onRestartTour: () => void;
}

interface SettingsElements {
  title: HTMLElement;
  themeLabel: HTMLElement;
  themeSelect: HTMLSelectElement;
  languageLabel: HTMLElement;
  languageSelect: HTMLSelectElement;
  autoplaySpeedLabel: HTMLElement;
  autoplaySpeedSelect: HTMLSelectElement;
  accessibilitySectionLabel: HTMLElement;
  reduceMotionLabel: HTMLElement;
  reduceMotionSelect: HTMLSelectElement;
  highContrastLabel: HTMLElement;
  highContrastSelect: HTMLSelectElement;
  textSizeLabel: HTMLElement;
  textSizeSelect: HTMLSelectElement;
  keepNavVisibleLabel: HTMLElement;
  keepNavVisibleSelect: HTMLSelectElement;
  disableAutoplayLabel: HTMLElement;
  disableAutoplaySelect: HTMLSelectElement;
  restartTourBtn: HTMLButtonElement;
}

/**
 * The settings tab: theme (light/dark), language, and the slideshow's
 * auto-advance speed, plus an Accessibility section. Every control is a
 * full-width `<select>` — consistent with each other, and with how the
 * language picker already worked before the others were segmented-button
 * groups. Each control patches and persists immediately — there's no
 * separate "Save" step. How many windows to show lives as a quick-access
 * toggle next to the settings gear instead (`ui/app.ts`'s `splitToggleBtn`),
 * not here.
 */
export class SettingsPanel {
  private root: HTMLElement;
  private els: SettingsElements;

  constructor(private settings: Settings, private options: SettingsPanelOptions) {
    this.root = document.createElement('div');
    this.root.className = 'settings-panel';
    this.els = this.build();
    this.syncControls();
  }

  get element(): HTMLElement {
    return this.root;
  }

  update(settings: Settings): void {
    this.settings = settings;
    this.syncControls();
  }

  private build(): SettingsElements {
    const header = document.createElement('div');
    header.className = 'settings-header';
    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'settings-back-btn';
    backBtn.innerHTML = icons.back;
    backBtn.setAttribute('aria-label', t('settings.close'));
    backBtn.addEventListener('click', () => this.options.onClose());
    const title = document.createElement('div');
    title.className = 'settings-title';
    title.textContent = t('settings.title');
    header.appendChild(backBtn);
    header.appendChild(title);

    const body = document.createElement('div');
    body.className = 'settings-body';

    const theme = this.buildThemeRow();
    const language = this.buildLanguageRow();
    const autoplaySpeed = this.buildAutoplaySpeedRow();

    const accessibilitySectionLabel = document.createElement('div');
    accessibilitySectionLabel.className = 'settings-section-title';
    accessibilitySectionLabel.textContent = t('settings.accessibilitySection');

    const reduceMotion = this.buildToggleRow(
      'settings.reduceMotion',
      'reduce-motion-select',
      () => this.settings.reduceMotion,
      (value) => patchSettings({ reduceMotion: value }),
    );
    const highContrast = this.buildToggleRow(
      'settings.highContrast',
      'high-contrast-select',
      () => this.settings.highContrast,
      (value) => patchSettings({ highContrast: value }),
    );
    const textSize = this.buildTextSizeRow();
    const keepNavVisible = this.buildToggleRow(
      'settings.keepNavVisible',
      'keep-nav-visible-select',
      () => this.settings.keepNavVisible,
      (value) => patchSettings({ keepNavVisible: value }),
    );
    const disableAutoplay = this.buildToggleRow(
      'settings.disableAutoplay',
      'disable-autoplay-select',
      () => this.settings.disableAutoplay,
      (value) => patchSettings({ disableAutoplay: value }),
    );

    const restartTourBtn = document.createElement('button');
    restartTourBtn.type = 'button';
    restartTourBtn.className = 'settings-restart-tour-btn';
    restartTourBtn.innerHTML = `${icons.refresh}<span></span>`;
    restartTourBtn.querySelector('span')!.textContent = t('settings.restartTour');
    restartTourBtn.addEventListener('click', () => this.options.onRestartTour());

    body.appendChild(theme.row);
    body.appendChild(language.row);
    body.appendChild(autoplaySpeed.row);
    body.appendChild(accessibilitySectionLabel);
    body.appendChild(reduceMotion.row);
    body.appendChild(highContrast.row);
    body.appendChild(textSize.row);
    body.appendChild(keepNavVisible.row);
    body.appendChild(disableAutoplay.row);
    body.appendChild(restartTourBtn);

    this.root.appendChild(header);
    this.root.appendChild(body);

    return {
      title,
      themeLabel: theme.label,
      themeSelect: theme.select,
      languageLabel: language.label,
      languageSelect: language.select,
      autoplaySpeedLabel: autoplaySpeed.label,
      autoplaySpeedSelect: autoplaySpeed.select,
      accessibilitySectionLabel,
      reduceMotionLabel: reduceMotion.label,
      reduceMotionSelect: reduceMotion.select,
      highContrastLabel: highContrast.label,
      highContrastSelect: highContrast.select,
      textSizeLabel: textSize.label,
      textSizeSelect: textSize.select,
      keepNavVisibleLabel: keepNavVisible.label,
      keepNavVisibleSelect: keepNavVisible.select,
      disableAutoplayLabel: disableAutoplay.label,
      disableAutoplaySelect: disableAutoplay.select,
      restartTourBtn,
    };
  }

  private buildRow(
    labelKey: Parameters<typeof t>[0],
    selectClass: string,
  ): { row: HTMLElement; label: HTMLElement; select: HTMLSelectElement } {
    const row = document.createElement('div');
    row.className = 'settings-row';
    const label = document.createElement('div');
    label.className = 'settings-label';
    label.textContent = t(labelKey);

    const select = document.createElement('select');
    select.className = `settings-select ${selectClass}`;

    row.appendChild(label);
    row.appendChild(select);
    return { row, label, select };
  }

  private buildThemeRow(): { row: HTMLElement; label: HTMLElement; select: HTMLSelectElement } {
    const built = this.buildRow('settings.theme', 'theme-select');
    const { select } = built;

    const lightOpt = document.createElement('option');
    lightOpt.value = 'light';
    lightOpt.textContent = t('settings.theme.light');
    const darkOpt = document.createElement('option');
    darkOpt.value = 'dark';
    darkOpt.textContent = t('settings.theme.dark');
    select.appendChild(lightOpt);
    select.appendChild(darkOpt);

    select.addEventListener('change', () => {
      void (async () => {
        const next = await patchSettings({ theme: select.value as Theme });
        this.update(next);
        this.options.onChange(next);
      })();
    });

    return built;
  }

  private buildLanguageRow(): { row: HTMLElement; label: HTMLElement; select: HTMLSelectElement } {
    const built = this.buildRow('settings.language', 'language-select');
    const { select } = built;

    for (const lang of LANGUAGES) {
      const opt = document.createElement('option');
      opt.value = lang.code;
      opt.textContent = lang.name;
      select.appendChild(opt);
    }

    select.addEventListener('change', () => {
      void (async () => {
        const next = await patchSettings({ language: select.value as Language });
        this.update(next);
        this.options.onChange(next);
      })();
    });

    return built;
  }

  private buildAutoplaySpeedRow(): { row: HTMLElement; label: HTMLElement; select: HTMLSelectElement } {
    const built = this.buildRow('settings.autoplaySpeed', 'autoplay-speed-select');
    const { select } = built;

    for (let seconds = AUTOPLAY_SECONDS_MIN; seconds <= AUTOPLAY_SECONDS_MAX; seconds++) {
      const opt = document.createElement('option');
      opt.value = String(seconds);
      opt.textContent = t('settings.autoplaySpeed.seconds', { n: seconds });
      select.appendChild(opt);
    }

    select.addEventListener('change', () => {
      void (async () => {
        const autoplaySeconds = Number(select.value);
        const next = await patchSettings({ autoplaySeconds });
        this.update(next);
        this.options.onChange(next);
      })();
    });

    return built;
  }

  /**
   * Shared by every boolean accessibility setting (reduce motion, high
   * contrast, always-visible nav, disable autoplay) — a two-option
   * On/Off `<select>`, consistent with every other control here rather than
   * a checkbox.
   */
  private buildToggleRow(
    labelKey: Parameters<typeof t>[0],
    selectClass: string,
    getValue: () => boolean,
    onChange: (value: boolean) => Promise<Settings>,
  ): { row: HTMLElement; label: HTMLElement; select: HTMLSelectElement } {
    const built = this.buildRow(labelKey, selectClass);
    const { select } = built;

    const onOpt = document.createElement('option');
    onOpt.value = 'on';
    onOpt.textContent = t('common.on');
    const offOpt = document.createElement('option');
    offOpt.value = 'off';
    offOpt.textContent = t('common.off');
    select.appendChild(onOpt);
    select.appendChild(offOpt);
    select.value = getValue() ? 'on' : 'off';

    select.addEventListener('change', () => {
      void (async () => {
        const next = await onChange(select.value === 'on');
        this.update(next);
        this.options.onChange(next);
      })();
    });

    return built;
  }

  private buildTextSizeRow(): { row: HTMLElement; label: HTMLElement; select: HTMLSelectElement } {
    const built = this.buildRow('settings.textSize', 'text-size-select');
    const { select } = built;

    const sizes: TextSize[] = ['normal', 'large', 'xlarge'];
    for (const size of sizes) {
      const opt = document.createElement('option');
      opt.value = size;
      opt.textContent = t(`settings.textSize.${size}`);
      select.appendChild(opt);
    }

    select.addEventListener('change', () => {
      void (async () => {
        const next = await patchSettings({ textSize: select.value as TextSize });
        this.update(next);
        this.options.onChange(next);
      })();
    });

    return built;
  }

  private syncControls(): void {
    this.els.title.textContent = t('settings.title');
    this.els.themeLabel.textContent = t('settings.theme');
    this.els.languageLabel.textContent = t('settings.language');
    this.els.autoplaySpeedLabel.textContent = t('settings.autoplaySpeed');
    this.els.accessibilitySectionLabel.textContent = t('settings.accessibilitySection');
    this.els.reduceMotionLabel.textContent = t('settings.reduceMotion');
    this.els.highContrastLabel.textContent = t('settings.highContrast');
    this.els.textSizeLabel.textContent = t('settings.textSize');
    this.els.keepNavVisibleLabel.textContent = t('settings.keepNavVisible');
    this.els.disableAutoplayLabel.textContent = t('settings.disableAutoplay');
    this.els.restartTourBtn.querySelector('span')!.textContent = t('settings.restartTour');

    this.els.themeSelect.value = this.settings.theme;
    this.els.languageSelect.value = this.settings.language;
    this.els.autoplaySpeedSelect.value = String(this.settings.autoplaySeconds);
    this.els.autoplaySpeedSelect.disabled = this.settings.disableAutoplay;
    this.els.autoplaySpeedSelect.title = this.settings.disableAutoplay ? t('settings.disableAutoplay') : '';
    this.els.reduceMotionSelect.value = this.settings.reduceMotion ? 'on' : 'off';
    this.els.highContrastSelect.value = this.settings.highContrast ? 'on' : 'off';
    this.els.textSizeSelect.value = this.settings.textSize;
    this.els.keepNavVisibleSelect.value = this.settings.keepNavVisible ? 'on' : 'off';
    this.els.disableAutoplaySelect.value = this.settings.disableAutoplay ? 'on' : 'off';
  }
}
