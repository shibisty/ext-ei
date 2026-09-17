import type { Settings, Language, Theme, WindowLayout } from '@/core/types';
import { AUTOPLAY_SECONDS_MIN, AUTOPLAY_SECONDS_MAX } from '@/core/types';
import { patchSettings } from '@/settings/settings';
import { t, LANGUAGES } from '@/i18n';
import { icons } from './icons';

export interface SettingsPanelOptions {
  onClose: () => void;
  /** Called after a setting is changed and persisted, with the new settings. */
  onChange: (settings: Settings) => void;
}

interface SettingsElements {
  title: HTMLElement;
  themeLabel: HTMLElement;
  themeSelect: HTMLSelectElement;
  languageLabel: HTMLElement;
  languageSelect: HTMLSelectElement;
  layoutLabel: HTMLElement;
  layoutSelect: HTMLSelectElement;
  autoplaySpeedLabel: HTMLElement;
  autoplaySpeedSelect: HTMLSelectElement;
}

/**
 * The settings tab: theme (light/dark), language, how many insertion
 * windows to show (1 or 2), and the slideshow's auto-advance speed. Every
 * control is a full-width `<select>` — consistent with each other, and
 * with how the language picker already worked before the others were
 * segmented-button groups. Each control patches and persists immediately —
 * there's no separate "Save" step.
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
    const layout = this.buildLayoutRow();
    const autoplaySpeed = this.buildAutoplaySpeedRow();

    body.appendChild(theme.row);
    body.appendChild(language.row);
    body.appendChild(layout.row);
    body.appendChild(autoplaySpeed.row);

    this.root.appendChild(header);
    this.root.appendChild(body);

    return {
      title,
      themeLabel: theme.label,
      themeSelect: theme.select,
      languageLabel: language.label,
      languageSelect: language.select,
      layoutLabel: layout.label,
      layoutSelect: layout.select,
      autoplaySpeedLabel: autoplaySpeed.label,
      autoplaySpeedSelect: autoplaySpeed.select,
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

  private buildLayoutRow(): { row: HTMLElement; label: HTMLElement; select: HTMLSelectElement } {
    const built = this.buildRow('settings.windowLayout', 'layout-select');
    const { select } = built;

    const oneOpt = document.createElement('option');
    oneOpt.value = '1';
    oneOpt.textContent = t('settings.windowLayout.one');
    const twoOpt = document.createElement('option');
    twoOpt.value = '2';
    twoOpt.textContent = t('settings.windowLayout.two');
    select.appendChild(oneOpt);
    select.appendChild(twoOpt);

    select.addEventListener('change', () => {
      void (async () => {
        const windowLayout = Number(select.value) as WindowLayout;
        const next = await patchSettings({ windowLayout });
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

  private syncControls(): void {
    this.els.title.textContent = t('settings.title');
    this.els.themeLabel.textContent = t('settings.theme');
    this.els.languageLabel.textContent = t('settings.language');
    this.els.layoutLabel.textContent = t('settings.windowLayout');
    this.els.autoplaySpeedLabel.textContent = t('settings.autoplaySpeed');

    this.els.themeSelect.value = this.settings.theme;
    this.els.languageSelect.value = this.settings.language;
    this.els.layoutSelect.value = String(this.settings.windowLayout);
    this.els.autoplaySpeedSelect.value = String(this.settings.autoplaySeconds);
  }
}
