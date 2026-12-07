import { registerDefaultModules } from '@/core/modules';
import { loadSettings, onSettingsChanged, patchSettings } from '@/settings/settings';
import type { Settings, WindowLayout, Preset, ContentItem } from '@/core/types';
import { loadPresets, savePreset, renamePreset, deletePreset, openPresetItems } from '@/core/presets';
import { duplicateItemRefs, prepareSnapshotForWindow, cleanupItemRefs } from '@/core/persistence';
import { UndoStack } from '@/core/undoHistory';
import { Panel } from './panel';
import { SettingsPanel } from './settingsPanel';
import { PresetsPanel, type PresetWindow } from './presetsPanel';
import { attachSplitDivider, clampRatio, type SplitDividerHandle } from './splitView';
import { Onboarding } from './onboarding';
import { icons } from './icons';
import { t } from '@/i18n';

registerDefaultModules();

// Kept as the literal storage key used by v1 (single-window) so upgrading
// users don't lose their last-inserted item; the second slot is new.
const TOP_STORAGE_KEY = 'embedInserter:last';
const BOTTOM_STORAGE_KEY = 'embedInserter:slot:bottom';

/**
 * Top-level orchestrator for a popup/sidebar page: owns the settings gear,
 * decides whether to show one or two `Panel`s (per `settings.windowLayout`),
 * and wires the draggable split divider. Each `Panel` is otherwise fully
 * independent — this class only knows how many to create and where to put
 * them.
 */
export class App {
  private settingsBtn!: HTMLButtonElement;
  private splitToggleBtn!: HTMLButtonElement;
  private presetsBtn!: HTMLButtonElement;
  private reconnectAllBtn!: HTMLButtonElement;
  private content!: HTMLElement;
  private settings: Settings | null = null;
  private settingsPanel: SettingsPanel | null = null;
  private presetsPanel: PresetsPanel | null = null;
  /** Mirrors whatever `PresetsPanel` currently has, so a layout change (see `applySettings`) can re-render it without a storage round trip. */
  private presetsCache: Preset[] = [];
  private panels: Panel[] = [];
  private splitHandle: SplitDividerHandle | null = null;
  private onboarding: Onboarding | null = null;
  /** Re-arms the icon row's auto-hide after mouse activity — see `setupIconRowAutoHide`. */
  private iconsIdleTimer: ReturnType<typeof setTimeout> | null = null;
  private static readonly ICONS_IDLE_MS = 1500;
  /**
   * Ctrl+Z/Ctrl+Y history — one shared pair across both windows (per how
   * this was scoped), not one per window, so Ctrl+Z always undoes whichever
   * window changed most recently. Covers slide content only (insert/
   * replace/remove/clear, and opening a preset) — never settings. See
   * `core/undoHistory.ts` and `recordHistory`/`performHistoryMove` below.
   */
  private undoStack = new UndoStack();
  private redoStack = new UndoStack();

  constructor(private root: HTMLElement) {}

  async init(): Promise<void> {
    this.settings = await loadSettings();

    this.settingsBtn = document.createElement('button');
    this.settingsBtn.type = 'button';
    this.settingsBtn.className = 'settings-toggle-btn';
    this.settingsBtn.innerHTML = icons.gear;
    this.settingsBtn.title = t('settings.open');
    this.settingsBtn.setAttribute('aria-label', t('settings.open'));
    this.settingsBtn.addEventListener('click', () => this.openSettings());

    // Sits just to the left of the settings gear — hidden by default, shown
    // only once some panel actually has a slide waiting on a re-granted
    // file handle permission (see `updateReconnectAllVisibility`). One
    // click there reconnects every pending slide across *both* panels
    // (split layout included), not just the one you happen to be looking
    // at — see `Panel.reconnectAllHandles` for why that has to be
    // sequential rather than all-at-once.
    this.reconnectAllBtn = document.createElement('button');
    this.reconnectAllBtn.type = 'button';
    this.reconnectAllBtn.className = 'reconnect-all-btn';
    this.reconnectAllBtn.innerHTML = icons.refresh;
    this.reconnectAllBtn.title = t('settings.reconnectAll');
    this.reconnectAllBtn.setAttribute('aria-label', t('settings.reconnectAll'));
    this.reconnectAllBtn.hidden = true;
    this.reconnectAllBtn.addEventListener('click', () => void this.reconnectAll());

    // Quick-access split-view toggle — used to be a dropdown buried in the
    // settings tab ("how many windows to show"); living here instead saves
    // a trip through Settings for something reached often. A single static
    // icon (it represents the *concept* of a split layout either way, not
    // "currently off"/"currently on") with the active state shown by the
    // `.active` class and `aria-pressed`, same spirit as `.settings-open`.
    this.splitToggleBtn = document.createElement('button');
    this.splitToggleBtn.type = 'button';
    this.splitToggleBtn.className = 'split-toggle-btn';
    this.splitToggleBtn.innerHTML = icons.splitView;
    this.splitToggleBtn.addEventListener('click', () => void this.toggleSplitLayout());
    this.updateSplitToggleButton();

    // Opens the Presets overlay — its own icon rather than a tab buried in
    // Settings (per how this was scoped), sitting right next to the gear
    // since it's reached about as often as Settings itself.
    this.presetsBtn = document.createElement('button');
    this.presetsBtn.type = 'button';
    this.presetsBtn.className = 'presets-toggle-btn';
    this.presetsBtn.innerHTML = icons.bookmark;
    this.presetsBtn.title = t('presets.open');
    this.presetsBtn.setAttribute('aria-label', t('presets.open'));
    this.presetsBtn.addEventListener('click', () => void this.openPresets());

    this.content = document.createElement('div');
    this.content.className = 'content';

    this.root.appendChild(this.reconnectAllBtn);
    this.root.appendChild(this.splitToggleBtn);
    this.root.appendChild(this.presetsBtn);
    this.root.appendChild(this.settingsBtn);
    this.root.appendChild(this.content);
    this.setupIconRowAutoHide();
    this.root.addEventListener('keydown', (e) => this.handleUndoRedoKeydown(e));

    await this.buildLayout();
    this.maybeStartOnboarding();

    // Cross-window sync: picks up a settings change made from a *different*
    // popup/sidebar instance (or the other half of a split view). Same-page
    // changes are applied directly by `applySettings` below instead of
    // waiting for this round trip — see the comment there.
    onSettingsChanged((settings) => this.applySettings(settings));
  }

  /** True while the icon row must stay visible regardless of mouse idle — the accessibility setting, or the first-run tour pointing at the gear. */
  private get iconRowForcedVisible(): boolean {
    return !!this.settings?.keepNavVisible || !!this.onboarding;
  }

  /**
   * Hides the settings/presets/split-toggle/reconnect-all icon row (and
   * reclaims the top padding reserved for it — see `.content` in
   * `styles/base.css`) once the mouse has been off this window, or
   * motionless over it, for a moment, revealing it again on any movement,
   * click, or keyboard focus landing on one of those buttons — same idea as
   * `Panel`'s carousel-nav auto-hide (`setupIdleNav`), just scoped to the
   * whole window instead of one panel. Suppressed entirely by the
   * `keepNavVisible` accessibility setting (consistent with how that
   * setting already keeps the carousel nav visible too) and while the
   * first-run tour is pointing at the gear — see `iconRowForcedVisible`.
   */
  private setupIconRowAutoHide(): void {
    const isIconRowElement = (el: EventTarget | null): boolean =>
      el instanceof HTMLElement &&
      el.closest('.settings-toggle-btn, .split-toggle-btn, .presets-toggle-btn, .reconnect-all-btn') !== null;

    this.root.addEventListener('mousemove', () => this.revealIconRow());
    this.root.addEventListener('mousedown', () => this.revealIconRow());
    this.root.addEventListener('focusin', (e) => {
      if (isIconRowElement(e.target)) this.revealIconRowAndHold();
    });
    this.root.addEventListener('focusout', (e) => {
      if (isIconRowElement(e.target)) this.revealIconRow();
    });

    // Starts hidden — nothing has happened yet in a freshly opened popup/
    // sidebar — unless the accessibility setting says otherwise.
    if (!this.iconRowForcedVisible) this.root.classList.add('icons-idle');
  }

  /** Reveals the icon row and (re-)arms the timer that hides it again after `ICONS_IDLE_MS` of no activity. */
  private revealIconRow(): void {
    if (this.iconRowForcedVisible) return;
    this.root.classList.remove('icons-idle');
    if (this.iconsIdleTimer) clearTimeout(this.iconsIdleTimer);
    this.iconsIdleTimer = setTimeout(() => {
      this.root.classList.add('icons-idle');
    }, App.ICONS_IDLE_MS);
  }

  /** Reveals the icon row and *doesn't* arm the auto-hide timer — used while keyboard focus sits on one of its buttons, so it can't disappear out from under the user mid-Tab. Call `revealIconRow` afterward (see the `focusout` listener) to resume the normal idle countdown. */
  private revealIconRowAndHold(): void {
    if (this.iconRowForcedVisible) return;
    this.root.classList.remove('icons-idle');
    if (this.iconsIdleTimer) clearTimeout(this.iconsIdleTimer);
    this.iconsIdleTimer = null;
  }

  /**
   * Re-syncs the icon row with whatever's currently forcing it visible (see
   * `iconRowForcedVisible`) — called right when the `keepNavVisible` setting
   * turns on, and when the first-run tour starts (it points a step at the
   * gear). A no-op otherwise: ending either condition just lets the normal
   * idle countdown resume from wherever it already was, rather than forcing
   * a reveal on every unrelated settings change.
   */
  private syncIconRowWithSettings(): void {
    if (!this.iconRowForcedVisible) return;
    this.root.classList.remove('icons-idle');
    if (this.iconsIdleTimer) {
      clearTimeout(this.iconsIdleTimer);
      this.iconsIdleTimer = null;
    }
  }

  /**
   * Shows the first-run accessibility setup + window tour once, the first
   * time this extension is ever used (see the `onboardingDone` doc comment
   * in `core/types.ts` for exactly what "first run" means). `force` bypasses
   * that check — used by the settings tab's "Replay welcome tour" button, so
   * a user can revisit it deliberately any time without it reappearing
   * unprompted on every later open.
   */
  private maybeStartOnboarding(force = false): void {
    const settings = this.settings;
    if (!settings || this.panels.length === 0) return;
    if (!force && settings.onboardingDone) return;
    const panel = this.panels[0];
    if (!panel) return;
    this.onboarding?.destroy();
    this.onboarding = new Onboarding({
      settings,
      targets: {
        input: panel.getTourTarget('input'),
        drop: panel.getTourTarget('drop'),
        settings: this.settingsBtn,
      },
      onSettingsChange: (next) => this.applySettings(next),
      onComplete: () => {
        this.onboarding = null;
        // Resume the normal idle countdown now that nothing's forcing the
        // icon row visible anymore (unless `keepNavVisible` still is).
        this.revealIconRow();
      },
    });
    // The tour's own "Settings" step points at `this.settingsBtn` — it has
    // to actually be visible for that, not just idle-hidden because nothing
    // moved the mouse yet.
    this.syncIconRowWithSettings();
    this.root.appendChild(this.onboarding.element);
  }

  /** Sequential across panels too, for the same reason `Panel.reconnectAllHandles` is sequential within one — see there. */
  private async reconnectAll(): Promise<void> {
    for (const panel of this.panels) {
      await panel.reconnectAllHandles();
    }
  }

  private updateReconnectAllVisibility(): void {
    this.reconnectAllBtn.hidden = !this.panels.some((p) => p.hasPendingReconnect());
  }

  /** Flips between 1 and 2 windows — the quick-access equivalent of what used to be the settings tab's "Windows" dropdown. */
  private async toggleSplitLayout(): Promise<void> {
    if (!this.settings) return;
    const windowLayout: WindowLayout = this.settings.windowLayout === 2 ? 1 : 2;
    const next = await patchSettings({ windowLayout });
    this.applySettings(next);
  }

  /** The button's title/aria-label describe the *action* (what clicking it does next), not the current state — same convention as a play/pause button. */
  private updateSplitToggleButton(): void {
    if (!this.settings) return;
    const isSplit = this.settings.windowLayout === 2;
    const label = isSplit ? t('settings.windowLayout.one') : t('settings.windowLayout.two');
    this.splitToggleBtn.title = label;
    this.splitToggleBtn.setAttribute('aria-label', label);
    this.splitToggleBtn.setAttribute('aria-pressed', String(isSplit));
    this.splitToggleBtn.classList.toggle('active', isSplit);
  }

  /**
   * Applies a new settings object to this page's live UI: refreshes
   * translated strings, re-syncs the settings tab's controls, and rebuilds
   * the 1-vs-2-window layout if that's what changed. Called both from the
   * cross-window storage listener above and directly from the settings
   * tab's own `onChange` the moment a control is touched — the latter is
   * what makes a layout change (or anything else) apply immediately in
   * *this* window without needing to reopen it. Relying on the storage
   * event alone isn't enough: it's meant for syncing other windows, and at
   * least in Firefox it isn't reliably (or immediately) delivered back to
   * the very page that made the change.
   */
  private applySettings(settings: Settings): void {
    const layoutChanged = settings.windowLayout !== this.settings?.windowLayout;
    this.settings = settings;
    this.settingsBtn.title = t('settings.open');
    this.settingsBtn.setAttribute('aria-label', t('settings.open'));
    this.reconnectAllBtn.title = t('settings.reconnectAll');
    this.reconnectAllBtn.setAttribute('aria-label', t('settings.reconnectAll'));
    this.presetsBtn.title = t('presets.open');
    this.presetsBtn.setAttribute('aria-label', t('presets.open'));
    this.updateSplitToggleButton();
    this.panels.forEach((p) => {
      p.refreshLocale();
      p.setAutoplaySeconds(settings.autoplaySeconds);
      p.setKeepNavVisible(settings.keepNavVisible);
      p.setAutoplayEnabled(!settings.disableAutoplay);
    });
    this.settingsPanel?.update(settings);
    this.presetsPanel?.update(this.presetsCache, settings.windowLayout);
    this.syncIconRowWithSettings();
    if (layoutChanged) void this.buildLayout();
  }

  private async buildLayout(): Promise<void> {
    this.splitHandle?.destroy();
    this.splitHandle = null;
    this.panels.forEach((p) => p.destroy());
    this.panels = [];
    this.updateReconnectAllVisibility();
    this.content.innerHTML = '';

    if (!this.settings) return;

    if (this.settings.windowLayout === 2) {
      await this.buildSplitLayout(this.settings);
    } else {
      const single = document.createElement('div');
      single.className = 'split-slot single';
      this.content.appendChild(single);
      const panel = new Panel({
        storageKey: TOP_STORAGE_KEY,
        autoplaySeconds: this.settings.autoplaySeconds,
        keepNavVisible: this.settings.keepNavVisible,
        disableAutoplay: this.settings.disableAutoplay,
        onReconnectStateChange: () => this.updateReconnectAllVisibility(),
        onBeforeContentChange: (items, activeIndex) => this.recordHistory(TOP_STORAGE_KEY, items, activeIndex),
      });
      await panel.mount(single);
      this.panels = [panel];
      this.updateReconnectAllVisibility();
    }
  }

  private async buildSplitLayout(settings: Settings): Promise<void> {
    const wrap = document.createElement('div');
    wrap.className = 'split-view';

    const topSlot = document.createElement('div');
    topSlot.className = 'split-slot split-slot-top';

    const divider = document.createElement('div');
    divider.className = 'split-divider';
    divider.tabIndex = 0;
    divider.setAttribute('role', 'separator');
    divider.setAttribute('aria-orientation', 'horizontal');
    divider.title = t('slot.divider');
    divider.setAttribute('aria-label', t('slot.divider'));

    const bottomSlot = document.createElement('div');
    bottomSlot.className = 'split-slot split-slot-bottom';

    wrap.appendChild(topSlot);
    wrap.appendChild(divider);
    wrap.appendChild(bottomSlot);
    this.content.appendChild(wrap);

    const applyRatio = (ratio: number) => {
      topSlot.style.flexBasis = `${ratio * 100}%`;
      bottomSlot.style.flexBasis = `${(1 - ratio) * 100}%`;
    };
    applyRatio(clampRatio(settings.splitRatio));

    const topPanel = new Panel({
      storageKey: TOP_STORAGE_KEY,
      slotLabelKey: 'slot.top',
      autoplaySeconds: settings.autoplaySeconds,
      keepNavVisible: settings.keepNavVisible,
      disableAutoplay: settings.disableAutoplay,
      onReconnectStateChange: () => this.updateReconnectAllVisibility(),
      onBeforeContentChange: (items, activeIndex) => this.recordHistory(TOP_STORAGE_KEY, items, activeIndex),
    });
    const bottomPanel = new Panel({
      storageKey: BOTTOM_STORAGE_KEY,
      slotLabelKey: 'slot.bottom',
      autoplaySeconds: settings.autoplaySeconds,
      keepNavVisible: settings.keepNavVisible,
      disableAutoplay: settings.disableAutoplay,
      onReconnectStateChange: () => this.updateReconnectAllVisibility(),
      onBeforeContentChange: (items, activeIndex) => this.recordHistory(BOTTOM_STORAGE_KEY, items, activeIndex),
    });
    // Each panel's own `onReconnectStateChange` can fire mid-mount, before
    // `this.panels` below includes both of them yet — harmless (it just
    // re-checks with whatever's in `this.panels` at that moment), but call
    // it once more explicitly afterward so the combined state (both
    // panels) is always reflected, not just whichever one happened to
    // render last.
    await topPanel.mount(topSlot);
    await bottomPanel.mount(bottomSlot);
    this.panels = [topPanel, bottomPanel];
    this.updateReconnectAllVisibility();

    this.splitHandle = attachSplitDivider(
      wrap,
      divider,
      () => this.settings?.splitRatio ?? 0.5,
      (ratio) => {
        applyRatio(ratio);
        if (this.settings) this.settings = { ...this.settings, splitRatio: ratio };
        void patchSettings({ splitRatio: ratio });
      },
    );
  }

  private openSettings(): void {
    if (!this.settings || this.settingsPanel) return;
    this.closePresets();
    this.settingsPanel = new SettingsPanel(this.settings, {
      onClose: () => this.closeSettings(),
      onChange: (settings) => this.applySettings(settings),
      onRestartTour: () => {
        this.closeSettings();
        this.maybeStartOnboarding(true);
      },
    });
    this.root.classList.add('settings-open');
    this.root.appendChild(this.settingsPanel.element);
  }

  private closeSettings(): void {
    this.settingsPanel?.element.remove();
    this.settingsPanel = null;
    this.root.classList.remove('settings-open');
  }

  /** The `Panel` instance a Presets action targets — `'bottom'` is only meaningful (and only ever passed) while a split layout is actually showing two. */
  private panelForWindow(window: PresetWindow): Panel | undefined {
    return window === 'bottom' ? this.panels[1] : this.panels[0];
  }

  private async openPresets(): Promise<void> {
    if (!this.settings || this.presetsPanel) return;
    this.closeSettings();
    this.presetsCache = await loadPresets();
    this.presetsPanel = new PresetsPanel(this.presetsCache, this.settings.windowLayout, {
      onClose: () => this.closePresets(),
      onSave: (window, name) => this.savePresetFromWindow(window, name),
      onOpen: (preset, window) => this.openPresetIntoWindow(preset, window),
      onRename: (id, name) => this.renamePresetById(id, name),
      onDelete: (id) => this.deletePresetById(id),
    });
    this.root.classList.add('presets-open');
    this.root.appendChild(this.presetsPanel.element);
  }

  private closePresets(): void {
    this.presetsPanel?.element.remove();
    this.presetsPanel = null;
    this.root.classList.remove('presets-open');
  }

  /** Captures the named window's current content (see `Panel.getSnapshot`) as a new named preset. */
  private async savePresetFromWindow(window: PresetWindow, name: string): Promise<Preset[]> {
    const snapshot = this.panelForWindow(window)?.getSnapshot() ?? { items: [], activeIndex: 0 };
    this.presetsCache = await savePreset(name, snapshot.items, snapshot.activeIndex);
    return this.presetsCache;
  }

  /** Fully replaces the named window's content with `preset`, then closes the overlay so the result is immediately visible — see `Panel.replaceAll`. Recording history is this caller's job, not `replaceAll`'s own (see the long comment on `PanelOptions.onBeforeContentChange`) — opening a preset is one of the handful of actions Ctrl+Z should undo. */
  private async openPresetIntoWindow(preset: Preset, window: PresetWindow): Promise<void> {
    const panel = this.panelForWindow(window);
    if (!panel) return;
    const current = panel.getSnapshot();
    await this.recordHistory(panel.storageKey, current.items, current.activeIndex);
    const items = await openPresetItems(preset);
    await panel.replaceAll(items, preset.activeIndex);
    this.closePresets();
  }

  // --- Undo/redo (Ctrl+Z / Ctrl+Y) ---------------------------------------

  /** The `Panel` instance a `storageKey` (as recorded in an undo/redo entry) currently belongs to — `undefined` if that window doesn't exist right now (e.g. the layout was switched back to a single window), in which case the entry is simply dropped rather than restored (see `performHistoryMove`). */
  private panelForStorageKey(storageKey: string): Panel | undefined {
    return this.panels.find((p) => p.storageKey === storageKey);
  }

  /**
   * Records the CURRENT (about to be replaced) content of one window as a
   * new undo step — called from each `Panel`'s `onBeforeContentChange` for
   * an ordinary edit, and explicitly by `openPresetIntoWindow` for that
   * action. Duplicates `items`' handle/blob refs under fresh keys first
   * (see `duplicateItemRefs`) so this snapshot survives whatever the
   * caller's own cleanup does to the originals a moment later, and clears
   * the redo stack — same as any undo/redo implementation invalidating
   * "forward" history the instant a fresh (non-undo/redo) change happens.
   */
  private async recordHistory(storageKey: string, items: ContentItem[], activeIndex: number): Promise<void> {
    const duplicated = await duplicateItemRefs(items);
    this.undoStack.push({ storageKey, items: duplicated, activeIndex });
    this.redoStack.clear();
  }

  /**
   * The shared mechanics behind both `performUndo` and `performRedo`: pop
   * one entry off `source`, capture the target window's CURRENT content
   * onto `target` (so the opposite direction can bring it forward/back
   * again), then restore the popped entry into that window via
   * `Panel.replaceAll` — deliberately *not* through `recordHistory`/
   * `onBeforeContentChange`, since that would make every undo also push a
   * new undo step. If the window the entry belongs to doesn't exist right
   * now, the entry is just released and dropped rather than restored —
   * see `panelForStorageKey`.
   */
  private async performHistoryMove(source: UndoStack, target: UndoStack): Promise<void> {
    const entry = source.pop();
    if (!entry) return;
    const panel = this.panelForStorageKey(entry.storageKey);
    if (!panel) {
      entry.items.forEach((item) => cleanupItemRefs(item));
      return;
    }

    const current = panel.getSnapshot();
    target.push({
      storageKey: entry.storageKey,
      items: await duplicateItemRefs(current.items),
      activeIndex: current.activeIndex,
    });

    const restored = await prepareSnapshotForWindow(entry.items);
    entry.items.forEach((item) => cleanupItemRefs(item));
    await panel.replaceAll(restored, entry.activeIndex);
  }

  private async performUndo(): Promise<void> {
    await this.performHistoryMove(this.undoStack, this.redoStack);
  }

  private async performRedo(): Promise<void> {
    await this.performHistoryMove(this.redoStack, this.undoStack);
  }

  /**
   * Ctrl+Z / Ctrl+Y (also Cmd+Z / Cmd+Y on macOS, and Ctrl/Cmd+Shift+Z as the
   * common alternate redo binding). Left alone — not even `preventDefault`
   * — while focus is in a text field (the paste input, a preset's name
   * field, a rename field), so the browser's own native undo inside that
   * field keeps working instead of being hijacked by this.
   */
  private handleUndoRedoKeydown(e: KeyboardEvent): void {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    if (!(e.ctrlKey || e.metaKey)) return;

    const key = e.key.toLowerCase();
    const isRedo = key === 'y' || (key === 'z' && e.shiftKey);
    const isUndo = key === 'z' && !e.shiftKey;
    if (!isUndo && !isRedo) return;

    e.preventDefault();
    if (isUndo) void this.performUndo();
    else void this.performRedo();
  }

  private async renamePresetById(id: string, name: string): Promise<Preset[]> {
    this.presetsCache = await renamePreset(id, name);
    return this.presetsCache;
  }

  private async deletePresetById(id: string): Promise<Preset[]> {
    this.presetsCache = await deletePreset(id);
    return this.presetsCache;
  }
}
