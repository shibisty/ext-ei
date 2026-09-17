# Embed Inserter

A small dark-theme browser extension for inserting and previewing content:
images, video, audio, documents, `<iframe>` embeds, and plain links. Works
both as a toolbar popup and as a resizable side panel. The last inserted
item is remembered, so it's still there the next time you open the
extension.

## How it works

Paste a link or `<iframe>` snippet into the field (or drag-and-drop a file /
link, or use **Upload file**). The extension detects the type and shows the
right preview:

- Image URLs / files → `<img>`
- Video URLs / files → `<video>` with controls
- Audio URLs / files → `<audio>` with controls
- PDF → inline viewer; other documents (`.docx`, `.xlsx`, `.pptx`, `.zip`, etc.) → a file card with an "Open file" link
- `<iframe>` snippets, or any other link (YouTube/Vimeo links are normalized to their embeddable form) → `<iframe>`

The core URL/iframe-detection logic (`lib/embed.js`) is a direct, unmodified
port of the `embeded.js` file you provided — only the TypeScript type
annotations were stripped since extension pages run plain JS. Audio and
generic-document handling is layered on top in `lib/resolve.js` without
touching that original logic.

**Image viewer:** scroll the mouse wheel over an inserted image to zoom
(centered on the cursor), and drag to pan once zoomed in. Double-click to
reset. Zoom/pan only applies to images — video/audio/docs/iframes use their
native controls instead.

**Once something is inserted**, the paste field and upload button collapse
out of the way so the preview gets the full window — a small **+ Add new**
button reappears to bring the form back (and an ✕ to hide it again without
replacing the current item). **Clear** removes the item and brings the full
form back.

**Storage:** `chrome.storage.local` only ever holds a small metadata record
(kind, filename, and — for local files — a *reference*, never the file's
bytes), so there's no practical size cap on what you can insert:

- Pasted links / `<iframe>` snippets → the URL string itself is the "path", nothing to convert.
- Uploaded / dropped files → the extension asks for a `FileSystemFileHandle` (via the native file picker, or the File System Access API on drag-and-drop) and stores *that reference* in IndexedDB, not the file's contents. Re-reading the file only happens on demand, right before rendering.

Because only a reference is kept, reopening the extension after the browser
restarts may need one click to re-confirm read access (browsers drop that
permission periodically for security) — you'll see a **Reconnect file**
button in that case. In Firefox, which doesn't yet support the File System
Access API, dropped/uploaded files preview instantly but can only be
remembered by name until you reselect them (`Choose file again`), since no
persistent reference is available there.

## Install in Chrome / Edge / Brave (Chromium)

1. Unzip this folder somewhere permanent (don't delete it after installing — it's loaded directly, not copied).
2. Go to `chrome://extensions`.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select the `embed-inserter` folder.
5. Click the extension's icon to open the popup. To use the side panel instead, click the icon once to pin it, then use the side panel icon in the toolbar (or right-click the extension icon → "Open side panel").

## Install in Firefox

Firefox needs a slightly different manifest (`sidebar_action` instead of
Chrome's `side_panel` API), which is provided as `manifest.firefox.json`.

1. Unzip this folder somewhere permanent.
2. Rename the Chrome manifest out of the way and activate the Firefox one:
   - delete or rename `manifest.json`
   - rename `manifest.firefox.json` to `manifest.json`
3. Go to `about:debugging#/runtime/this-firefox`.
4. Click **Load Temporary Add-on…** and select any file inside the folder (e.g. `manifest.json`).
5. Click the toolbar icon for the popup, or open the sidebar via **View → Sidebar → Embed Inserter** (or the sidebar toggle button, if you've added one to the toolbar).

> Note: temporary add-ons in Firefox are removed when the browser restarts.
> For a permanent install you'd package and sign it via
> [addons.mozilla.org](https://addons.mozilla.org/) as a self-distributed
> or listed add-on.

## Folder structure

```
embed-inserter/
├── manifest.json            # Chrome/Chromium manifest (MV3, side panel)
├── manifest.firefox.json    # Firefox manifest (MV3, sidebar_action)
├── background.js            # Opens the Chrome side panel on icon click
├── popup.html                # Toolbar popup entry point
├── sidebar.html               # Side panel / sidebar entry point
├── app.js                    # Shared UI logic: input, drag&drop, upload, zoom/pan, storage, render
├── styles.css                 # Dark theme, responsive layout, collapsible controls, zoom/pan styles
├── lib/
│   ├── embed.js               # Ported, unmodified logic from your embeded.js
│   ├── resolve.js             # Adds audio/document detection + file classification on top
│   └── fileStore.js           # IndexedDB storage for FileSystemFileHandle references
└── icons/
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

## Notes / things you may want to adjust

- Some sites block being framed (`X-Frame-Options` / `Content-Security-Policy: frame-ancestors`), so a small number of pasted links won't render inside the iframe preview — this is a restriction of the target site, not the extension.
- Opening the native file picker (`showOpenFilePicker`) from a **popup** can, on some Chrome versions, close the popup when the OS dialog steals focus. If you hit that, use the **side panel** instead (or drag-and-drop the file onto the window, which doesn't have this issue) — it stays open throughout.
- Icons are simple placeholders generated for this build — swap the PNGs in `icons/` for your own branding any time.
