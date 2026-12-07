import type { Preset, WindowLayout } from '@/core/types';
import { t } from '@/i18n';
import { icons } from './icons';

/** Which of the (at most two) windows an action targets — meaningless when `windowLayout === 1`, where there's only ever one. */
export type PresetWindow = 'top' | 'bottom';

export interface PresetsPanelOptions {
  onClose: () => void;
  /** Captures the named window's current content as a new preset. Returns the full updated list, same contract as `core/presets.ts`. */
  onSave: (window: PresetWindow, name: string) => Promise<Preset[]>;
  /** Fully replaces the named window's content with this preset, then closes the panel so the result is immediately visible. */
  onOpen: (preset: Preset, window: PresetWindow) => Promise<void>;
  onRename: (id: string, name: string) => Promise<Preset[]>;
  onDelete: (id: string) => Promise<Preset[]>;
}

/**
 * The Presets overlay: same full-screen-panel-with-back-button shell as
 * `SettingsPanel`, reached from its own icon next to the gear rather than a
 * tab inside Settings (per how this was scoped). Two things only make sense
 * when a split layout is active — which window a new preset is saved from,
 * and which window opening one replaces — so both flows grow an inline
 * Top/Bottom chooser step only in that case; with a single window there's
 * nothing to choose and both flows skip straight past it.
 */
export class PresetsPanel {
  private root: HTMLElement;
  private body: HTMLElement;
  private presets: Preset[];
  private layout: WindowLayout;

  /** Which window a new preset will be saved from — `null` means "not chosen yet" (only possible mid-flow while `layout === 2`). */
  private saveFormOpen = false;
  private saveFormWindow: PresetWindow | null = null;
  /** Non-null while a row's name is being edited in place. */
  private renamingId: string | null = null;
  /** Non-null while a row is showing its own inline Top/Bottom chooser for "open into which window". */
  private openChooserId: string | null = null;

  constructor(presets: Preset[], layout: WindowLayout, private options: PresetsPanelOptions) {
    this.presets = presets;
    this.layout = layout;
    this.root = document.createElement('div');
    this.root.className = 'presets-panel';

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
    title.textContent = t('presets.title');
    header.appendChild(backBtn);
    header.appendChild(title);

    this.body = document.createElement('div');
    this.body.className = 'settings-body presets-body';

    this.root.appendChild(header);
    this.root.appendChild(this.body);
    this.render();
  }

  get element(): HTMLElement {
    return this.root;
  }

  /** Called after any change (layout flip, or a save/rename/delete resolving) so the list reflects the latest data. */
  update(presets: Preset[], layout: WindowLayout): void {
    this.presets = presets;
    this.layout = layout;
    this.render();
  }

  private render(): void {
    this.body.innerHTML = '';
    this.body.appendChild(this.renderSaveSection());

    if (this.presets.length === 0 && !this.saveFormOpen) {
      const empty = document.createElement('div');
      empty.className = 'presets-empty';
      empty.textContent = t('presets.empty');
      this.body.appendChild(empty);
      return;
    }

    const list = document.createElement('div');
    list.className = 'presets-list';
    for (const preset of this.presets) {
      list.appendChild(this.renderRow(preset));
    }
    this.body.appendChild(list);
  }

  // --- Save flow -------------------------------------------------------

  private renderSaveSection(): HTMLElement {
    const section = document.createElement('div');
    section.className = 'presets-save-section';

    if (!this.saveFormOpen) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'presets-add-btn';
      btn.innerHTML = `${icons.plus}<span></span>`;
      btn.querySelector('span')!.textContent = t('presets.saveNew');
      btn.addEventListener('click', () => {
        this.saveFormOpen = true;
        this.saveFormWindow = this.layout === 2 ? null : 'top';
        this.render();
      });
      section.appendChild(btn);
      return section;
    }

    if (this.layout === 2 && this.saveFormWindow === null) {
      section.appendChild(this.renderWindowChooser((win) => {
        this.saveFormWindow = win;
        this.render();
      }, () => this.closeSaveForm()));
      return section;
    }

    section.appendChild(this.renderNameForm(async (name) => {
      const window = this.saveFormWindow ?? 'top';
      const presets = await this.options.onSave(window, name);
      this.closeSaveForm();
      this.update(presets, this.layout);
    }, () => this.closeSaveForm()));
    return section;
  }

  private closeSaveForm(): void {
    this.saveFormOpen = false;
    this.saveFormWindow = null;
    this.render();
  }

  // --- Per-preset rows ---------------------------------------------------

  private renderRow(preset: Preset): HTMLElement {
    const row = document.createElement('div');
    row.className = 'preset-row';

    const main = document.createElement('div');
    main.className = 'preset-row-main';

    if (this.renamingId === preset.id) {
      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'preset-name-input';
      input.value = preset.name;
      const commit = async () => {
        const name = input.value.trim();
        this.renamingId = null;
        if (name && name !== preset.name) {
          const presets = await this.options.onRename(preset.id, name);
          this.update(presets, this.layout);
        } else {
          this.render();
        }
      };
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') void commit();
        if (e.key === 'Escape') {
          this.renamingId = null;
          this.render();
        }
      });
      input.addEventListener('blur', () => void commit());
      main.appendChild(input);
      row.appendChild(main);
      row.appendChild(this.renderMeta(preset));
      queueMicrotask(() => {
        input.focus();
        input.select();
      });
      return row;
    }

    const name = document.createElement('div');
    name.className = 'preset-name';
    name.textContent = preset.name;
    main.appendChild(name);

    const actions = document.createElement('div');
    actions.className = 'preset-row-actions';

    const renameBtn = document.createElement('button');
    renameBtn.type = 'button';
    renameBtn.className = 'preset-action-btn';
    renameBtn.innerHTML = icons.edit;
    renameBtn.title = t('presets.rename');
    renameBtn.setAttribute('aria-label', t('presets.rename'));
    renameBtn.addEventListener('click', () => {
      this.renamingId = preset.id;
      this.render();
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'preset-action-btn';
    deleteBtn.innerHTML = icons.trash;
    deleteBtn.title = t('presets.delete');
    deleteBtn.setAttribute('aria-label', t('presets.delete'));
    deleteBtn.addEventListener('click', () => {
      void (async () => {
        const presets = await this.options.onDelete(preset.id);
        this.update(presets, this.layout);
      })();
    });

    const openBtn = document.createElement('button');
    openBtn.type = 'button';
    openBtn.className = 'preset-action-btn preset-open-btn';
    openBtn.innerHTML = icons.submit;
    openBtn.title = t('presets.openPreset');
    openBtn.setAttribute('aria-label', t('presets.openPreset'));
    openBtn.addEventListener('click', () => {
      if (this.layout === 2) {
        this.openChooserId = preset.id;
        this.render();
      } else {
        void this.options.onOpen(preset, 'top');
      }
    });

    actions.appendChild(renameBtn);
    actions.appendChild(deleteBtn);
    actions.appendChild(openBtn);
    main.appendChild(actions);

    row.appendChild(main);
    row.appendChild(this.renderMeta(preset));

    if (this.openChooserId === preset.id) {
      row.appendChild(
        this.renderWindowChooser(
          (win) => {
            this.openChooserId = null;
            void this.options.onOpen(preset, win);
          },
          () => {
            this.openChooserId = null;
            this.render();
          },
        ),
      );
    }

    return row;
  }

  private renderMeta(preset: Preset): HTMLElement {
    const meta = document.createElement('div');
    meta.className = 'preset-meta';
    const date = new Date(preset.createdAt).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
    meta.textContent = t('presets.createdOn', { date });
    return meta;
  }

  // --- Shared bits ---------------------------------------------------------

  private renderWindowChooser(onPick: (win: PresetWindow) => void, onCancel: () => void): HTMLElement {
    const wrap = document.createElement('div');
    wrap.className = 'presets-window-chooser';

    const label = document.createElement('div');
    label.className = 'presets-window-chooser-label';
    label.textContent = t('presets.chooseWindow');
    wrap.appendChild(label);

    const row = document.createElement('div');
    row.className = 'presets-window-chooser-row';

    const topBtn = document.createElement('button');
    topBtn.type = 'button';
    topBtn.className = 'presets-window-btn';
    topBtn.textContent = t('slot.top');
    topBtn.addEventListener('click', () => onPick('top'));

    const bottomBtn = document.createElement('button');
    bottomBtn.type = 'button';
    bottomBtn.className = 'presets-window-btn';
    bottomBtn.textContent = t('slot.bottom');
    bottomBtn.addEventListener('click', () => onPick('bottom'));

    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'preset-action-btn';
    cancelBtn.innerHTML = icons.close;
    cancelBtn.title = t('presets.cancel');
    cancelBtn.setAttribute('aria-label', t('presets.cancel'));
    cancelBtn.addEventListener('click', onCancel);

    row.appendChild(topBtn);
    row.appendChild(bottomBtn);
    row.appendChild(cancelBtn);
    wrap.appendChild(row);
    return wrap;
  }

  private renderNameForm(onSave: (name: string) => Promise<void>, onCancel: () => void): HTMLElement {
    const form = document.createElement('form');
    form.className = 'presets-name-form';

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'presets-name-input';
    input.placeholder = t('presets.namePlaceholder');
    input.autocomplete = 'off';

    const saveBtn = document.createElement('button');
    saveBtn.type = 'submit';
    saveBtn.className = 'presets-form-save-btn';
    saveBtn.textContent = t('presets.save');

    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'presets-form-cancel-btn';
    cancelBtn.textContent = t('presets.cancel');
    cancelBtn.addEventListener('click', onCancel);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = input.value.trim();
      if (!name) return;
      void onSave(name);
    });

    form.appendChild(input);
    form.appendChild(saveBtn);
    form.appendChild(cancelBtn);
    queueMicrotask(() => input.focus());
    return form;
  }
}
