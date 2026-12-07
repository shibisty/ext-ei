import type { ContentItem } from '@/core/types';
import { resolveInput, classifyFile, renderItem, iconFor, getModule } from '@/core/registry';
import {
  toPersistedList,
  hydrateList,
  revokeIfBlob,
  cleanupItemRefs,
  normalizeSlotState,
  clampSlotIndex,
} from '@/core/persistence';
import { saveHandle, saveBlob, makeKey, BLOB_SIZE_LIMIT } from '@/platform/fileStore';
import { getStorage } from '@/platform/storage';
import { t, type TranslationKey } from '@/i18n';
import { icons } from './icons';
import { nextIndex, prevIndex } from './carousel';

export interface PanelOptions {
  /** Storage key this slot's content is persisted under. */
  storageKey: string;
  /** Used as this panel's accessible name (aria-label) — not shown visually. */
  slotLabelKey?: TranslationKey;
  /** File input `accept` attribute. */
  accept?: string;
  /** Initial slideshow auto-advance interval, in seconds (`Settings.autoplaySeconds`). Defaults to 5 if omitted. */
  autoplaySeconds?: number;
  /** Accessibility: keeps the carousel nav always visible instead of auto-hiding on mouse idle (`Settings.keepNavVisible`). Defaults to `false`. */
  keepNavVisible?: boolean;
  /** Accessibility: stops the slideshow from ever auto-advancing on its own (`Settings.disableAutoplay`). Defaults to `false`. */
  disableAutoplay?: boolean;
  /**
   * Called after every render with whether this panel currently has any
   * slide waiting on a re-granted file handle permission. Lets the
   * app-level "Reconnect all" button show/hide itself without polling —
   * see `hasPendingReconnect`.
   */
  onReconnectStateChange?: (pending: boolean) => void;
  /**
   * Called — and awaited — right before this panel's content changes in an
   * undoable way (inserting, replacing, or removing a slide, or Clear),
   * with the CURRENT items/active index, i.e. the state Ctrl+Z should
   * restore. Deliberately awaited before the mutation proceeds: the
   * app-level history this feeds (`core/undoHistory.ts`) needs to duplicate
   * any handle/blob refs under fresh keys before this panel's own cleanup
   * (`cleanupItemStorage`) can delete the originals a moment later — see
   * `App`'s wiring for the full reasoning. Not called for mere navigation
   * (`goTo`/autoplay advancing) or for `replaceAll` (its callers — Presets,
   * and undo/redo itself — record history themselves beforehand, since
   * `replaceAll` doubles as the undo/redo restore mechanism and recording
   * through it too would make every undo also push a new undo step).
   */
  onBeforeContentChange?: (items: ContentItem[], activeIndex: number) => Promise<void>;
}

interface PanelElements {
  compactBar: HTMLDivElement;
  addNewBtn: HTMLButtonElement;
  insertControls: HTMLDivElement;
  form: HTMLFormElement;
  input: HTMLInputElement;
  submit: HTMLButtonElement;
  fileInput: HTMLInputElement;
  error: HTMLDivElement;
  dropzone: HTMLDivElement;
  emptyState: HTMLDivElement;
  preview: HTMLDivElement;
  carouselBar: HTMLDivElement;
  prevBtn: HTMLButtonElement;
  dotsWrap: HTMLDivElement;
  nextBtn: HTMLButtonElement;
  playPauseBtn: HTMLButtonElement;
  footerRow: HTMLDivElement;
  previewLabel: HTMLDivElement;
  footerActions: HTMLDivElement;
  replaceBtn: HTMLButtonElement;
  removeSlideBtn: HTMLButtonElement;
  clearBtn: HTMLButtonElement;
}

const DEFAULT_ACCEPT =
  'image/*,video/*,audio/*,text/*,application/pdf,application/json,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.md,.csv,.json,.log,.js,.ts,.css,.html,.zip';

const DEFAULT_AUTOPLAY_SECONDS = 5;

const supportsFSAccess = typeof window !== 'undefined' && typeof window.showOpenFilePicker === 'function';

function h<T extends HTMLElement>(html: string): T {
  const wrap = document.createElement('div');
  wrap.innerHTML = html.trim();
  return wrap.firstElementChild as T;
}

/**
 * One self-contained insertion slot: the paste form, a click-or-drop zone,
 * and the rendered preview. Holds a *list* of items — dropping or pasting
 * several in turns it into a small auto-advancing slideshow (pausable, with
 * manual prev/next) — rather than always replacing a single item. A single
 * `Panel` instance backs the classic 1-window layout; two instances (with
 * different `storageKey`s) back the split top/bottom layout. Panels never
 * talk to each other directly — each just reacts to its own storage key
 * changing, which is what keeps popup/sidebar/top/bottom views in sync for
 * free.
 */
export class Panel {
  private root: HTMLElement;
  private els!: PanelElements;
  private items: ContentItem[] = [];
  private activeIndex = 0;
  private renderCleanup: (() => void) | null = null;
  private unsubscribe: (() => void) | null = null;
  private autoplayTimer: ReturnType<typeof setTimeout> | null = null;
  /** Removes the `ended` listener attached to a video slide's autoplay, if any. */
  private videoAdvanceCleanup: (() => void) | null = null;
  private isPlaying = true;
  /**
   * Set right before this panel writes its own storage key, so the
   * `onChanged` echo of that very write doesn't immediately re-hydrate and
   * clobber the freshly-rendered live content (a session-only file — no
   * FileSystemFileHandle — round-trips through persisted metadata as
   * `needsReselect: true`, since there's nothing left to restore). A change
   * from *another* view (popup vs. sidebar, or another slot sharing this
   * key) still comes through normally.
   */
  private awaitingOwnChange = false;
  /** True while the insert-controls form is open to replace the active slide rather than append a new one. */
  private replacing = false;
  /** True while the insert-controls form is open at all (add-new or replace) — see `setControlsOpen`. */
  private controlsOpen = false;
  /** Milliseconds a slide stays on screen before auto-advancing — see `setAutoplaySeconds`. */
  private autoplayMs: number;
  /** Timer that re-arms `nav-idle` on the carousel controls after mouse activity — see `setupIdleNav`. */
  private navIdleTimer: ReturnType<typeof setTimeout> | null = null;
  private static readonly NAV_IDLE_MS = 1500;
  /** Accessibility: when true, the carousel nav never gets the `nav-idle` class — see `setKeepNavVisible`. */
  private keepNavVisible: boolean;
  /** Accessibility: when true, `startAutoplay` always no-ops — see `setAutoplayEnabled`. */
  private autoplayDisabled: boolean;

  constructor(private options: PanelOptions) {
    this.root = document.createElement('div');
    this.root.className = 'panel';
    this.autoplayMs = (options.autoplaySeconds ?? DEFAULT_AUTOPLAY_SECONDS) * 1000;
    this.keepNavVisible = options.keepNavVisible ?? false;
    this.autoplayDisabled = options.disableAutoplay ?? false;
    if (this.autoplayDisabled) this.isPlaying = false;
  }

  /** Changes the slideshow's auto-advance interval (seconds) and restarts autoplay with it if a slideshow is currently playing. */
  setAutoplaySeconds(seconds: number): void {
    this.autoplayMs = seconds * 1000;
    this.restartAutoplay();
  }

  /**
   * Accessibility: keeps the carousel's prev/next/dots/play-pause row always
   * visible instead of letting `setupIdleNav` hide it on mouse idle. Turning
   * it back off resumes the normal idle-hide behavior from its default
   * (hidden) state, same as a freshly mounted panel.
   */
  setKeepNavVisible(keep: boolean): void {
    this.keepNavVisible = keep;
    if (this.navIdleTimer) {
      clearTimeout(this.navIdleTimer);
      this.navIdleTimer = null;
    }
    this.els.carouselBar.classList.toggle('nav-idle', !keep);
  }

  /**
   * Accessibility: stops a multi-item slideshow from ever auto-advancing on
   * its own — only manual prev/next/dots work. There's nothing left to
   * play/pause in that state, so the play/pause button hides too (see
   * `renderCarousel`) rather than sitting there doing nothing.
   */
  setAutoplayEnabled(enabled: boolean): void {
    this.autoplayDisabled = !enabled;
    this.isPlaying = enabled;
    this.renderCarousel();
    this.restartAutoplay();
  }

  get element(): HTMLElement {
    return this.root;
  }

  /** The storage key this panel was constructed with — lets `App` map a `storageKey` (as recorded in an undo/redo entry, or passed to a Presets action) back to the right `Panel` instance. */
  get storageKey(): string {
    return this.options.storageKey;
  }

  async mount(parent: HTMLElement): Promise<void> {
    this.build();
    parent.appendChild(this.root);
    this.bindEvents();

    const saved = await getStorage().get<unknown>(this.options.storageKey);
    await this.loadState(saved);

    this.unsubscribe = getStorage().onChanged(this.options.storageKey, (value) => {
      if (this.awaitingOwnChange) {
        this.awaitingOwnChange = false;
        return;
      }
      void this.loadState(value);
    });
  }

  destroy(): void {
    this.unsubscribe?.();
    this.stopAutoplay();
    this.renderCleanup?.();
    this.items.forEach((item) => revokeIfBlob(item));
    this.root.remove();
  }

  /** Re-applies all translated strings — call after the language setting changes. */
  refreshLocale(): void {
    this.applyStaticText();
    this.render({ skipPersist: true });
  }

  private async loadState(raw: unknown): Promise<void> {
    const state = normalizeSlotState(raw);

    // Render the raw, not-yet-hydrated metadata immediately — correct kind
    // icon, label, slide count, carousel dots and footer buttons all show up
    // on the very first paint. `hydrateList` below re-reads each local
    // file's bytes (IndexedDB handle lookup + `handle.getFile()`), which can
    // take a noticeable moment right after a cold popup/sidebar open; without
    // this, the whole panel would sit blank until every item finished
    // hydrating. `render()` shows a lightweight loading placeholder for any
    // item that isn't ready yet (see `isUnhydrated`), then gets called again
    // below once the real content is available.
    this.items = state.items;
    this.activeIndex = clampSlotIndex(state.activeIndex, state.items.length);
    this.render();

    const items = await hydrateList(state.items);
    this.items = items;
    this.activeIndex = clampSlotIndex(this.activeIndex, items.length);
    this.render();
    this.restartAutoplay();
  }

  /**
   * True for an item that was just loaded from storage but hasn't been run
   * through `hydrate()` yet: it references a local file (`ref` is set) but
   * the session-only fields hydration would fill in (`src`/`text`) were
   * stripped before persisting and aren't back yet. Pasted links/`<iframe>`s
   * have no `ref` and are always ready immediately, so they never hit this.
   */
  private isUnhydrated(item: ContentItem): boolean {
    return !!item.ref && item.src === undefined && item.text === undefined && !item.needsReselect;
  }

  // --- DOM construction ----------------------------------------------------

  private build(): void {
    const els = {} as PanelElements;

    if (this.options.slotLabelKey) {
      this.root.setAttribute('aria-label', t(this.options.slotLabelKey));
    }

    // Visibility is fully driven by CSS via the `.panel.has-content` /
    // `.controls-open` classes (see setHasContent/setControlsOpen) — no
    // `hidden` attribute here, since JS never clears one once set.
    els.compactBar = h<HTMLDivElement>(`<div class="compact-bar"></div>`);
    els.addNewBtn = h<HTMLButtonElement>(
      `<button class="add-new-btn" type="button">${icons.plus}<span></span></button>`,
    );
    els.compactBar.appendChild(els.addNewBtn);

    els.insertControls = h<HTMLDivElement>(`<div class="insert-controls"></div>`);

    els.form = h<HTMLFormElement>(`<form class="embed-form"></form>`);
    const inputRow = h<HTMLDivElement>(`<div class="input-row">${icons.link}</div>`);
    els.input = h<HTMLInputElement>(`<input class="embed-input" type="text" autocomplete="off" />`);
    inputRow.appendChild(els.input);
    els.submit = h<HTMLButtonElement>(`<button class="submit-btn" type="submit">${icons.submit}</button>`);
    els.form.appendChild(inputRow);
    els.form.appendChild(els.submit);

    els.fileInput = h<HTMLInputElement>(
      `<input class="file-input" type="file" multiple hidden accept="${this.options.accept ?? DEFAULT_ACCEPT}" />`,
    );

    els.insertControls.appendChild(els.form);
    els.insertControls.appendChild(els.fileInput);

    els.error = h<HTMLDivElement>(`<div class="panel-error" hidden></div>`);

    els.dropzone = h<HTMLDivElement>(`<div class="dropzone"></div>`);
    els.emptyState = h<HTMLDivElement>(
      `<div class="empty-state">${icons.empty}<div class="title"></div><div class="subtitle"></div></div>`,
    );
    els.preview = h<HTMLDivElement>(`<div class="preview" hidden></div>`);

    els.carouselBar = h<HTMLDivElement>(`<div class="carousel-bar" hidden></div>`);
    els.prevBtn = h<HTMLButtonElement>(`<button type="button" class="carousel-nav carousel-prev">${icons.chevronLeft}</button>`);
    els.dotsWrap = h<HTMLDivElement>(`<div class="carousel-dots"></div>`);
    els.nextBtn = h<HTMLButtonElement>(`<button type="button" class="carousel-nav carousel-next">${icons.chevronRight}</button>`);
    els.playPauseBtn = h<HTMLButtonElement>(`<button type="button" class="carousel-play"></button>`);
    els.carouselBar.appendChild(els.prevBtn);
    els.carouselBar.appendChild(els.dotsWrap);
    els.carouselBar.appendChild(els.nextBtn);
    els.carouselBar.appendChild(els.playPauseBtn);

    // Overlaid inside the dropzone (top-right corner) rather than given its
    // own row, so it never eats into the space available for the preview/
    // slideshow — the same treatment as the loop toggle and carousel bar.
    els.dropzone.appendChild(els.emptyState);
    els.dropzone.appendChild(els.preview);
    els.dropzone.appendChild(els.carouselBar);
    els.dropzone.appendChild(els.compactBar);

    els.footerRow = h<HTMLDivElement>(`<div class="footer-row"></div>`);
    els.previewLabel = h<HTMLDivElement>(`<div class="preview-label" hidden></div>`);
    els.footerActions = h<HTMLDivElement>(`<div class="footer-actions"></div>`);
    els.replaceBtn = h<HTMLButtonElement>(
      `<button class="footer-action-btn" type="button" hidden>${icons.edit}</button>`,
    );
    els.removeSlideBtn = h<HTMLButtonElement>(
      `<button class="footer-action-btn" type="button" hidden>${icons.trash}</button>`,
    );
    els.clearBtn = h<HTMLButtonElement>(`<button class="clear-btn" type="button" hidden></button>`);
    els.footerActions.appendChild(els.replaceBtn);
    els.footerActions.appendChild(els.removeSlideBtn);
    els.footerActions.appendChild(els.clearBtn);
    els.footerRow.appendChild(els.previewLabel);
    els.footerRow.appendChild(els.footerActions);

    this.root.appendChild(els.insertControls);
    this.root.appendChild(els.error);
    this.root.appendChild(els.dropzone);
    this.root.appendChild(els.footerRow);

    this.els = els;
    this.applyStaticText();
  }

  private applyStaticText(): void {
    this.els.addNewBtn.querySelector('span')!.textContent = t('app.addNew');
    this.els.input.placeholder = t(this.replacing ? 'input.placeholderReplace' : 'input.placeholder');
    this.els.emptyState.querySelector('.title')!.textContent = t('emptyState.title');
    this.els.emptyState.querySelector('.subtitle')!.textContent = t('emptyState.subtitle');
    this.els.clearBtn.textContent = t('clear.button');
    this.els.prevBtn.title = t('carousel.prev');
    this.els.prevBtn.setAttribute('aria-label', t('carousel.prev'));
    this.els.nextBtn.title = t('carousel.next');
    this.els.nextBtn.setAttribute('aria-label', t('carousel.next'));
    this.els.replaceBtn.title = t('slide.replace');
    this.els.replaceBtn.setAttribute('aria-label', t('slide.replace'));
    this.els.removeSlideBtn.title = t('slide.remove');
    this.els.removeSlideBtn.setAttribute('aria-label', t('slide.remove'));
  }

  /**
   * Toggles whether the insert-controls form (once opened) replaces the
   * active slide or appends a new one. Purely about *what submitting the
   * form does* — whether the edit button shows as open/active is handled
   * by `setControlsOpen` instead, since the form can also be opened by
   * add-new, which never sets this.
   */
  private setReplacing(value: boolean): void {
    this.replacing = value;
    this.els.input.placeholder = t(value ? 'input.placeholderReplace' : 'input.placeholder');
  }

  // --- State -----------------------------------------------------------------

  private showError(message: string): void {
    this.els.error.textContent = message;
    this.els.error.hidden = !message;
  }

  private setHasContent(has: boolean): void {
    this.root.classList.toggle('has-content', has);
  }

  /**
   * Opens or closes the insert-controls form — from either the add-new
   * overlay button or the footer's edit button — and keeps the edit
   * button's own icon/active state in sync either way. That button is the
   * *only* way to close the form once it's open (there's no separate
   * floating close button — it was never reliably clickable, sitting
   * right on top of the form's submit button), so its "pressed"/X state
   * has to reflect the form being open for *any* reason, not just replace.
   */
  private setControlsOpen(open: boolean): void {
    this.controlsOpen = open;
    this.root.classList.toggle('controls-open', open);
    this.els.replaceBtn.innerHTML = open ? icons.close : icons.edit;
    this.els.replaceBtn.classList.toggle('active', open);
  }

  private async persist(): Promise<void> {
    this.awaitingOwnChange = true;
    if (this.items.length === 0) {
      await getStorage().remove(this.options.storageKey);
    } else {
      await getStorage().set(this.options.storageKey, {
        items: toPersistedList(this.items),
        activeIndex: this.activeIndex,
      });
    }
  }

  /**
   * Appends a freshly-resolved item and makes it the active slide — unless
   * the insert-controls form was opened via the "replace" action, in which
   * case it swaps in for the currently active slide instead. Only the
   * *first* item of a multi-file drop/paste ever replaces; the rest are
   * appended normally (replacing with more than one item at once wouldn't
   * mean anything unambiguous).
   */
  /** Releases whatever durable storage a removed/replaced item owned (a FileSystemFileHandle or a stored Blob) — best-effort, never blocks on it. */
  private cleanupItemStorage(item: ContentItem): void {
    revokeIfBlob(item);
    cleanupItemRefs(item);
  }

  private async commitItem(item: ContentItem): Promise<void> {
    this.showError('');
    await this.options.onBeforeContentChange?.(this.items, this.activeIndex);
    if (this.replacing && this.items.length > 0) {
      const old = this.items[this.activeIndex];
      if (old) this.cleanupItemStorage(old);
      this.items[this.activeIndex] = item;
      this.setReplacing(false);
    } else {
      this.items.push(item);
      this.activeIndex = this.items.length - 1;
    }
    this.render();
    this.setControlsOpen(false);
    this.restartAutoplay();
    try {
      await this.persist();
    } catch {
      this.showError(t('error.saveFailed'));
    }
  }

  private render(opts: { skipPersist?: boolean } = {}): void {
    this.renderCleanup?.();
    this.renderCleanup = null;
    if (!opts.skipPersist) {
      // Only the item we're about to replace in the DOM needs its blob URL
      // revoked here; the rest of the list keeps whatever it already has.
    }
    this.els.preview.innerHTML = '';

    const item = this.items[this.activeIndex];

    if (!item) {
      this.setHasContent(false);
      this.setControlsOpen(true);
      this.els.emptyState.hidden = false;
      this.els.preview.hidden = true;
      this.els.previewLabel.hidden = true;
      this.els.replaceBtn.hidden = true;
      this.els.removeSlideBtn.hidden = true;
      this.els.clearBtn.hidden = true;
      this.els.carouselBar.hidden = true;
      this.options.onReconnectStateChange?.(false);
      return;
    }

    this.setHasContent(true);
    this.els.emptyState.hidden = true;
    this.els.preview.hidden = false;
    this.els.replaceBtn.hidden = false;
    this.els.removeSlideBtn.hidden = this.items.length <= 1;
    this.els.clearBtn.hidden = false;

    if (item.needsReselect) {
      this.renderReconnectCard(item);
    } else if (this.isUnhydrated(item)) {
      this.renderLoadingCard(item);
    } else {
      const cleanup = renderItem(this.els.preview, item, {
        locale: (key, vars) => t(key as TranslationKey, vars),
        onUpdate: (patch) => {
          const current = this.items[this.activeIndex];
          if (!current) return;
          this.items[this.activeIndex] = { ...current, ...patch };
          void this.persist();
        },
      });
      this.renderCleanup = cleanup ?? null;
    }

    this.els.previewLabel.hidden = false;
    const label = item.label || t(`kind.${item.kind}`);
    this.els.previewLabel.textContent =
      this.items.length > 1
        ? `${iconFor(item.kind)} ${label} · ${this.activeIndex + 1}/${this.items.length}`
        : `${iconFor(item.kind)} ${label}`;

    this.renderCarousel();
    this.options.onReconnectStateChange?.(this.hasPendingReconnect());
  }

  private renderCarousel(): void {
    const count = this.items.length;
    if (count <= 1) {
      this.els.carouselBar.hidden = true;
      return;
    }

    this.els.carouselBar.hidden = false;
    this.els.dotsWrap.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel-dot' + (i === this.activeIndex ? ' active' : '');
      dot.setAttribute('aria-label', t('carousel.goTo', { n: i + 1 }));
      dot.addEventListener('click', () => this.goTo(i));
      this.els.dotsWrap.appendChild(dot);
    }

    this.els.playPauseBtn.hidden = this.autoplayDisabled;
    this.els.playPauseBtn.innerHTML = this.isPlaying ? icons.pause : icons.play;
    const playLabel = this.isPlaying ? t('carousel.pause') : t('carousel.play');
    this.els.playPauseBtn.title = playLabel;
    this.els.playPauseBtn.setAttribute('aria-label', playLabel);
  }

  private goTo(index: number): void {
    if (this.items.length === 0) return;
    const clamped = clampSlotIndex(index, this.items.length);
    if (clamped === this.activeIndex) return;
    this.activeIndex = clamped;
    this.render();
    this.restartAutoplay();
    void this.persist();
  }

  /** Removes just the active slide, unlike `clearBtn` which drops the whole list. */
  private async removeCurrentSlide(): Promise<void> {
    if (this.items.length === 0) return;
    await this.options.onBeforeContentChange?.(this.items, this.activeIndex);
    const [removed] = this.items.splice(this.activeIndex, 1);
    if (!removed) return;
    this.cleanupItemStorage(removed);
    this.activeIndex = clampSlotIndex(this.activeIndex, this.items.length);
    this.render();
    this.restartAutoplay();
    void this.persist();
  }

  /**
   * A lightweight stand-in shown the instant a slide is known about (kind +
   * label from persisted metadata) but before its actual bytes have been
   * re-read — see `isUnhydrated`. Deliberately not the reconnect card: this
   * item isn't broken, it just hasn't loaded *yet*, so no action button.
   */
  private renderLoadingCard(item: ContentItem): void {
    const wrap = document.createElement('div');
    wrap.className = 'doc-card loading-card preview-media';

    const iconEl = document.createElement('div');
    iconEl.className = 'doc-icon';
    iconEl.textContent = iconFor(item.kind);

    const name = document.createElement('div');
    name.className = 'doc-name';
    name.textContent = item.label || t(`kind.${item.kind}`);

    const spinner = document.createElement('div');
    spinner.className = 'loading-spinner';

    wrap.appendChild(iconEl);
    wrap.appendChild(name);
    wrap.appendChild(spinner);
    this.els.preview.appendChild(wrap);
  }

  private renderReconnectCard(item: ContentItem): void {
    const wrap = document.createElement('div');
    wrap.className = 'doc-card preview-media';

    const iconEl = document.createElement('div');
    iconEl.className = 'doc-icon';
    iconEl.textContent = iconFor(item.kind);

    const name = document.createElement('div');
    name.className = 'doc-name';
    name.textContent = item.label || t('reconnect.defaultLabel');

    const hint = document.createElement('div');
    hint.className = 'doc-hint';
    hint.textContent = item.handle ? t('reconnect.hintHandle') : t('reconnect.hintSession');

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'doc-open';
    btn.textContent = item.handle ? t('reconnect.buttonHandle') : t('reconnect.buttonSession');
    btn.addEventListener('click', () => void this.reconnectFile(item));

    wrap.appendChild(iconEl);
    wrap.appendChild(name);
    wrap.appendChild(hint);
    wrap.appendChild(btn);
    this.els.preview.appendChild(wrap);
  }

  // --- Autoplay --------------------------------------------------------------

  /**
   * Schedules the advance to the next slide. For a video, that means letting
   * it actually play (attempting sound first, falling back to muted if the
   * browser's autoplay policy blocks it) and waiting for roughly one full
   * playthrough instead of the fixed `autoplayMs`, so a video slide isn't
   * skipped past unplayed. A video with looping turned on is left alone —
   * looping is a deliberate "stay here" choice for that slide.
   */
  private startAutoplay(): void {
    // Always clear whatever was previously scheduled first — otherwise a
    // stale fallback timer from the *previous* slide (armed alongside the
    // `ended` listener below) can still fire after `ended` already advanced
    // things, skipping an extra slide (and, with only two items, looping
    // right back onto the video it just left).
    this.stopAutoplay();
    if (this.autoplayDisabled || !this.isPlaying || this.items.length <= 1) return;

    const advance = () => {
      this.activeIndex = nextIndex(this.activeIndex, this.items.length);
      this.render();
      void this.persist();
      this.startAutoplay();
    };

    const item = this.items[this.activeIndex];
    const video = item?.kind === 'video' ? this.els.preview.querySelector('video') : null;

    if (!video) {
      this.autoplayTimer = setTimeout(advance, this.autoplayMs);
      return;
    }

    const tryPlay = () => {
      video.play().catch(() => {
        // Autoplay-with-sound was blocked — retry muted, which browsers
        // always allow.
        video.muted = true;
        void video.play().catch(() => {});
      });
    };
    tryPlay();

    if (video.loop) return;

    const onEnded = () => advance();
    video.addEventListener('ended', onEnded);
    this.videoAdvanceCleanup = () => video.removeEventListener('ended', onEnded);

    // Belt-and-suspenders: if `ended` never fires (a decode error, or
    // autoplay staying blocked), fall back to a timer sized to the video's
    // own duration instead of the slideshow's default interval.
    const scheduleFallback = () => {
      const ms = Number.isFinite(video.duration) && video.duration > 0 ? video.duration * 1000 + 300 : this.autoplayMs;
      this.autoplayTimer = setTimeout(advance, ms);
    };
    if (video.readyState >= 1) {
      scheduleFallback();
    } else {
      video.addEventListener('loadedmetadata', scheduleFallback, { once: true });
    }
  }

  private stopAutoplay(): void {
    if (this.autoplayTimer) {
      clearTimeout(this.autoplayTimer);
      this.autoplayTimer = null;
    }
    this.videoAdvanceCleanup?.();
    this.videoAdvanceCleanup = null;
  }

  private restartAutoplay(): void {
    this.stopAutoplay();
    this.startAutoplay();
  }

  private togglePlay(): void {
    if (this.autoplayDisabled) return;
    this.isPlaying = !this.isPlaying;
    this.renderCarousel();
    this.restartAutoplay();
  }

  // --- Insert flow -------------------------------------------------------

  private async insertLink(item: ContentItem | null): Promise<void> {
    if (!item) {
      this.showError(t('error.unrecognized'));
      return;
    }
    await this.commitItem(item);
  }

  private async ingestFileHandle(handle: FileSystemFileHandle): Promise<void> {
    try {
      const file = await handle.getFile();
      const { kind, label } = classifyFile(file);
      const key = makeKey();
      await saveHandle(key, handle);
      if (kind === 'text') {
        const text = await this.readText(file);
        await this.commitItem({ kind, label, text, ref: { type: 'handle', key } });
      } else {
        const src = URL.createObjectURL(file);
        await this.commitItem({ kind, label, src, ref: { type: 'handle', key } });
      }
    } catch {
      this.showError(t('error.readFailed'));
    }
  }

  /**
   * Entry point for any file with no FileSystemFileHandle to fall back on —
   * a Ctrl+V-pasted file, or a drop that doesn't yield one (Firefox, or any
   * source that just doesn't support it). Up to `BLOB_SIZE_LIMIT`, the
   * file's own bytes are stored in IndexedDB (`ref: { type: 'blob' }`) so it
   * survives a reload with nothing further needed; above that, falls back
   * to the previous behavior — a session-only item that needs a manual
   * "choose file again" after reload (`ref: { type: 'session' }`), since
   * copying an arbitrarily large file's bytes into extension storage isn't
   * something to do unconditionally.
   */
  private async ingestSessionFile(file: File): Promise<void> {
    const { kind, label } = classifyFile(file);

    if (file.size <= BLOB_SIZE_LIMIT) {
      const key = makeKey();
      await saveBlob(key, file);
      if (kind === 'text') {
        const text = await this.readText(file);
        await this.commitItem({ kind, label, text, ref: { type: 'blob', key } });
        return;
      }
      const src = URL.createObjectURL(file);
      await this.commitItem({ kind, label, src, ref: { type: 'blob', key } });
      return;
    }

    if (kind === 'text') {
      const text = await this.readText(file);
      await this.commitItem({ kind, label, text, ref: { type: 'session' } });
      return;
    }
    const src = URL.createObjectURL(file);
    await this.commitItem({ kind, label, src, ref: { type: 'session' } });
  }

  private async readText(file: File): Promise<string> {
    const mod = getModule('text');
    return (await mod?.readText?.(file)) ?? (await file.text());
  }

  private async pickFile(): Promise<void> {
    if (supportsFSAccess) {
      try {
        const handles = await window.showOpenFilePicker({ multiple: true });
        for (const handle of handles) {
          await this.ingestFileHandle(handle);
        }
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        // Fall through to the classic input as a resilient fallback.
      }
    }
    this.els.fileInput.click();
  }

  /**
   * Reconnects the clicked slide, plus every *other* slide in this panel
   * that's also waiting on a re-granted handle permission — not just the
   * one whose card was clicked. A browser restart (or the OS/browser
   * revoking access after the tab was backgrounded) typically flags every
   * handle-backed slide as `needsReselect` at once, and reconnecting them
   * one at a time meant paging through the whole carousel and clicking
   * "Reconnect" on each in turn. `requestPermission()` still needs a user
   * gesture — it can't be triggered with no click at all — but nothing
   * stops that one gesture from covering every pending handle in a single
   * pass, so this click is effectively the only one needed.
   */
  private async reconnectFile(item: ContentItem): Promise<void> {
    if (item.handle) {
      await this.reconnectAllHandles();
      // Everything else in the batch is done; if *this* particular slide's
      // permission was denied (or its own request errored) while others
      // succeeded, it's still flagged — fall through to letting the user
      // pick a fresh file for just this one.
      const stillPending = this.items.some((i) => i.ref === item.ref && i.needsReselect);
      if (!stillPending) return;
    }
    await this.pickFile();
  }

  /**
   * Requests permission for every slide in this panel still flagged
   * `needsReselect` with a stored handle. Public so the app-level "Reconnect
   * all" affordance (shown next to the settings gear once *any* panel has a
   * pending handle) can call it directly, in addition to `reconnectFile`
   * calling it for a single card's click. See `reconnectFile`.
   *
   * Deliberately sequential, not `Promise.all` — most browsers only show one
   * File System Access permission prompt at a time, so firing several
   * `requestPermission()` calls concurrently from one click let only the
   * first actually resolve and left the rest hanging or silently denied.
   * Awaiting each one in turn instead shows its prompt (if the browser
   * still needs one — a previous "Allow on every visit" answer skips it)
   * one after another, all from the same original click.
   */
  async reconnectAllHandles(): Promise<void> {
    const pending = this.items.filter(
      (candidate): candidate is ContentItem & { handle: FileSystemFileHandle } =>
        !!candidate.needsReselect && !!candidate.handle,
    );
    if (pending.length === 0) return;

    for (const candidate of pending) {
      try {
        const permission = await candidate.handle.requestPermission({ mode: 'read' });
        if (permission !== 'granted') continue;
        const file = await candidate.handle.getFile();
        const resolved =
          candidate.kind === 'text'
            ? { ...candidate, text: await this.readText(file), needsReselect: false, handle: undefined }
            : { ...candidate, src: URL.createObjectURL(file), needsReselect: false, handle: undefined };
        const index = this.items.indexOf(candidate);
        if (index !== -1) this.items[index] = resolved;
      } catch {
        // Leave this one flagged — its own card's button still works individually.
      }
    }
    this.render();
  }

  /** Whether any slide in this panel is waiting on a re-granted handle permission — drives the app-level "Reconnect all" affordance. */
  hasPendingReconnect(): boolean {
    return this.items.some((item) => !!item.needsReselect && !!item.handle);
  }

  /**
   * Read-only snapshot of this panel's current items + active index —
   * "this window, as it is right now". Used by the Presets feature to
   * capture what to save; doesn't touch anything, so the live panel keeps
   * going exactly as before. The caller (`core/presets.ts#savePreset`) is
   * responsible for duplicating any handle/blob refs before persisting —
   * this panel's own copies stay exactly where they are.
   */
  getSnapshot(): { items: ContentItem[]; activeIndex: number } {
    return { items: this.items, activeIndex: this.activeIndex };
  }

  /**
   * Fully replaces this panel's content with `items`/`activeIndex` — used
   * when opening a preset into this window. `items` must already be
   * hydrated (ready to render immediately — see
   * `core/presets.ts#openPresetItems`), and must already own independent
   * handle/blob copies, since whatever this panel previously held is
   * released right here, exactly like the Clear button.
   */
  async replaceAll(items: ContentItem[], activeIndex: number): Promise<void> {
    this.showError('');
    this.items.forEach((item) => this.cleanupItemStorage(item));
    this.items = items;
    this.activeIndex = clampSlotIndex(activeIndex, items.length);
    this.render();
    this.restartAutoplay();
    try {
      await this.persist();
    } catch {
      this.showError(t('error.saveFailed'));
    }
  }

  /**
   * A real, currently-mounted element to anchor a first-run tour step on
   * (see `ui/onboarding.ts`). Both targets are visible even on a brand-new,
   * empty panel — `insert-controls`/`form` shows whenever the panel has no
   * content yet, and `dropzone` is the whole click-or-drop area including
   * the empty-state hint — unlike, say, the "+ Add new" button, which only
   * appears once a panel already has content.
   */
  getTourTarget(kind: 'input' | 'drop'): HTMLElement {
    return kind === 'input' ? this.els.form : this.els.dropzone;
  }

  // --- Event wiring --------------------------------------------------------

  private bindEvents(): void {
    this.els.form.addEventListener('submit', (e) => {
      e.preventDefault();
      const value = this.els.input.value;
      if (!value.trim()) return;
      this.els.input.value = '';
      void this.insertLink(resolveInput(value));
    });

    this.els.fileInput.addEventListener('change', () => {
      const files = Array.from(this.els.fileInput.files ?? []);
      files.forEach((file) => void this.ingestSessionFile(file));
      this.els.fileInput.value = '';
    });

    this.els.addNewBtn.addEventListener('click', () => {
      this.setReplacing(false);
      this.setControlsOpen(true);
    });
    this.els.replaceBtn.addEventListener('click', () => {
      // Doubles as the form's close/cancel control whenever it's already
      // open — for either flow, add-new included — rather than only ever
      // opening it in replace mode. See `setControlsOpen`.
      if (this.controlsOpen) {
        this.setReplacing(false);
        this.setControlsOpen(false);
      } else {
        this.setReplacing(true);
        this.setControlsOpen(true);
      }
    });
    this.els.removeSlideBtn.addEventListener('click', () => void this.removeCurrentSlide());

    // Clicking the empty state opens the file picker — this is now the only
    // way to browse for a file, since there's no separate upload button.
    this.els.emptyState.addEventListener('click', () => void this.pickFile());

    this.els.prevBtn.addEventListener('click', () => this.goTo(prevIndex(this.activeIndex, this.items.length)));
    this.els.nextBtn.addEventListener('click', () => this.goTo(nextIndex(this.activeIndex, this.items.length)));
    this.els.playPauseBtn.addEventListener('click', () => this.togglePlay());

    this.els.clearBtn.addEventListener('click', () => {
      if (this.items.length === 0) return;
      void (async () => {
        this.showError('');
        await this.options.onBeforeContentChange?.(this.items, this.activeIndex);
        this.items.forEach((item) => this.cleanupItemStorage(item));
        this.items = [];
        this.activeIndex = 0;
        this.stopAutoplay();
        void this.persist();
        this.render();
      })();
    });

    this.els.input.addEventListener('paste', () => {
      setTimeout(() => {
        const value = this.els.input.value.trim();
        if (value.startsWith('<iframe') || /^https?:\/\//i.test(value)) {
          this.els.input.value = '';
          void this.insertLink(resolveInput(value));
        }
      }, 0);
    });

    // Ctrl+V anywhere in this slot — not just while the text field is
    // focused — should work: an image copied from elsewhere, a file copied
    // from a file manager, or a plain link/iframe snippet.
    this.root.addEventListener('paste', (e) => {
      void this.handlePasteEvent(e);
    });

    this.setupDragAndDrop();
    this.setupIdleNav();
  }

  /**
   * Hides the carousel's navigation controls (prev/next, dots, play/pause)
   * once the cursor has been off this panel, or motionless over it, for a
   * moment — same idea as a video player's auto-hiding scrubber. Shown
   * again immediately on any mouse movement or re-entry. Doesn't touch the
   * footer (replace/remove/clear) or the "+ Add new" overlay — those are
   * editing actions, not navigation, and stay put.
   */
  private setupIdleNav(): void {
    const reveal = () => {
      if (this.keepNavVisible) return;
      this.els.carouselBar.classList.remove('nav-idle');
      if (this.navIdleTimer) clearTimeout(this.navIdleTimer);
      this.navIdleTimer = setTimeout(() => {
        this.els.carouselBar.classList.add('nav-idle');
      }, Panel.NAV_IDLE_MS);
    };
    const hideNow = () => {
      if (this.keepNavVisible) return;
      if (this.navIdleTimer) clearTimeout(this.navIdleTimer);
      this.navIdleTimer = null;
      this.els.carouselBar.classList.add('nav-idle');
    };

    this.root.addEventListener('mousemove', reveal);
    this.root.addEventListener('mouseenter', reveal);
    this.root.addEventListener('mouseleave', hideNow);
    // Start hidden: nothing has moved the mouse over this panel yet, and a
    // freshly opened popup/sidebar isn't "idle" so much as just-opened —
    // but the very first movement (including the one that got the user
    // here) reveals it right away via the listener above.
    hideNow();
  }

  private async handlePasteEvent(e: ClipboardEvent): Promise<void> {
    const dt = e.clipboardData;
    if (!dt) return;

    const files = Array.from(dt.files ?? []);
    if (files.length > 0) {
      e.preventDefault();
      for (const file of files) await this.ingestSessionFile(file);
      return;
    }

    if (dt.items.length > 0) {
      const fileItems = Array.from(dt.items).filter((item) => item.kind === 'file');
      if (fileItems.length > 0) {
        e.preventDefault();
        for (const item of fileItems) {
          const file = item.getAsFile();
          if (file) await this.ingestSessionFile(file);
        }
        return;
      }
    }

    if (e.target === this.els.input) return;

    const text = (dt.getData('text/uri-list') || dt.getData('text/plain') || '').trim();
    if (text && (text.startsWith('<iframe') || /^https?:\/\//i.test(text))) {
      e.preventDefault();
      await this.insertLink(resolveInput(text));
    }
  }

  private setupDragAndDrop(): void {
    const dz = this.els.dropzone;
    ['dragenter', 'dragover'].forEach((evt) => {
      dz.addEventListener(evt, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dz.classList.add('drag-active');
      });
    });
    ['dragleave', 'drop'].forEach((evt) => {
      dz.addEventListener(evt, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dz.classList.remove('drag-active');
      });
    });

    dz.addEventListener('drop', (e) => {
      void this.handleDropEvent(e as DragEvent);
    });
  }

  /** Ingests every file (and, failing that, every link) in a single drop — this is how a slot becomes a multi-item slideshow. */
  private async handleDropEvent(event: DragEvent): Promise<void> {
    const dt = event.dataTransfer;
    if (!dt) return;

    // `DataTransferItem`s (and calling `.getAsFile()` on one) are only
    // reliably readable *synchronously*, during this event's own dispatch —
    // once the handler crosses an `await`, later items can start returning
    // nothing even though the drop genuinely contained them. The previous
    // version awaited each item's `getAsFileSystemHandle()` and then fully
    // ingested it (disk read + IndexedDB save + persist) before moving to
    // the next item, which crossed that boundary between every file — so
    // dropping several files at once silently kept only the first. Fixed by
    // reading every item (both `getAsFile()` and kicking off
    // `getAsFileSystemHandle()`) in one synchronous pass up front, and only
    // awaiting anything once all of them have already been captured.
    type Captured = { handle: FileSystemFileHandle } | { file: File };

    if (dt.items && dt.items.length > 0) {
      const captures: Array<Promise<Captured | null>> = [];
      for (const item of Array.from(dt.items)) {
        if (item.kind !== 'file') continue;

        // Must happen right here, before any `await` — see comment above.
        const file = item.getAsFile();

        const getAsFileSystemHandle = (
          item as DataTransferItem & { getAsFileSystemHandle?: () => Promise<FileSystemHandle> }
        ).getAsFileSystemHandle;

        if (typeof getAsFileSystemHandle === 'function') {
          captures.push(
            getAsFileSystemHandle.call(item).then(
              (handle): Captured | null => {
                if (handle && handle.kind === 'file') return { handle: handle as FileSystemFileHandle };
                return file ? { file } : null;
              },
              (): Captured | null => (file ? { file } : null),
            ),
          );
        } else if (file) {
          captures.push(Promise.resolve({ file }));
        }
      }

      if (captures.length > 0) {
        const resolved = await Promise.all(captures);
        for (const capture of resolved) {
          if (!capture) continue;
          if ('handle' in capture) await this.ingestFileHandle(capture.handle);
          else await this.ingestSessionFile(capture.file);
        }
        return;
      }
    }

    if (dt.files && dt.files.length > 0) {
      for (const file of Array.from(dt.files)) {
        await this.ingestSessionFile(file);
      }
      return;
    }

    const uriList = dt.getData('text/uri-list');
    const text = dt.getData('text/html') || dt.getData('text/plain') || uriList;
    if (text) {
      await this.insertLink(resolveInput(text));
    }
  }
}
