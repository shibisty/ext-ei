import type { EmbedModule } from '../types';
import { fileNameFromUrl } from '../registry';

export const AUDIO_EXT = /\.(mp3|wav|ogg|oga|m4a|flac|aac|weba)(\?.*)?$/i;

export const audioModule: EmbedModule = {
  kind: 'audio',
  icon: '🎵',
  priority: 30,

  matchUrl: (value) => AUDIO_EXT.test(value),
  fromUrl: (value) => ({ kind: 'audio', src: value, label: fileNameFromUrl(value) }),

  matchFile: (file) => file.type.startsWith('audio/') || AUDIO_EXT.test(file.name),
  fromFile: (file) => ({ kind: 'audio', label: file.name || 'audio' }),

  render(container, item, ctx) {
    const wrap = document.createElement('div');
    wrap.className = 'audio-wrap preview-media';

    const label = document.createElement('div');
    label.className = 'audio-label';
    label.textContent = `🎵 ${item.label || ctx.locale('kind.audio')}`;

    const audio = document.createElement('audio');
    audio.src = item.src ?? '';
    audio.controls = true;

    wrap.appendChild(label);
    wrap.appendChild(audio);
    container.appendChild(wrap);
  },
};
