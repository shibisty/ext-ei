# Embed Inserter

[![Patreon](https://c5.patreon.com/external/logo/become_a_patron_button.png)](https://www.patreon.com/cw/shibisty)

A browser extension for quickly inserting and previewing content in a side
panel/sidebar: images, video, audio, documents, `<iframe>` embeds, and plain
links. Paste a link, paste `<iframe>` code, or drag/click to choose one or
more files — the extension detects the type and shows the right preview.
Drop several files (or paste several links) into the same window and they
become a small slideshow: auto-advancing, pausable, with manual prev/next/dot
navigation. Works as a toolbar popup and as a resizable side panel (Chrome) /
sidebar (Firefox), with an optional split view that shows two independent
insertion windows (top and bottom) at once.

Built with **TypeScript** and **Vite**, tested with **Vitest**, and ships
separate builds for **Chrome/Edge/Brave** and **Firefox** from one codebase.

## Screenshots

| | |
| --- | --- |
| ![Paste a link, paste `<iframe>` code, or drop a file to preview it instantly](docs/screenshots/01-empty-state.png) | ![A multi-item slideshow with auto-advance, play/pause, and prev/next/dot controls](docs/screenshots/02-slideshow.png) |
| Paste a link, paste `<iframe>` code, or drop a file — it previews instantly. | Drop several files or links at once and they become an auto-advancing slideshow. |
| ![Split view showing two independent insertion windows stacked vertically](docs/screenshots/03-split-view.png) | ![The Settings tab's Accessibility section: reduce motion, high contrast, text size, always-visible controls, disable auto-advance](docs/screenshots/04-settings-accessibility.png) |
| Split view holds two independent windows at once, resizable by the handle between them. | **Accessibility settings** — reduce motion, high contrast, text size, always-visible slideshow controls, and disabling auto-advance, all in Settings. |
| ![The first-run onboarding screen offering accessibility setup before anything else](docs/screenshots/05-onboarding-welcome.png) | ![The first-run onboarding tour spotlighting the paste-and-drop area](docs/screenshots/06-onboarding-tour.png) |
| On first install, these same accessibility options are offered up front, before anything else. | A short, skippable spotlight tour then walks through the paste/drop area, the slideshow, and the settings gear. Replayable any time from Settings. |

## Migrating from the old plain-JS version

This is a from-scratch rewrite of the original flat-file extension (`app.js`,
`background.js`, `lib/*.js`, `manifest.json`, `manifest.firefox.json`,
`popup.html`, `sidebar.html`, `styles.css` at the project root). Those files
are no longer used — the extension is now built from `src/` via Vite (see
[Development](#development)) — and can be deleted once you've confirmed the
new build works for you. `icons/` is unchanged and still used as-is. There is
also a leftover nested `embed-inserter/` subfolder from an earlier version of
this project sitting alongside these files; it isn't referenced by anything
here either and is safe to remove.

## Features

- **Auto-detection** for pasted links and dropped/chosen files: images, video, audio, text/code files, documents (including inline PDF preview), and `<iframe>` snippets. YouTube and Vimeo links are automatically normalized to their embeddable form; direct image/video/audio links are detected by extension.
- **Click or drag to choose a file** — there's no separate "Upload file" button; the whole drop area is the target, so clicking anywhere in it opens the file picker, and dragging a file over it works the same way it always did.
- **Multi-item slideshow** — drop or paste several files/links into the same window at once (or add more later with the small **+ Add new** button floating over the preview) and they turn into a slideshow: auto-advancing every few seconds (adjustable — see **Settings tab** below), with a play/pause button and prev/next/dot controls to browse manually. Dropping several files together is a single drop, not one-at-a-time: all of them are picked up and added, not just the first. A video slide plays itself through (with sound, falling back to muted only if the browser's autoplay policy blocks it) before the slideshow moves on, rather than being skipped past unplayed; a video with its loop toggle on is left playing on that slide instead of auto-advancing. A single item just shows normally, with no slideshow controls. The prev/next/dots/play-pause row auto-hides — like a video player's scrubber — once the cursor is off the window or hasn't moved over it for a moment, and reappears instantly on any movement; the footer (replace/remove/clear) and the "+ Add new" button are unaffected and always stay put.
- **Edit an individual slide** — two small buttons in the footer of any inserted item let you **replace** just the active slide's content (pencil icon — opens the same paste-link/drop-file form, but swaps the current slide in place instead of adding a new one) or **remove** just the active slide (trash icon, shown only once there's more than one slide, so a slideshow never gets emptied down to nothing by accident). The pencil button is also the only way to close that form once it's open, however it got opened — clicking it again (it turns into an ✕ while open) cancels a replace-in-progress, or backs out of the "add new" form the same way. Both the replace/close pair leave every other slide untouched.
- **Video loop toggle** — a small button on top of any inserted video toggles looping on/off; the choice is remembered with that item.
- **Image zoom & pan** — scroll to zoom (centered on the cursor), drag to pan, double-click to reset. The zoom level and pan position are remembered per image, so switching to another slide and back (or reopening later) doesn't reset it.
- **Split view** — show one insertion window, or two (top and bottom), each with its own paste field, drop/click area, and preview, so you can hold two things (or two slideshows) at once. The boundary between them is a drop handle you can drag to resize (also adjustable with the arrow keys for accessibility). Toggled from its own quick-access icon next to the settings gear (not buried in the settings tab), and switching back and forth never loses whatever either window had — including a pasted file with no on-disk handle to re-read, now that it's backed by the IndexedDB blob store described in **Storage model** below.
- **Presets** — save a window's current content (its slide list and which one is active) as a named preset from its own icon next to the gear, and bring it back later with one click. The list is unlimited and presets can be renamed or deleted; opening one fully replaces the target window's content, and in split view you're asked which window (top or bottom) each save/open applies to. Presets are fully independent of the window they were saved from — clearing or replacing that window afterward, or deleting the preset later, never affects the other.
- **Undo/redo (Ctrl+Z / Ctrl+Y)** — one shared history across both windows, so Ctrl+Z always undoes whichever window's content changed most recently (insert, replace, remove-slide, Clear, or opening a preset), and Ctrl+Y (or Ctrl+Shift+Z) brings it forward again. Settings changes are never part of this history. Left alone while typing in a text field, so the browser's own native undo still works there.
- **The icon row auto-hides** — the settings/presets/split-view/reconnect-all icons tucked in the top-right corner fade out after a moment of no mouse or keyboard activity (reclaiming the small strip of space reserved for them), and reappear instantly on movement, a click, or keyboard focus landing on one of them. Suppressed by the **always show slideshow controls** accessibility setting and during the first-run tour.
- **Settings tab** — light/dark theme, **54 UI languages** (see below), the slideshow's auto-advance speed (1-30 seconds per slide), and an **Accessibility** section (see below). Every setting is a full-width dropdown. Changes apply immediately and stay in sync across every open popup/sidebar. (How many windows to show lives in its own quick-access icon instead — see **Split view** above.)
- **Accessibility settings** — **reduce motion** (disables CSS transitions/animations app-wide, on top of whatever the OS already does), **high contrast** (stronger colors and bolder borders/focus rings, layered on the light/dark theme rather than replacing it), **text size** (normal/large/extra large, scales every piece of UI text), **always show slideshow controls** (keeps the prev/next/dots/play-pause row visible instead of auto-hiding — useful for keyboard/screen-reader navigation), and **stop slides from auto-advancing** (manual prev/next/dots only, addressing WCAG 2.2.2). Every interactive element also has a visible focus ring, strengthened further under high contrast.
- **First-run onboarding** — a brand-new install shows the accessibility settings above *before* anything else, then a short, skippable spotlight tour of the paste/drop area, the multi-item slideshow, and the settings gear. Existing users upgrading to a version that adds this never see it unprompted; anyone can replay it any time via **Replay welcome tour** in the settings tab.
- **Reconnect all** — a button next to the settings gear, shown only while some slide is waiting on a re-granted local-file permission (see **Storage model** below), reconnects every such slide across both windows (in split view) with one click instead of paging through the whole carousel and clicking "Reconnect" on each slide individually.
- **Right-to-left layout** — Arabic, Hebrew, and Persian automatically flip the whole interface to RTL (mirrored layout via CSS logical properties, `<html dir="rtl">`), including form fields, buttons, and overlay positions. Carousel prev/next and play/pause icons deliberately keep their normal orientation even in RTL, since they express playback direction rather than reading direction.
- **Works as a popup or a side panel/sidebar**, and remembers what you last inserted (in each window) between opens. Reopening with a previously-inserted local file shows a lightweight loading placeholder (icon, label, spinner) the instant the window opens, rather than a blank panel while that file's bytes are re-read from disk — the real preview swaps in as soon as it's ready.
- **No practical file-size limit for most files** — `chrome.storage.local` itself only ever holds small metadata (kind, filename, and a reference), never file bytes; a file with a reusable on-disk handle is simply re-read on demand. A Ctrl+V-pasted file, or any drop with no handle to fall back on, is the one exception: its bytes are copied into IndexedDB up to a 15 MB cap so it survives a reload, and above that it falls back to a session-only "choose file again" prompt instead. See [Storage model](#storage-model) below.
- **Cross-browser**: one codebase builds a Chrome/Edge/Brave (Manifest V3, side panel) version and a Firefox (Manifest V3, sidebar) version.

### Supported languages

Arabic, Amharic, Bulgarian, Bengali, Catalan, Czech, Danish, German, Greek,
English, English (UK), English (US), Spanish, Spanish (Latin America),
Estonian, Persian, Finnish, Filipino, French, Gujarati, Hebrew, Hindi,
Croatian, Hungarian, Indonesian, Italian, Japanese, Kannada, Korean,
Lithuanian, Latvian, Malayalam, Marathi, Malay, Dutch, Norwegian, Polish,
Portuguese (Brazil), Portuguese (Portugal), Romanian, Russian, Slovak,
Slovenian, Serbian, Swedish, Swahili, Tamil, Telugu, Thai, Turkish,
Ukrainian, Vietnamese, Chinese (Simplified), Chinese (Traditional) — the same
54-locale set Chrome Web Store listings support. Arabic, Hebrew, and Persian
also switch the interface to RTL automatically.

## Supported formats and types

| Content type | Detected from a pasted/dropped **URL** | Detected from an **uploaded/dropped file** | Preview |
| --- | --- | --- | --- |
| Image | `.jpg` `.jpeg` `.png` `.gif` `.webp` `.svg` `.avif` `.bmp` `.ico` | any `image/*` MIME type, or the same extensions | `<img>` with scroll-to-zoom / drag-to-pan |
| Video | `.mp4` `.webm` `.ogv` `.ogg` `.mov` `.m4v` `.avi` `.mkv` | any `video/*` MIME type, or the same extensions | `<video>` with controls and a loop toggle |
| Audio | `.mp3` `.wav` `.ogg` `.oga` `.m4a` `.flac` `.aac` `.weba` | any `audio/*` MIME type, or the same extensions | `<audio>` with controls |
| Text / code | — (see note below) | any `text/*` MIME type, `application/json`, or extensions like `.txt` `.md` `.csv` `.tsv` `.json` `.log` `.yml` `.xml` `.ini` `.sh` `.js` `.ts` `.jsx` `.tsx` `.css` `.html` `.py` `.java` `.c` `.cpp` `.rb` `.go` `.rs` `.php` `.sql` and more | scrollable inline text preview (large files are truncated) |
| Document | `.pdf` `.doc(x)` `.xls(x)` `.ppt(x)` `.zip` `.rar` `.7z` `.tar` `.gz`, and the text extensions above | `application/pdf`, the same extensions, or anything not recognized by another type | inline viewer for PDF; a file card with an Open/Download button for everything else |
| `<iframe>` embed / link | an `<iframe ... src="...">` snippet, or **any other valid URL** (YouTube/Vimeo links are rewritten to their embeddable form first) | — | `<iframe>` |

Notes:

- A URL ending in a text/code extension (`.txt`, `.json`, etc.) is treated as a **document**, not an inline text preview — fetching arbitrary cross-origin text reliably (CORS, auth, etc.) isn't something a browser extension can guarantee, so it's offered as an open/download link instead. Uploading or dropping the same file *does* get the inline text preview, since its bytes are already local.
- Anything that isn't recognized as one of the specific types above, but is a valid URL, is inserted as an `<iframe>` — this is also what makes YouTube/Vimeo links and arbitrary embeddable pages work.
- Some sites block being framed (`X-Frame-Options` / `frame-ancestors`), so a handful of pasted links won't render inside the iframe preview. That's a restriction of the target site, not the extension.

## Storage model

`chrome.storage.local` only ever holds a small metadata record per window —
the list of items in that window's slideshow plus which one is active — never
any file's bytes. Each item in the list has just its kind, filename, loop
flag, and — for local files — a *reference*:

- **Pasted links / `<iframe>` snippets** — the URL string itself is the
  reference; nothing to convert.
- **Uploaded / dropped files (Chrome/Edge/Brave)** — the extension asks for a
  `FileSystemFileHandle` (via the native file picker, or the File System
  Access API on drag-and-drop) and stores *that reference* in IndexedDB, not
  the file's contents. Re-reading the file only happens on demand, right
  before rendering. Reopening the extension after the browser restarts may
  need one click to re-confirm read access (browsers periodically drop that
  permission) — you'll see a **Reconnect file** button in that case, and
  also the standalone **Reconnect all** button next to the settings gear
  (see **Features** above). Either one reconnects every local-file slide
  across both windows (in split view) that's waiting on this, not just the
  slide you're looking at — a browser restart typically drops every slide's
  permission at the same time, and only ever one slide's own reconnect card
  is on screen at once, so this saves paging through the whole carousel
  clicking it repeatedly. Slides are reconnected one at a time, not all at
  once in parallel: most browsers only show one File System Access
  permission prompt at a time, so firing several requests concurrently from
  one click let only the first actually resolve and left the rest hanging.
  A slide whose permission is specifically denied stays on its own
  reconnect prompt so it can still be fixed (or re-picked) individually.
  Re-confirming still needs that one click no matter what — browsers
  require a user gesture for it and won't allow it to happen with no
  interaction at all.
- **Ctrl+V-pasted files, and uploaded/dropped files with no
  `FileSystemFileHandle` to fall back on (Firefox, or any drop/paste source
  that just doesn't yield one)** — up to 15 MB, the file's own bytes are
  copied into IndexedDB as a `Blob` (`ref: { type: 'blob' }`), so it survives
  a reload with nothing further needed — no handle, no re-confirm click,
  no "choose file again." Opening a preset or undoing/redoing a change that
  touches one of these items duplicates its stored bytes under a fresh key
  first, so neither copy can end up corrupted or orphaned by the other's
  later edits or deletions. Above 15 MB, copying the bytes into extension
  storage unconditionally isn't something this does — those fall back to a
  **session-only** item (`ref: { type: 'session' }`) that needs one click on
  a **Choose file again** prompt after a reload, the same as before this
  blob tier existed.

**Presets** are stored the same way, under their own `chrome.storage.local`
key (`embedInserter:presets`) — each preset is a name plus the same
metadata-and-reference item list described above, not a copy of any file's
bytes beyond what the reference tiers above already store. Saving a preset
duplicates every handle/blob reference in the snapshot under a fresh key, so
later clearing or replacing the window it was saved from (or editing another
preset) can never corrupt or orphan it; deleting a preset releases its own
duplicated references in turn.

**Undo/redo** history is kept in memory only (two capped stacks, 50 entries
each, one for undo and one for redo) — it's never written to
`chrome.storage.local` and doesn't survive closing the extension. Every
pushed entry duplicates its references the same way presets do, and an
entry evicted off the end of a full stack (or cleared when a new action
replaces the redo stack) has its duplicated references released
immediately rather than left to leak.

## Install in Chrome / Edge / Brave (Chromium)

1. Build it (see [Development](#development) below) or use a pre-built `dist/chrome` folder.
2. Go to `chrome://extensions`.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select the `dist/chrome` folder.
5. Click the extension's icon to open the popup. To use the side panel instead, click the icon once to pin it, then use the side panel icon in the toolbar (or right-click the extension icon → "Open side panel").

## Install in Firefox

1. Build it (see [Development](#development) below) or use a pre-built `dist/firefox` folder.
2. Go to `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on…** and select `dist/firefox/manifest.json`.
4. Click the toolbar icon for the popup, or open the sidebar via **View → Sidebar → Embed Inserter** (or the sidebar toggle button, if you've added one to the toolbar).

> Temporary add-ons in Firefox are removed when the browser restarts. For a
> permanent install, upload the pre-built
> `dist/embed-inserter-firefox-v<version>.zip` (see [Publishing to the
> stores](#publishing-to-the-stores)) to
> [addons.mozilla.org](https://addons.mozilla.org/) as a self-distributed or
> listed add-on — no manual zipping needed.

## Development

Requires Node.js 18+ (Node 20/22 recommended).

```bash
npm install        # install dependencies
npm run dev         # watch-build the Chrome target into dist/chrome
npm run build        # build both dist/chrome and dist/firefox
npm run build:chrome  # build only the Chrome/Edge/Brave target
npm run build:firefox # build only the Firefox target
npm test              # run the Vitest suite once
npm run test:watch    # run tests in watch mode
npm run typecheck      # tsc --noEmit
```

Each build target gets its own `dist/<target>/` folder containing
`manifest.json`, `popup.html`, `sidebar.html`, `background.js`, the bundled
JS/CSS, and `icons/` — ready to load unpacked (Chromium) or as a temporary
add-on (Firefox). The two manifests live in `manifest/manifest.chrome.json`
and `manifest/manifest.firefox.json`; `vite.config.ts` copies the right one
into each build and stamps it with the version from `package.json`.

Every build also drops a store-ready zip next to the two folders —
`dist/embed-inserter-chrome-v<version>.zip` and
`dist/embed-inserter-firefox-v<version>.zip` — built straight from that
same `dist/<target>/` output. See [Publishing to the
stores](#publishing-to-the-stores) below for what to do with them.

## Publishing to the stores

`npm run build` (and each of `build:chrome`/`build:firefox` on its own)
packages a zip for its target right after building, via the
`extensionAssets` Vite plugin in `vite.config.ts`:

- `dist/embed-inserter-chrome-v<version>.zip`
- `dist/embed-inserter-firefox-v<version>.zip`

Both are zipped from `dist/<target>/`'s *contents* — `manifest.json` sits at
the zip's root, not inside a wrapper folder, which is what the Chrome Web
Store dashboard and addons.mozilla.org both require. `.map` source-map files
are left out of the zip (they're only useful for local debugging against
the unpacked `dist/<target>/` folder); everything else — HTML, JS, CSS,
icons, manifest — is included as-is. The version number always comes from
`package.json`, so bump that before a release build and the zip names and
the manifests inside both update together.

To publish:

1. Bump `"version"` in `package.json`.
2. `npm run build`.
3. Upload `dist/embed-inserter-chrome-v<version>.zip` as a new package
   version in the [Chrome Web Store Developer
   Dashboard](https://chrome.google.com/webstore/devconsole).
4. Upload `dist/embed-inserter-firefox-v<version>.zip` as a new version on
   [addons.mozilla.org](https://addons.mozilla.org/) (self-distributed or
   listed). AMO's automated review may ask for a source zip if it can't
   verify the build from a minified bundle alone — `npm pack` or a plain
   `git archive` of the repository (excluding `node_modules/` and `dist/`)
   works for that.

## Architecture

The codebase is split into four layers, designed so that **adding a new
content type never requires touching more than one new file**:

```
src/
├── core/                 Framework-agnostic logic — no DOM, no browser APIs
│   ├── types.ts           Shared vocabulary: ContentItem, EmbedModule, Settings, ...
│   ├── registry.ts         The module registry: resolveInput, classifyFile, renderItem
│   ├── persistence.ts       toPersisted(List) / hydrate(List) / normalizeSlotState — strip & restore session-only fields, migrate old storage shape; duplicateItemRefs/cleanupItemRefs/prepareSnapshotForWindow — the duplicate-on-snapshot-boundary helpers presets and undo/redo both build on
│   ├── presets.ts            Named snapshots of a window's content: load/save/rename/delete, and openPresetItems (duplicate + hydrate a saved snapshot for dropping into a live window)
│   ├── undoHistory.ts         UndoStack: a capped, storage-aware undo/redo entry stack (push/pop, evicts and releases the oldest entry past 50)
│   └── modules/              One file per content type (image, video, audio, text, doc, iframe)
├── platform/              Thin wrappers around browser/extension APIs
│   ├── browser.ts          Picks `browser.*` (Firefox) or `chrome.*` (Chromium) once
│   ├── storage.ts           StorageAdapter interface + chrome-backed and in-memory implementations
│   └── fileStore.ts          IndexedDB storage for FileSystemFileHandle references, plus a Blob store (saveBlob/loadBlob/deleteBlob, BLOB_SIZE_LIMIT) for pasted/handle-less files
├── settings/
│   └── settings.ts         Load/save/patch settings, applies theme + language as a side effect
├── i18n/                  languages.ts (single source of truth for the 54 supported locales + RTL flag) + one dictionary file per language + a tiny t(key, vars) lookup
├── ui/                    DOM construction and event wiring
│   ├── panel.ts             Panel: one self-contained insertion window (form + dropzone + preview), plus getSnapshot()/replaceAll() for presets and undo/redo to read and restore its content
│   ├── settingsPanel.ts       The settings tab UI
│   ├── presetsPanel.ts         The Presets overlay: save-current-as-preset (with a top/bottom chooser in split view), and the saved list's open/rename/delete actions
│   ├── app.ts                Top-level orchestrator: 1 vs 2 panels, the split divider, the settings/presets toggles, icon-row auto-hide, and the shared Ctrl+Z/Ctrl+Y undo/redo history
│   ├── splitView.ts            Pure resize math + the draggable-divider DOM wiring
│   ├── carousel.ts              Pure wrapping-index math (nextIndex/prevIndex) for the slideshow
│   ├── zoomPan.ts               Image wheel-zoom / drag-pan behavior
│   └── icons.ts                  Shared inline SVG icons
├── background/            One tiny entry per browser target
│   ├── background.chrome.ts   Opens the side panel on the toolbar icon click
│   └── background.firefox.ts   No-op — Firefox's sidebar_action needs no script
└── pages/                 The two HTML entry points (popup, sidebar) + their bootstrap
```

### The module registry (adding a new content type)

Every content type — image, video, audio, text, document, iframe — is a
small, self-contained object implementing the `EmbedModule` interface
(`src/core/types.ts`):

```ts
interface EmbedModule {
  kind: ContentKind;
  icon: string;
  priority?: number;               // lower = checked first; default 100

  matchUrl?(value: string): boolean;
  fromUrl?(value: string): ContentItem;

  matchFile?(file: File): boolean;
  fromFile?(file: File): { kind: ContentKind; label: string };
  readText?(file: File): Promise<string>;   // only for text-like kinds

  render(container: HTMLElement, item: ContentItem, ctx: RenderContext): void | (() => void);
}
```

`core/registry.ts` holds the list of registered modules and exposes exactly
the functions the rest of the app needs: `resolveInput(raw)` (for pasted
text/links), `classifyFile(file)` (for uploads/drops), and `renderItem(...)`
(for previews). None of those functions know anything about images, video,
etc. — they just loop over the registered modules in priority order and ask
each one "do you recognize this?".

**To add a new content type** (say, a dedicated Spotify embed, or a CSV
table preview):

1. Create `src/core/modules/mything.ts` implementing `EmbedModule`.
2. Register it in `src/core/modules/index.ts` (one line).
3. Add any new-strings it needs to `src/i18n/en.ts` and `src/i18n/ru.ts`.
4. (Optional) Add CSS for its preview markup in `src/styles/components.css`.

That's it — `Panel`, storage, settings, and both build targets pick it up
automatically; nothing else needs to change.

### Platform layer

`platform/browser.ts` resolves once, at import time, to whichever global is
present: Firefox's Promise-based `browser.*`, or Chrome's `chrome.*` (which
is also Promise-based for `storage` in every MV3-era Chrome). Everything
else in the app imports `ext` from there instead of referencing `chrome`
directly, which is what lets the same compiled code run unmodified on both
browsers with no polyfill dependency.

`platform/storage.ts` defines a small `StorageAdapter` interface
(`get`/`set`/`remove`/`onChanged`) with two implementations: one backed by
`chrome.storage.local` for real use, and an in-memory one
(`MemoryStorageAdapter`) used by the test suite. Settings and panel content
both go through this interface rather than touching `chrome.storage`
directly.

### UI layer

`Panel` (`ui/panel.ts`) is one fully self-contained insertion window: its own
paste form, click-or-drop area, preview, and (once it holds more than one
item) a slideshow control bar — persisted as a list under its own storage
key, not a single item. The classic single-window layout is one `Panel`; the
split layout is two `Panel`s (`embedInserter:last` and
`embedInserter:slot:bottom`) with a draggable divider between them, built and
torn down by `App` (`ui/app.ts`) whenever the "windows" setting changes.
Panels never talk to each other directly — each just reacts to its own
storage key changing, which is what keeps popup, sidebar, and both split
windows in sync for free whenever one of them inserts, reorders, or clears
something.

### Presets and undo/redo

Both features are built on the same idea: a `Panel`'s content is just a list
of `ContentItem`s plus an active index (`getSnapshot()`), and restoring one
into a (possibly different) window is just `replaceAll(items, activeIndex)`.
`core/presets.ts` and `core/undoHistory.ts` each store snapshots of that
shape — named and unlimited for presets, capped at 50 entries per stack for
undo/redo — and both route every snapshot through
`persistence.ts#prepareSnapshotForWindow` before it's handed to
`replaceAll`, which duplicates any handle/blob-backed item's storage under a
fresh key first. That's what lets a preset, an undo entry, and the live
panel it came from all hold onto the same file independently — clearing the
panel, or deleting the preset, only ever releases its own copy.

`Panel.replaceAll` deliberately does *not* fire the `onBeforeContentChange`
hook that `commitItem`/`removeCurrentSlide`/Clear use to push a new undo
entry — `replaceAll` is itself the mechanism undo/redo uses to restore a
previous state, so having it also record history would make every undo push
a new (incorrect) one. The one place that needs a `replaceAll` to be
undoable — opening a preset into a window — calls `App.recordHistory(...)`
itself immediately beforehand instead.

`App` keeps one shared pair of `UndoStack` instances (one for undo, one for
redo) across both panels, not one per window, and listens for Ctrl+Z/Ctrl+Y
on its own
root element rather than `document` — scoped the same way the icon-row
auto-hide listener already is, so it never shadows a text input's native
undo and never leaks across multiple `App` instances in tests that share one
DOM.

### Adding a language

`src/i18n/languages.ts` is the single source of truth: a `LANGUAGES` array of
`{ code, name, rtl? }` entries that both derives the `Language` union type
(used everywhere, including `Settings.language`) and drives the settings
language `<select>` (`ui/settingsPanel.ts` just loops over `LANGUAGES` — it
never lists languages by hand). `isRtlLanguage(code)` reads the same array,
and `settings/settings.ts` calls it to flip `<html dir="...">` whenever the
language changes.

Translations themselves live in `src/i18n/en.ts` (the canonical key list) and
one file per other language (`ru.ts`, `ja.ts`, `ar.ts`, ...), each typed
against `en.ts`'s keys so a missing key is a compile error. To add a new
language:

1. Add its `{ code, name }` (plus `rtl: true` if it reads right-to-left) to
   `LANGUAGES` in `src/i18n/languages.ts`.
2. Create `src/i18n/xx.ts` with the same keys as `en.ts`.
3. Import it and add it to the `dictionaries` map in `src/i18n/index.ts`.

That's it — the type, the settings dropdown, and RTL handling all pick it up
automatically from step 1.

## Testing

The Vitest suite (`tests/`, run with `npm test`) covers the framework-agnostic
parts in isolation:

- **`core/registry`** — URL/file detection and classification for every
  content type, including YouTube/Vimeo normalization and `<iframe>`
  extraction.
- **`core/persistence`** — the strip-before-save / restore-on-load logic,
  including the FileSystemFileHandle permission branches, plus
  `duplicateItemRefs`/`cleanupItemRefs`/`prepareSnapshotForWindow` — the
  duplicate-a-handle-or-blob-under-a-fresh-key helpers that presets and
  undo/redo both rely on to keep their stored snapshots independent of the
  live panel they came from.
- **`core/modules`** — DOM rendering for individual modules (the video loop
  toggle, image viewer, PDF vs. generic document card).
- **`platform/storage`** and **`platform/fileStore`** — the storage adapter
  and the IndexedDB-backed file handle store (via `fake-indexeddb`, since
  jsdom doesn't implement IndexedDB), plus the blob store's
  save/load/delete round trip and the `BLOB_SIZE_LIMIT` boundary.
- **`settings`** and **`i18n`** — settings load/save/patch behavior
  (including `<html dir>` flipping to `rtl`/`ltr` as the language changes),
  and translation lookup, including an exhaustive check that every one of
  the 54 languages resolves every key to real, non-empty text.
- **`ui/splitView`** — the pure ratio-clamping/pointer-to-ratio math behind
  the draggable divider.
- **`ui/carousel`** — the pure wrapping next/prev index math behind the
  slideshow controls.
- **`ui/zoomPan`** — restoring a saved zoom/pan state on mount, and the
  debounced change notification used to persist it.
- **`ui/panel` (loading placeholder)** — a persisted local-file item renders
  a loading card immediately (correct kind icon/label, no blank panel) while
  `hydrateList` is still re-reading its bytes, then swaps to the real
  preview once ready; a pasted link/`<iframe>` (no local file to re-read)
  never shows a loading state at all.
- **`ui/app` (same-window settings)** — changing a setting from a window's
  own settings tab — the window-layout one in particular — applies
  immediately in that same window, using a storage adapter that never fires
  `onChanged` at all to prove it doesn't depend on that round trip (see
  [Notes](#notes--things-you-may-want-to-adjust) below for why that matters).
- **`ui/panel.replaceToggle`** — the footer's edit/pencil button is the
  *only* close control for the insert-controls form: it turns into an ✕ and
  toggles the form open/closed the same way whether the form was opened via
  "add new" or via replace, there's no separate floating close button
  anywhere in the DOM, and a replace vs. an append still resolve correctly
  depending on how the form was opened.
- **`ui/panel.multiDrop`** — dropping several files at once ingests all of
  them, not just the first. This guards against a real regression: the
  original drop handler awaited each `DataTransferItem`'s data fully before
  moving to the next one, and those items are only reliably readable
  *synchronously* during the drop event's own dispatch — crossing an
  `await` mid-loop silently dropped every item after the first. The test's
  fake `DataTransferItem` models that invalidation directly (it stops
  answering after a microtask elapses) so the regression stays caught if
  the synchronous-capture-first fix is ever undone.
- **`ui/panel.reconnectAll`** — clicking "Reconnect" on one slide resolves
  every other handle-backed slide in that panel that's also waiting on a
  re-granted permission, not just the one visibly showing its reconnect
  card, while a slide whose permission is actually denied is left flagged
  on its own (not silently dropped or crashed) so it stays fixable
  individually.
- **`ui/app.reconnectAll`** — the app-level "Reconnect all" button (next to
  the settings gear) stays hidden with nothing pending, and one click
  reconnects every pending slide across *both* split-view panels, not just
  the one that happens to be showing a reconnect card — then hides itself
  again once nothing is left pending.
- **`ui/panel.autoplaySpeed`** — the slideshow actually advances after the
  configured `autoplaySeconds`, not the old fixed 5s default, and calling
  `setAutoplaySeconds` mid-slideshow re-arms the pending timer with the new
  interval rather than waiting out whatever was previously scheduled.
- **`ui/panel.idleNav`** — the carousel's prev/next/dots/play-pause row
  starts hidden, reveals on `mousemove`, hides again after a moment of no
  further movement, and hides immediately on `mouseleave` — while the
  footer actions and "+ Add new" button are never touched by any of this.
- **`ui/settingsPanel`** — every settings control is a `<select>` (no
  leftover segmented-button groups from the old theme/window-layout UI),
  the auto-advance speed select offers exactly the 1-30 second range, and
  changing any control persists it and reports the new value back through
  `onChange`; plus the Accessibility section's own controls (all 5 render,
  each persists and reports back), the auto-advance speed select disabling
  itself when auto-advance is off, and "Replay welcome tour" firing its
  callback.
- **`settings` (first-run detection)** — a brand-new install (no settings
  record at all) defaults `onboardingDone` to `false`, while an existing
  user upgrading to a version that adds the field (a partial settings
  object already stored, just missing this one key) defaults it to `true`
  instead — the two cases look identical *after* merging with defaults, so
  this is checked before any merge happens; an explicit stored value always
  wins either way. Also covers `applyAccessibility` reflecting
  reduce-motion/high-contrast/text-size as `data-*` attributes on
  `<html>`.
- **`ui/panel.a11y`** — `disableAutoplay` stops the slideshow from ever
  advancing on its own and hides the play/pause button (both as a
  constructor option and via `setAutoplayEnabled`), and `keepNavVisible`
  keeps the carousel controls row from ever getting the auto-hide class
  (both as a constructor option and via `setKeepNavVisible`).
- **`ui/onboarding`** — the accessibility-setup screen shows first with the
  tour hidden; toggling a control during setup persists it immediately and
  notifies the rest of the app; "Continue" moves to the tour, which steps
  through all three targets (paste form, drop area, settings gear) and
  finishes on the last step; "Skip tour" finishes immediately from either
  phase; and finishing either way persists `onboardingDone: true`.
- **`ui/panel.pasteBlob`** — a Ctrl+V-pasted file (no `FileSystemFileHandle`
  available at all) is persisted through the blob store and survives a
  simulated reload with no "choose file again" prompt, unlike the
  session-only fallback it used to get unconditionally.
- **`ui/app.layoutToggle`** — pasting a file into the bottom panel in split
  view, then toggling back to single layout and back to split again,
  doesn't lose that panel's content or leave it showing a reconnect/"choose
  file again" card — the regression test for the original "split view
  toggle loses my content" complaint.
- **`core/presets`** — save/load/rename/delete against a mocked
  `platform/fileStore`, and that `openPresetItems` duplicates every
  handle/blob reference in the saved snapshot rather than handing back the
  same keys the preset itself still owns.
- **`core/undoHistory`** — `UndoStack` pushes and pops in LIFO order,
  `canPop` reflects whether anything's left, `clear()` releases every
  remaining entry's duplicated storage, and pushing past the 50-entry cap
  evicts and releases the oldest entry rather than growing unbounded.
- **`ui/app.presets`** — against real storage/IndexedDB: saving the current
  window as a preset, clearing the window, and opening that preset back
  restores its content exactly; renaming and deleting a preset both work
  from the list; and in split layout, both saving and opening a preset show
  the top/bottom window chooser and apply only to the chosen window.
- **`ui/app.iconRowIdle`** — the icon row hides after a period of no
  activity and reclaims the panel's top padding, reappears on a click or
  mouse movement and re-hides after another idle period, stays visible the
  entire time the "always show slideshow controls" accessibility setting or
  the first-run tour is active, and — for a keyboard user — stays visible
  while one of the four icons has focus and only resumes its idle countdown
  once focus leaves.
- **`ui/app.undoRedo`** — against real storage/IndexedDB: undoing and
  redoing an insert, a Clear, and a slide removal each restore the exact
  prior/next content; the undo/redo history is shared across both split-view
  panels rather than kept separately per window; performing a new action
  after an undo clears whatever was in the redo stack; Ctrl+Z/Ctrl+Y typed
  into the paste text input triggers the browser's own native undo instead
  of this app-level one; and opening a preset into a window is itself
  undoable.

Tests run under Vitest with a jsdom environment; `tests/setup.ts` adds a
couple of small polyfills (`Blob#text()`, `URL.createObjectURL`) that jsdom
itself doesn't implement.

## Notes / things you may want to adjust

- Opening the native file picker (`showOpenFilePicker`) from a **popup** can, on some Chrome versions, close the popup when the OS dialog steals focus. If you hit that, use the **side panel** instead (or drag-and-drop the file onto the window, which doesn't have this issue) — it stays open throughout.
- Icons are simple placeholders — swap the PNGs in `icons/` for your own branding any time; they're copied into both build targets automatically.
- The split divider's position (and every other setting) is stored per-browser-profile via `chrome.storage.local`, so it's shared across the popup and the side panel/sidebar, but not across devices.
- A settings change made from a window's own settings tab is applied to that window directly (`App.applySettings`), not by waiting for the `storage.onChanged` event that write triggers — that event is still used, but only to sync a *different* open window/split-half. Relying on it for the same window that made the change turned out not to be safe: in Firefox specifically, a window-layout change (1 vs. 2 windows) only used to take effect after closing and reopening the sidebar, because the change event wasn't reliably delivered back to the very page that wrote it. `tests/ui/app.test.ts` guards this with an adapter that never fires `onChanged` at all.

[![Patreon](https://c5.patreon.com/external/logo/become_a_patron_button.png)](https://www.patreon.com/cw/shibisty)

If this project helps you, consider supporting its development on Patreon ❤️
