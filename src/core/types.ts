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
  | { type: 'session' }; // bytes only ever existed for this page's lifetime (Firefox fallback)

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

export type Theme = 'light' | 'dark';
export type WindowLayout = 1 | 2;

export interface Settings {
  theme: Theme;
  language: Language;
  windowLayout: WindowLayout;
  /** Fraction (0..1) of the split height given to the top slot, when windowLayout === 2. */
  splitRatio: number;
  /** Seconds a slide stays on screen before a multi-item slideshow auto-advances (1-30). */
  autoplaySeconds: number;
}

export const DEFAULT_SETTINGS: Settings = {
  theme: 'dark',
  language: 'en',
  windowLayout: 1,
  splitRatio: 0.5,
  autoplaySeconds: 5,
};

/** Valid range for `Settings.autoplaySeconds` — enforced by the settings-panel `<select>`. */
export const AUTOPLAY_SECONDS_MIN = 1;
export const AUTOPLAY_SECONDS_MAX = 30;
