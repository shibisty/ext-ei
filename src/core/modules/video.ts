import type { EmbedModule } from '../types';
import { fileNameFromUrl } from '../registry';

export const VIDEO_EXT = /\.(mp4|webm|ogv|ogg|mov|m4v|avi|mkv)(\?.*)?$/i;

export const videoModule: EmbedModule = {
  kind: 'video',
  icon: '🎬',
  priority: 20,

  matchUrl: (value) => VIDEO_EXT.test(value),
  fromUrl: (value) => ({ kind: 'video', src: value, label: fileNameFromUrl(value) }),

  matchFile: (file) => file.type.startsWith('video/') || VIDEO_EXT.test(file.name),
  fromFile: (file) => ({ kind: 'video', label: file.name || 'video' }),

  render(container, item, ctx) {
    const wrap = document.createElement('div');
    wrap.className = 'video-wrap preview-media';

    const video = document.createElement('video');
    video.src = item.src ?? '';
    video.controls = true;
    video.autoplay = false;
    video.loop = Boolean(item.loop);
    video.className = 'video-el';

    const loopBtn = document.createElement('button');
    loopBtn.type = 'button';
    loopBtn.className = 'loop-toggle';
    loopBtn.setAttribute('aria-pressed', String(video.loop));
    loopBtn.title = ctx.locale('preview.loopToggle');
    loopBtn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>';

    const updateLoopVisual = () => {
      loopBtn.classList.toggle('active', video.loop);
      loopBtn.setAttribute('aria-pressed', String(video.loop));
    };
    updateLoopVisual();

    loopBtn.addEventListener('click', () => {
      video.loop = !video.loop;
      updateLoopVisual();
      ctx.onUpdate({ loop: video.loop });
    });

    wrap.appendChild(video);
    wrap.appendChild(loopBtn);
    container.appendChild(wrap);
  },
};
