import type { EmbedModule } from '../types';
import { fileNameFromUrl } from '../registry';
import { TEXT_EXT } from './text';

export const DOC_EXT = /\.(pdf|docx?|xlsx?|pptx?|zip|rar|7z|tar|gz)(\?.*)?$/i;

function isPdf(item: { src?: string; label?: string }): boolean {
  const src = item.src ?? '';
  return (
    src.startsWith('data:application/pdf') ||
    (src.startsWith('blob:') && !!item.label && /\.pdf$/i.test(item.label)) ||
    /\.pdf(\?.*)?$/i.test(src)
  );
}

export const docModule: EmbedModule = {
  kind: 'doc',
  icon: '📄',
  priority: 50,

  // Text-like URLs also land here (see text.ts) since fetching arbitrary
  // cross-origin text for an inline preview isn't reliable.
  matchUrl: (value) => DOC_EXT.test(value) || TEXT_EXT.test(value),
  fromUrl: (value) => ({ kind: 'doc', src: value, label: fileNameFromUrl(value) }),

  matchFile: (file) => file.type === 'application/pdf' || DOC_EXT.test(file.name),
  fromFile: (file) => ({ kind: 'doc', label: file.name || 'file' }),

  render(container, item, ctx) {
    if (isPdf(item)) {
      const frame = document.createElement('iframe');
      frame.src = item.src ?? '';
      frame.className = 'doc-frame preview-media';
      container.appendChild(frame);
      return;
    }

    const wrap = document.createElement('div');
    wrap.className = 'doc-card preview-media';

    const icon = document.createElement('div');
    icon.className = 'doc-icon';
    icon.textContent = '📄';

    const name = document.createElement('div');
    name.className = 'doc-name';
    name.textContent = item.label || ctx.locale('kind.doc');

    const link = document.createElement('a');
    link.className = 'doc-open';
    const src = item.src ?? '';
    if (src.startsWith('blob:')) {
      // A blob: URL only lives as long as this document does. Opening it
      // with target="_blank" can lose the data if the popup closes when
      // focus moves to the new tab, so trigger a download instead — that
      // completes while the popup/sidebar is still the active document.
      link.href = src;
      link.download = item.label || 'file';
      link.textContent = ctx.locale('preview.downloadFile');
    } else {
      link.href = src;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = ctx.locale('preview.openFile');
    }

    wrap.appendChild(icon);
    wrap.appendChild(name);
    wrap.appendChild(link);
    container.appendChild(wrap);
  },
};
