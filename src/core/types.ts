/**
 * Shared vocabulary for the whole extension. Everything else (modules,
 * panels, storage, settings) is written against these types so a new
 * content type only ever needs a new module (see `core/modules/`) rather
 * than changes scattered across the codebase.
 */

/** The set of supported UI languages lives in `i18n/languages.ts` (one array drives both the type and the settings picker). */
import type { Language } from '@/i18n/languages';
export type { Language };

/** Discriminant for the kind of content currently inserted in a slot. */
export type ContentKind = 'image' | 'video' | 'audio' | 'text' | 'doc' | 'iframe';

/** How the bytes behind a `src`/`text` value can be restored later. */
export type ContentRef =
  | { type: 'handle'; key: string } // FileSystemFileHandle stored in IndexedDB (Chromium)
  | { type: 'blob'; key: string } // the file's own bytes stored as a Blob in IndexedDB — see BLOB_SIZE_LIMIT in platform/fileStore.ts
  | { type: 'session' }; // bytes only ever existed for this page's lifetime (file too large for `blob`, or no handle on a browser/drop that doesn't support one)

/**
 * A single inserted item. `src`/`text`/`handle` are session-only fields:
 * they're stripped before persisting (see `platform/storage.ts`) and
 * recomputed by `hydrate()` on load.
 */
export interface ContentItem {
  kind: ContentKind;
  label?: string;
  src?: string;
  text?: string;
  /** Video-only: whether playback should loop. */
  loop?: boolean;
  /** Image-only: last zoom/pan state, so switching slides and coming back keeps it. */
  zoom?: { scale: number; x: number; y: number };
  ref?: ContentRef;
  needsReselect?: boolean;
  handle?: FileSystemFileHandle;
}

/** Everything a module's `render` needs besides the item itself. */
export interface RenderContext {
  /** Read-only view of the current settings (theme/lang/layout). */
  locale: (key: string, vars?: Record<string, string | number>) => string;
  /** Called by a module when it changes the item in a way worth persisting (e.g. toggling loop). */
  onUpdate: (patch: Partial<ContentItem>) => void;
}

/**
 * A content-type plugin. Implement the pieces that apply (a module doesn't
 * need to handle both URLs and files) and register it with `registerModule`
 * — the registry and every panel automatically pick it up.
 */
export interface EmbedModule {
  /** Unique, stable id — also used as the default i18n icon/label key. */
  kind: ContentKind;
  /** Emoji/icon shown in the preview label. */
  icon: string;
  /** Lower number = checked first. Default 100. */
  priority?: number;

  /** Does this module recognize a pasted/dropped URL (or bare filename-like string)? */
  matchUrl?(value: string): boolean;
  /** Build a content item from a URL already matched by `matchUrl`. */
  fromUrl?(value: string): ContentItem;

  /** Does this module recognize a File (by MIME type or extension)? */
  matchFile?(file: File): boolean;
  /** Build the metadata half of a content item from a File (no bytes read for binary kinds). */
  fromFile?(file: File): { kind: ContentKind; label: string };
  /** For text-like kinds: read the actual text to preview (may truncate). */
  readText?(file: File): Promise<string>;

  /** Mount a preview of `item` into `container`. Return an optional cleanup function. */
  render(container: HTMLElement, item: ContentItem, ctx: RenderContext): void | (() => void);
}

/**
 * What one insertion window (`Panel`) persists: the list of items dropped/
 * pasted into it (rendered as a carousel when there's more than one) plus
 * which one is currently showing.
 */
export interface SlotState {
  items: ContentItem[];
  activeIndex: number;
}

export const EMPTY_SLOT_STATE: SlotState = { items: [], activeIndex: 0 };

/**
 * A named, user-saved snapshot of one window's content (see `ui/presets.ts`)
 * — "save this area as it is now, open it again later with one click".
 * `items` is already in persisted shape (see `core/persistence.ts#toPersisted`)
 * and owns independent copies of any handle/blob refs (see `duplicateItemRefs`)
 * so editing or clearing the live window that it was saved from, or deleting
 * the preset later, never affects the other.
 */
export interface Preset {
  id: string;
  name: string;
  createdAt: number;
  items: ContentItem[];
  activeIndex: number;
}

export type Theme = 'light' | 'dark';
export type WindowLayout = 1 | 2;
/** UI text scale — see `--text-scale` in `styles/theme.css`, applied to every explicit font-size in the stylesheet. */
export type TextSize = 'normal' | 'large' | 'xlarge';

export interface Settings {
  theme: Theme;
  language: Language;
  windowLayout: WindowLayout;
  /** Fraction (0..1) of the split height given to the top slot, when windowLayout === 2. */
  splitRatio: number;
  /** Seconds a slide stays on screen before a multi-item slideshow auto-advances (1-30). */
  autoplaySeconds: number;

  // --- Accessibility ---
  /** Disables CSS transitions/animations app-wide, on top of whatever the OS-level `prefers-reduced-motion` already does — see `data-reduce-motion` in `styles/theme.css`. */
  reduceMotion: boolean;
  /** Stronger color contrast and bolder borders/focus rings, layered on top of the light/dark theme rather than replacing it — see `data-high-contrast` in `styles/theme.css`. */
  highContrast: boolean;
  /** Scales every piece of UI text up — see `TextSize`. */
  textSize: TextSize;
  /** Keeps the slideshow's prev/next/dots/play-pause row always visible instead of auto-hiding on mouse idle (see `setupIdleNav` in `ui/panel.ts`) — useful for anyone who navigates by keyboard or screen reader rather than mouse movement. */
  keepNavVisible: boolean;
  /** Stops a multi-item slideshow from ever auto-advancing on its own — only manual prev/next/dots. Addresses WCAG 2.2.2 (content that moves/auto-updates needs a way to turn it off). */
  disableAutoplay: boolean;
  /**
   * Whether the first-run accessibility setup + window tour (`ui/onboarding.ts`) has
   * already been shown. Deliberately *not* part of `DEFAULT_SETTINGS` semantics alone —
   * see the first-run detection in `settings/settings.ts#loadSettings`, which only
   * defaults this to `false` when there was no settings record at all (a brand-new
   * install), not merely because this one field happens to be missing (an existing
   * user upgrading to a version that added it).
   */
  onboardingDone: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  theme: 'dark',
  language: 'en',
  windowLayout: 1,
  splitRatio: 0.5,
  autoplaySeconds: 5,
  reduceMotion: false,
  highContrast: false,
  textSize: 'normal',
  keepNavVisible: false,
  disableAutoplay: false,
  onboardingDone: false,
};

/** Valid range for `Settings.autoplaySeconds` — enforced by the settings-panel `<select>`. */
export const AUTOPLAY_SECONDS_MIN = 1;
export const AUTOPLAY_SECONDS_MAX = 30;
