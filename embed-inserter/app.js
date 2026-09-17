import { resolveInput, classifyFile } from './lib/resolve.js';
import { saveHandle, loadHandle, deleteHandle, makeKey } from './lib/fileStore.js';

const STORAGE_KEY = 'embedInserter:last';
const supportsFSAccess = typeof window.showOpenFilePicker === 'function';

const $ = (sel) => document.querySelector(sel);

const els = {
  app: $('#app'),
  compactBar: $('#compact-bar'),
  addNewBtn: $('#add-new-btn'),
  insertControls: $('#insert-controls'),
  closeControlsBtn: $('#close-controls-btn'),
  form: $('#embed-form'),
  input: $('#embed-input'),
  submit: $('#submit-btn'),
  uploadBtn: $('#upload-btn'),
  fileInput: $('#file-input'),
  empty: $('#empty-state'),
  preview: $('#preview'),
  previewLabel: $('#preview-label'),
  clearBtn: $('#clear-btn'),
  error: $('#error'),
  dropzone: $('#dropzone'),
};

// The currently rendered item, kept in memory so Clear can revoke object
// URLs / drop IndexedDB entries, and so a "reconnect" card can hang on to
// the live FileSystemFileHandle it already has permission-checked.
let currentContent = null;

function showError(message) {
  els.error.textContent = message;
  els.error.hidden = !message;
}

async function saveState(content) {
  await chrome.storage.local.set({ [STORAGE_KEY]: content });
}

async function clearState() {
  await chrome.storage.local.remove(STORAGE_KEY);
}

async function loadState() {
  const data = await chrome.storage.local.get(STORAGE_KEY);
  return data[STORAGE_KEY] || null;
}

function iconFor(kind) {
  switch (kind) {
    case 'doc': return '📄';
    case 'audio': return '🎵';
    case 'iframe': return '🔗';
    default: return '📦';
  }
}

/**
 * Strips whatever is only valid for this session (object/blob URLs, live
 * handle references) before writing to chrome.storage.local. Only ever
 * persists small metadata — never file bytes — so there's no size limit.
 */
function toPersisted(content) {
  if (content.ref) {
    const { src, handle, needsReselect, ...rest } = content;
    return rest;
  }
  return content;
}

/**
 * Turns persisted metadata back into something renderable: resolves a
 * FileSystemFileHandle to a fresh object URL when permission is already
 * granted, or flags it for manual reconnect otherwise. Plain remote-URL
 * content passes through unchanged.
 */
async function hydrate(content) {
  if (!content) return null;
  if (!content.ref) return content;

  if (content.ref.type === 'handle') {
    try {
      const handle = await loadHandle(content.ref.key);
      if (!handle) return { ...content, needsReselect: true };
      const permission = await handle.queryPermission({ mode: 'read' });
      if (permission === 'granted') {
        const file = await handle.getFile();
        return { ...content, src: URL.createObjectURL(file) };
      }
      return { ...content, needsReselect: true, handle };
    } catch (e) {
      return { ...content, needsReselect: true };
    }
  }

  // ref.type === 'session': bytes were only ever held in memory for this
  // popup/sidebar instance, so there's nothing left to restore.
  return { ...content, needsReselect: true };
}

function setHasContent(has) {
  els.app.classList.toggle('has-content', has);
}

function setControlsOpen(open) {
  els.app.classList.toggle('controls-open', open);
}

function revokeIfBlob(content) {
  if (content && content.src && content.src.startsWith('blob:')) {
    URL.revokeObjectURL(content.src);
  }
}

// --- Image zoom (wheel) + pan (drag) -----------------------------------

function attachImageZoomPan(container, img) {
  const MIN_SCALE = 1;
  const MAX_SCALE = 8;
  let scale = 1;
  let x = 0;
  let y = 0;
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let panStartX = 0;
  let panStartY = 0;

  function apply() {
    img.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    container.classList.toggle('zoomed', scale > MIN_SCALE);
  }

  container.addEventListener('wheel', (e) => {
    e.preventDefault();
    const rect = container.getBoundingClientRect();
    const cx = e.clientX - rect.left - rect.width / 2;
    const cy = e.clientY - rect.top - rect.height / 2;
    const prevScale = scale;
    const delta = -e.deltaY * 0.0015;
    scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale * (1 + delta)));
    const factor = scale / prevScale;
    x = cx - (cx - x) * factor;
    y = cy - (cy - y) * factor;
    if (scale === MIN_SCALE) {
      x = 0;
      y = 0;
    }
    apply();
  }, { passive: false });

  container.addEventListener('pointerdown', (e) => {
    if (scale <= MIN_SCALE) return;
    dragging = true;
    container.classList.add('dragging');
    startX = e.clientX;
    startY = e.clientY;
    panStartX = x;
    panStartY = y;
    container.setPointerCapture(e.pointerId);
  });

  container.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    x = panStartX + (e.clientX - startX);
    y = panStartY + (e.clientY - startY);
    apply();
  });

  const endDrag = () => {
    dragging = false;
    container.classList.remove('dragging');
  };
  container.addEventListener('pointerup', endDrag);
  container.addEventListener('pointercancel', endDrag);
  container.addEventListener('pointerleave', endDrag);

  container.addEventListener('dblclick', () => {
    scale = 1;
    x = 0;
    y = 0;
    apply();
  });
}

// --- Rendering ------------------------------------------------------------

function render(content) {
  revokeIfBlob(currentContent);
  currentContent = content;
  els.preview.innerHTML = '';

  if (!content) {
    setHasContent(false);
    setControlsOpen(true);
    els.empty.hidden = false;
    els.preview.hidden = true;
    els.previewLabel.hidden = true;
    els.clearBtn.hidden = true;
    return;
  }

  setHasContent(true);
  els.empty.hidden = true;
  els.preview.hidden = false;
  els.clearBtn.hidden = false;

  if (content.needsReselect) {
    renderReconnectCard(content);
  } else {
    renderMedia(content);
  }

  els.previewLabel.hidden = false;
  els.previewLabel.textContent = `${iconFor(content.kind)} ${content.label || content.kind}`;
}

function renderReconnectCard(content) {
  const wrap = document.createElement('div');
  wrap.className = 'doc-card preview-media';
  wrap.innerHTML = `<div class="doc-icon">${iconFor(content.kind)}</div><div class="doc-name"></div><div class="doc-hint"></div>`;
  wrap.querySelector('.doc-name').textContent = content.label || 'Previously inserted file';
  wrap.querySelector('.doc-hint').textContent = content.handle
    ? 'Access needs to be re-confirmed after reopening the browser.'
    : "This browser can't keep a reference to local files between sessions — reselect it to preview again.";

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'doc-open';
  btn.textContent = content.handle ? 'Reconnect file' : 'Choose file again';
  btn.addEventListener('click', () => reconnectFile(content));
  wrap.appendChild(btn);

  els.preview.appendChild(wrap);
}

function renderMedia(content) {
  let node;
  switch (content.kind) {
    case 'image': {
      const viewer = document.createElement('div');
      viewer.className = 'image-viewer';
      const img = document.createElement('img');
      img.src = content.src;
      img.alt = content.label || 'Embedded image';
      img.className = 'preview-media';
      const hint = document.createElement('div');
      hint.className = 'zoom-hint';
      hint.textContent = 'Scroll to zoom • drag to pan';
      viewer.appendChild(img);
      viewer.appendChild(hint);
      attachImageZoomPan(viewer, img);
      els.preview.appendChild(viewer);
      return;
    }
    case 'video': {
      node = document.createElement('video');
      node.src = content.src;
      node.controls = true;
      node.autoplay = false;
      break;
    }
    case 'audio': {
      const wrap = document.createElement('div');
      wrap.className = 'audio-wrap preview-media';
      const audio = document.createElement('audio');
      audio.src = content.src;
      audio.controls = true;
      const label = document.createElement('div');
      label.className = 'audio-label';
      label.textContent = `🎵 ${content.label || 'Audio'}`;
      wrap.appendChild(label);
      wrap.appendChild(audio);
      els.preview.appendChild(wrap);
      return;
    }
    case 'doc': {
      const isPdf = content.src.startsWith('data:application/pdf')
        || content.src.startsWith('blob:') && content.label && /\.pdf$/i.test(content.label)
        || /\.pdf(\?.*)?$/i.test(content.src);
      if (isPdf) {
        node = document.createElement('iframe');
        node.src = content.src;
        node.className = 'doc-frame';
      } else {
        const wrap = document.createElement('div');
        wrap.className = 'doc-card preview-media';
        wrap.innerHTML = `<div class="doc-icon">📄</div><div class="doc-name"></div>`;
        wrap.querySelector('.doc-name').textContent = content.label || 'Document';
        const link = document.createElement('a');
        link.href = content.src;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'Open file';
        link.className = 'doc-open';
        wrap.appendChild(link);
        els.preview.appendChild(wrap);
        return;
      }
      break;
    }
    case 'iframe':
    default: {
      node = document.createElement('iframe');
      node.src = content.src;
      node.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      node.referrerPolicy = 'no-referrer-when-downgrade';
      break;
    }
  }

  node.className = (node.className ? node.className + ' ' : '') + 'preview-media';
  els.preview.appendChild(node);
}

// --- Insert flow ------------------------------------------------------------

async function handleResolved(content) {
  if (!content) {
    showError("Couldn't recognize that input. Try a direct link, an <iframe> snippet, or upload a file.");
    return;
  }
  showError('');
  render(content);
  setControlsOpen(false);
  try {
    await saveState(toPersisted(content));
  } catch (e) {
    showError('Inserted, but could not be saved for next time.');
  }
}

async function handleFileHandle(handle) {
  try {
    const file = await handle.getFile();
    const { kind, label } = classifyFile(file);
    const key = makeKey();
    await saveHandle(key, handle);
    const src = URL.createObjectURL(file);
    await handleResolved({ kind, label, src, ref: { type: 'handle', key } });
  } catch (e) {
    showError('Could not read that file.');
  }
}

async function handleSessionFile(file) {
  const { kind, label } = classifyFile(file);
  const src = URL.createObjectURL(file);
  await handleResolved({ kind, label, src, ref: { type: 'session' } });
}

async function pickFile() {
  if (supportsFSAccess) {
    try {
      const [handle] = await window.showOpenFilePicker({ multiple: false });
      await handleFileHandle(handle);
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      // Fall through to the classic input as a resilient fallback.
    }
  }
  els.fileInput.click();
}

async function reconnectFile(content) {
  if (content.handle) {
    try {
      const permission = await content.handle.requestPermission({ mode: 'read' });
      if (permission === 'granted') {
        const file = await content.handle.getFile();
        const src = URL.createObjectURL(file);
        render({ ...content, src, needsReselect: false, handle: undefined });
        return;
      }
    } catch (e) {
      // fall through to letting the user pick a fresh file
    }
  }
  await pickFile();
}

function setupDragAndDrop() {
  const dz = els.dropzone;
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

  dz.addEventListener('drop', async (e) => {
    const dt = e.dataTransfer;
    if (!dt) return;

    if (dt.items && dt.items.length > 0) {
      for (const item of dt.items) {
        if (item.kind !== 'file') continue;

        if (typeof item.getAsFileSystemHandle === 'function') {
          try {
            const handle = await item.getAsFileSystemHandle();
            if (handle && handle.kind === 'file') {
              await handleFileHandle(handle);
              return;
            }
          } catch (e) {
            // fall through to a plain File read below
          }
        }

        const file = item.getAsFile();
        if (file) {
          await handleSessionFile(file);
          return;
        }
      }
    }

    if (dt.files && dt.files.length > 0) {
      await handleSessionFile(dt.files[0]);
      return;
    }

    const uriList = dt.getData('text/uri-list');
    const text = dt.getData('text/html') || dt.getData('text/plain') || uriList;
    if (text) {
      els.input.value = text.trim();
      await handleResolved(resolveInput(text));
    }
  });
}

function init() {
  els.form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const value = els.input.value;
    if (!value.trim()) return;
    await handleResolved(resolveInput(value));
  });

  els.uploadBtn.addEventListener('click', pickFile);
  els.fileInput.addEventListener('change', async () => {
    const file = els.fileInput.files && els.fileInput.files[0];
    if (file) await handleSessionFile(file);
    els.fileInput.value = '';
  });

  els.addNewBtn.addEventListener('click', () => setControlsOpen(true));
  els.closeControlsBtn.addEventListener('click', () => setControlsOpen(false));

  els.clearBtn.addEventListener('click', async () => {
    els.input.value = '';
    showError('');
    if (currentContent && currentContent.ref && currentContent.ref.type === 'handle') {
      deleteHandle(currentContent.ref.key).catch(() => {});
    }
    await clearState();
    render(null);
  });

  els.input.addEventListener('paste', () => {
    // Let the paste land in the field, then try to auto-submit on next tick
    // if it clearly looks like a URL or iframe snippet.
    setTimeout(() => {
      const value = els.input.value.trim();
      if (value.startsWith('<iframe') || /^https?:\/\//i.test(value)) {
        handleResolved(resolveInput(value));
      }
    }, 0);
  });

  setupDragAndDrop();

  loadState().then(async (saved) => {
    const hydrated = await hydrate(saved);
    render(hydrated);
    setControlsOpen(!hydrated);
  });

  // Keep in sync if content is inserted from another view (popup vs sidebar).
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && changes[STORAGE_KEY]) {
      hydrate(changes[STORAGE_KEY].newValue || null).then((hydrated) => {
        render(hydrated);
        setControlsOpen(!hydrated);
      });
    }
  });
}

init();
