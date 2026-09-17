// Ported from the provided embeded.js. Logic is unchanged; only TypeScript
// type annotations were removed so this can run directly in an extension
// page without a build step.

export const IMAGE_EXT = /\.(jpe?g|png|gif|webp|svg|avif)(\?.*)?$/i;
export const VIDEO_EXT = /\.(mp4|webm|ogg|mov)(\?.*)?$/i;

export function isImageUrl(url) {
  return IMAGE_EXT.test(url);
}

export function isVideoUrl(url) {
  return VIDEO_EXT.test(url);
}

/** Extracts the `src` attribute from a raw <iframe> embed snippet. */
export function extractIframeSrc(html) {
  const match = html.match(/<iframe[^>]*\ssrc=["']([^"']+)["']/i);
  return match ? match[1] : null;
}

/** Turns a YouTube/Vimeo watch-page URL into its embeddable form. Falls back to the original URL. */
export function toEmbedUrl(url) {
  try {
    const u = new URL(url);

    // youtube.com/watch?v=ID or youtu.be/ID
    if (u.hostname.includes('youtube.com') && u.searchParams.get('v')) {
      return `https://www.youtube.com/embed/${u.searchParams.get('v')}`;
    }
    if (u.hostname === 'youtu.be') {
      return `https://www.youtube.com/embed/${u.pathname.slice(1)}`;
    }

    // vimeo.com/ID
    if (u.hostname.includes('vimeo.com')) {
      const id = u.pathname.split('/').filter(Boolean).pop();
      if (id) return `https://player.vimeo.com/video/${id}`;
    }

    return url;
  } catch {
    return url;
  }
}

/**
 * Best-effort classification of a dropped/pasted URL or iframe snippet.
 * kind is one of: 'image' | 'video' | 'iframe'
 */
export function resolveEmbedInput(raw) {
  const value = raw.trim();
  if (!value) return null;

  if (value.includes('<iframe')) {
    const src = extractIframeSrc(value);
    return src ? { kind: 'iframe', src } : null;
  }

  if (isImageUrl(value)) return { kind: 'image', src: value };
  if (isVideoUrl(value)) return { kind: 'video', src: value };

  // Anything else that looks like a URL becomes an iframe embed (with
  // known-platform links normalized to their embeddable form first).
  try {
    new URL(value);
    return { kind: 'iframe', src: toEmbedUrl(value) };
  } catch {
    return null;
  }
}
