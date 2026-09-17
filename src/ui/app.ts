import { registerDefaultModules } from '@/core/modules';
import { loadSettings, onSettingsChanged, patchSettings } from '@/settings/settings';
import type { Settings } from '@/core/types';
import { Panel } from './panel';
import { SettingsPanel } from './settingsPanel';
import { attachSplitDivider, clampRatio, type SplitDividerHandle } from './splitView';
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
  private reconnectAllBtn!: HTMLButtonElement;
  private content!: HTMLElement;
  private settings: Settings | null = null;
  private settingsPanel: SettingsPanel | null = null;
  private panels: Panel[] = [];
  private splitHandle: SplitDividerHandle | null = null;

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

    this.content = document.createElement('div');
    this.content.className = 'content';

    this.root.appendChild(this.reconnectAllBtn);
    this.root.appendChild(this.settingsBtn);
    this.root.appendChild(this.content);

    await this.buildLayout();

    // Cross-window sync: picks up a settings change made from a *different*
    // popup/sidebar instance (or the other half of a split view). Same-page
    // changes are applied directly by `applySettings` below instead of
    // waiting for this round trip — see the comment there.
    onSettingsChanged((settings) => this.applySettings(settings));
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
    this.panels.forEach((p) => {
      p.refreshLocale();
      p.setAutoplaySeconds(settings.autoplaySeconds);
    });
    this.settingsPanel?.update(settings);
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
        onReconnectStateChange: () => this.updateReconnectAllVisibility(),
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
      onReconnectStateChange: () => this.updateReconnectAllVisibility(),
    });
    const bottomPanel = new Panel({
      storageKey: BOTTOM_STORAGE_KEY,
      slotLabelKey: 'slot.bottom',
      autoplaySeconds: settings.autoplaySeconds,
      onReconnectStateChange: () => this.updateReconnectAllVisibility(),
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
    this.settingsPanel = new SettingsPanel(this.settings, {
      onClose: () => this.closeSettings(),
      onChange: (settings) => this.applySettings(settings),
    });
    this.root.classList.add('settings-open');
    this.root.appendChild(this.settingsPanel.element);
  }

  private closeSettings(): void {
    this.settingsPanel?.element.remove();
    this.settingsPanel = null;
    this.root.classList.remove('settings-open');
  }
}
