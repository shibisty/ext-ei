import type { EmbedModule } from '../types';

export const TEXT_EXT =
  /\.(txt|md|markdown|csv|tsv|json|log|ya?ml|xml|ini|conf|cfg|sh|bat|js|mjs|cjs|ts|jsx|tsx|css|html?|py|java|c|cpp|h|rb|go|rs|php|sql)$/i;

const TEXT_PREVIEW_LIMIT = 200_000; // characters; avoids freezing the UI on huge logs

/**
 * Text files only ever come from an upload/drop — a bare URL ending in
 * `.txt`/`.json`/etc. is handled by the `doc` module instead (fetching
 * arbitrary cross-origin text for a preview is unreliable and can silently
 * fail on CORS), so this module intentionally implements only the File side.
 */
export const textModule: EmbedModule = {
  kind: 'text',
  icon: '📝',
  priority: 40,

  matchFile: (file) =>
    file.type.startsWith('text/') || file.type === 'application/json' || TEXT_EXT.test(file.name),
  fromFile: (file) => ({ kind: 'text', label: file.name || 'text file' }),

  async readText(file) {
    const full = await file.text();
    if (full.length > TEXT_PREVIEW_LIMIT) {
      return `${full.slice(0, TEXT_PREVIEW_LIMIT)}\n\n… (truncated, ${full.length.toLocaleString()} characters total)`;
    }
    return full;
  },

  render(container, item) {
    const pre = document.createElement('pre');
    pre.className = 'text-preview preview-media';
    pre.textContent = item.text || '';
    container.appendChild(pre);
  },
};
