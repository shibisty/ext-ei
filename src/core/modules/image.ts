import type { ContentItem, EmbedModule } from '../types';
import { fileNameFromUrl } from '../registry';
import { attachImageZoomPan } from '@/ui/zoomPan';

export const IMAGE_EXT = /\.(jpe?g|png|gif|webp|svg|avif|bmp|ico)(\?.*)?$/i;

export const imageModule: EmbedModule = {
  kind: 'image',
  icon: '🖼️',
  priority: 10,

  matchUrl: (value) => IMAGE_EXT.test(value),
  fromUrl: (value) => ({ kind: 'image', src: value, label: fileNameFromUrl(value) }),

  matchFile: (file) => file.type.startsWith('image/') || IMAGE_EXT.test(file.name),
  fromFile: (file) => ({ kind: 'image', label: file.name || 'image' }),

  render(container, item: ContentItem, ctx) {
    const viewer = document.createElement('div');
    viewer.className = 'image-viewer';

    const img = document.createElement('img');
    img.src = item.src ?? '';
    img.alt = item.label || 'Embedded image';
    img.className = 'preview-media';
    img.draggable = false;
    img.addEventListener('dragstart', (e) => e.preventDefault());

    const hint = document.createElement('div');
    hint.className = 'zoom-hint';
    hint.textContent = ctx.locale('preview.zoomHint');

    viewer.appendChild(img);
    viewer.appendChild(hint);
    container.appendChild(viewer);

    return attachImageZoomPan(viewer, img, item.zoom, (zoom) => ctx.onUpdate({ zoom }));
  },
};
