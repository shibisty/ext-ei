import type { ContentItem, SlotState } from './types';
import { EMPTY_SLOT_STATE } from './types';
import { loadHandle } from '@/platform/fileStore';
import { getModule } from './registry';

/**
 * Strips whatever is only valid for this session (object/blob URLs, live
 * handle references, decoded text) before writing to storage. Only ever
 * persists small metadata — never file bytes — so there's no size limit.
 */
export function toPersisted(item: ContentItem): ContentItem {
  if (item.ref) {
    const { src: _src, handle: _handle, needsReselect: _needsReselect, text: _text, ...rest } = item;
    return rest;
  }
  return item;
}

/**
 * Turns persisted metadata back into something renderable: resolves a
 * FileSystemFileHandle to a fresh object URL (or decoded text) when
 * permission is already granted, or flags it for manual reconnect
 * otherwise. Plain remote-URL content passes through unchanged.
 */
export async function hydrate(item: ContentItem | null | undefined): Promise<ContentItem | null> {
  if (!item) return null;
  if (!item.ref) return item;

  if (item.ref.type === 'handle') {
    try {
      const handle = await loadHandle(item.ref.key);
      if (!handle) return { ...item, needsReselect: true };
      const permission = await handle.queryPermission({ mode: 'read' });
      if (permission === 'granted') {
        const file = await handle.getFile();
        if (item.kind === 'text') {
          const text = await getModule('text')?.readText?.(file);
          return { ...item, text };
        }
        return { ...item, src: URL.createObjectURL(file) };
      }
      return { ...item, needsReselect: true, handle };
    } catch {
      return { ...item, needsReselect: true };
    }
  }

  // ref.type === 'session': bytes only ever existed for that page instance,
  // so there's nothing left to restore automatically.
  return { ...item, needsReselect: true };
}

export function revokeIfBlob(item: ContentItem | null | undefined): void {
  if (item?.src?.startsWith('blob:')) {
    URL.revokeObjectURL(item.src);
  }
}

/** `toPersisted`, mapped over a whole slot's item list. */
export function toPersistedList(items: ContentItem[]): ContentItem[] {
  return items.map(toPersisted);
}

/** `hydrate`, mapped over a whole slot's item list (dropping any that hydrate to null). */
export async function hydrateList(items: ContentItem[]): Promise<ContentItem[]> {
  if (items.length === 0) return [];
  const hydrated = await Promise.all(items.map((item) => hydrate(item)));
  return hydrated.filter((item): item is ContentItem => item !== null);
}

/**
 * Reads whatever is stored under a slot's key and returns a well-formed
 * `SlotState`, migrating the single-item shape used before multi-item
 * carousels existed (a bare `ContentItem`, recognizable by its `kind`
 * field) by wrapping it as a one-item list. Anything else unrecognizable
 * (or nothing stored yet) becomes an empty slot.
 */
export function normalizeSlotState(raw: unknown): SlotState {
  if (raw && typeof raw === 'object') {
    const candidate = raw as Partial<SlotState> & Partial<ContentItem>;
    if (Array.isArray(candidate.items)) {
      return { items: candidate.items, activeIndex: candidate.activeIndex ?? 0 };
    }
    if (typeof candidate.kind === 'string') {
      // Legacy pre-carousel shape: a single ContentItem stored directly.
      return { items: [raw as ContentItem], activeIndex: 0 };
    }
  }
  return { ...EMPTY_SLOT_STATE };
}

/** Clamps an index into `[0, length - 1]` (or 0 for an empty list). */
export function clampSlotIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return Math.min(Math.max(index, 0), length - 1);
}
