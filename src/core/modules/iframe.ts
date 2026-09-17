import type { ContentItem, EmbedModule } from '../types';

/** Extracts the `src` attribute from a raw `<iframe>` embed snippet. */
export function extractIframeSrc(html: string): string | null {
  const match = html.match(/<iframe[^>]*\ssrc=["']([^"']+)["']/i);
  return match?.[1] ?? null;
}

/** Turns a YouTube/Vimeo watch-page URL into its embeddable form. Falls back to the original URL. */
export function toEmbedUrl(url: string): string {
  try {
    const u = new URL(url);

    // youtube.com/watch?v=ID, youtube.com/shorts/ID, or youtu.be/ID
    if (u.hostname.includes('youtube.com') && u.searchParams.get('v')) {
      return `https://www.youtube.com/embed/${u.searchParams.get('v')}`;
    }
    if (u.hostname.includes('youtube.com') && u.pathname.startsWith('/shorts/')) {
      return `https://www.youtube.com/embed/${u.pathname.split('/')[2]}`;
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

function isValidUrl(value: string): boolean {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

/**
 * Catch-all for `<iframe>` snippets and any other link that isn't a direct
 * image/video/audio/document URL. Registered with the lowest priority so
 * every more specific module gets first refusal. Known video platform links
 * (YouTube, Vimeo) are normalized to their embeddable form first.
 */
export const iframeModule: EmbedModule = {
  kind: 'iframe',
  icon: '🔗',
  priority: 1000,

  matchUrl: (value) => {
    if (value.includes('<iframe')) return extractIframeSrc(value) !== null;
    return isValidUrl(value);
  },
  fromUrl: (value): ContentItem => {
    if (value.includes('<iframe')) {
      const src = extractIframeSrc(value) as string;
      return { kind: 'iframe', src, label: src };
    }
    const src = toEmbedUrl(value);
    return { kind: 'iframe', src, label: src };
  },

  render(container, item) {
    const frame = document.createElement('iframe');
    frame.src = item.src ?? '';
    frame.className = 'preview-media';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'no-referrer-when-downgrade';
    container.appendChild(frame);
  },
};
