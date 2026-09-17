import { isImageUrl, isVideoUrl, resolveEmbedInput, toEmbedUrl, extractIframeSrc } from './embed.js';

export const AUDIO_EXT = /\.(mp3|wav|ogg|m4a|flac|aac)(\?.*)?$/i;
export const DOC_EXT = /\.(pdf|docx?|xlsx?|pptx?|txt|csv|zip|rar|7z)(\?.*)?$/i;

export function isAudioUrl(url) {
  return AUDIO_EXT.test(url);
}

export function isDocUrl(url) {
  return DOC_EXT.test(url);
}

/**
 * Extends resolveEmbedInput with audio and generic-document handling.
 * Returned kind: 'image' | 'video' | 'audio' | 'doc' | 'iframe'
 */
export function resolveInput(raw) {
  const value = raw.trim();
  if (!value) return null;

  if (value.includes('<iframe')) {
    const src = extractIframeSrc(value);
    return src ? { kind: 'iframe', src, label: src } : null;
  }

  if (isAudioUrl(value)) return { kind: 'audio', src: value, label: fileNameFromUrl(value) };
  if (isDocUrl(value)) return { kind: 'doc', src: value, label: fileNameFromUrl(value) };

  const base = resolveEmbedInput(value);
  if (base) return { ...base, label: base.kind === 'iframe' ? base.src : fileNameFromUrl(base.src) };

  return null;
}

export function fileNameFromUrl(url) {
  try {
    const u = new URL(url);
    const last = u.pathname.split('/').filter(Boolean).pop();
    return last || url;
  } catch {
    return url;
  }
}

/**
 * Classifies a File object by kind only (no bytes read, no src produced).
 * The caller is responsible for producing a short-lived object URL for
 * display; only { kind, label } ever needs to be persisted to storage.
 */
export function classifyFile(file) {
  const type = file.type || '';
  const name = file.name || 'file';

  if (type.startsWith('image/') || isImageUrl(name)) return { kind: 'image', label: name };
  if (type.startsWith('video/') || isVideoUrl(name)) return { kind: 'video', label: name };
  if (type.startsWith('audio/') || isAudioUrl(name)) return { kind: 'audio', label: name };
  return { kind: 'doc', label: name };
}

export { toEmbedUrl };
