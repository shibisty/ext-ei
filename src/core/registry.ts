import type { ContentItem, ContentKind, EmbedModule, RenderContext } from './types';

/**
 * Central registry of content-type modules. This is the one piece of code
 * every module and every panel talks to — adding support for a new content
 * type never requires touching `resolveInput`, `classifyFile`, or the
 * rendering code; it only requires calling `registerModule` (see
 * `core/modules/index.ts`).
 */
const modules: EmbedModule[] = [];
const byKind = new Map<ContentKind, EmbedModule>();

export function registerModule(mod: EmbedModule): void {
  if (byKind.has(mod.kind)) {
    throw new Error(`A module for kind "${mod.kind}" is already registered.`);
  }
  byKind.set(mod.kind, mod);
  modules.push(mod);
  modules.sort((a, b) => (a.priority ?? 100) - (b.priority ?? 100));
}

/** Test-only: clears the registry so each test suite starts from a clean slate. */
export function resetRegistry(): void {
  modules.length = 0;
  byKind.clear();
}

export function getModule(kind: ContentKind): EmbedModule | undefined {
  return byKind.get(kind);
}

export function listModules(): readonly EmbedModule[] {
  return modules;
}

export function fileNameFromUrl(url: string): string {
  try {
    const u = new URL(url);
    const last = u.pathname.split('/').filter(Boolean).pop();
    return last || url;
  } catch {
    return url;
  }
}

/**
 * Resolves a pasted/dropped string (a URL or an `<iframe>` snippet) into a
 * content item by asking each registered module, in priority order,
 * whether it recognizes it. Returns `null` when nothing matches.
 */
export function resolveInput(raw: string): ContentItem | null {
  const value = raw.trim();
  if (!value) return null;

  for (const mod of modules) {
    if (mod.matchUrl?.(value)) {
      return mod.fromUrl!(value);
    }
  }
  return null;
}

/**
 * Classifies a File by kind only (no bytes read yet) by asking each
 * registered module whether it recognizes the file's MIME type/extension.
 * Falls back to the `doc` module (a generic file card) if nothing claims it.
 */
export function classifyFile(file: File): { kind: ContentKind; label: string } {
  for (const mod of modules) {
    if (mod.matchFile?.(file)) {
      return mod.fromFile!(file);
    }
  }
  const fallback = byKind.get('doc');
  if (fallback?.fromFile) return fallback.fromFile(file);
  return { kind: 'doc', label: file.name || 'file' };
}

export function iconFor(kind: ContentKind): string {
  return byKind.get(kind)?.icon ?? '📦';
}

export function renderItem(
  container: HTMLElement,
  item: ContentItem,
  ctx: RenderContext,
): void | (() => void) {
  const mod = byKind.get(item.kind);
  if (!mod) return;
  return mod.render(container, item, ctx);
}
