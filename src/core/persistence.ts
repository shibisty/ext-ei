import type { ContentItem, SlotState } from './types';
import { EMPTY_SLOT_STATE } from './types';
import { loadHandle, saveHandle, deleteHandle, loadBlob, saveBlob, deleteBlob, makeKey } from '@/platform/fileStore';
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

  if (item.ref.type === 'blob') {
    try {
      const blob = await loadBlob(item.ref.key);
      if (!blob) return { ...item, needsReselect: true };
      if (item.kind === 'text') {
        const file = new File([blob], item.label || 'text file', { type: blob.type });
        const text = await getModule('text')?.readText?.(file);
        return { ...item, text };
      }
      return { ...item, src: URL.createObjectURL(blob) };
    } catch {
      return { ...item, needsReselect: true };
    }
  }

  // ref.type === 'session': bytes only ever existed for that page instance,
  // so there's nothing left to restore automatically.
  return { ...item, needsReselect: true };
}

/**
 * Duplicates whatever durable bytes a handle/blob-backed item owns under a
 * *fresh* key, so the copy is fully independent of wherever the item came
 * from — used both when saving a preset (the live panel's slide and the
 * preset must survive each other's later edits/deletes) and when opening
 * one back into a panel (same reasoning, the other way). A `session`-ref
 * item (or one with no ref at all, like a plain URL) has nothing durable to
 * duplicate and is returned via `toPersisted` unchanged — for a `session`
 * item that means the copy starts out already needing reselection, same as
 * the original would after any reload.
 */
export async function duplicateItemRefs(items: ContentItem[]): Promise<ContentItem[]> {
  return Promise.all(
    items.map(async (item): Promise<ContentItem> => {
      const persisted = toPersisted(item);
      if (!persisted.ref) return persisted;

      if (persisted.ref.type === 'handle') {
        const handle = await loadHandle(persisted.ref.key);
        if (!handle) return persisted; // nothing to duplicate; falls back to needsReselect on next hydrate
        const key = makeKey();
        await saveHandle(key, handle);
        return { ...persisted, ref: { type: 'handle', key } };
      }

      if (persisted.ref.type === 'blob') {
        const blob = await loadBlob(persisted.ref.key);
        if (!blob) return persisted;
        const key = makeKey();
        await saveBlob(key, blob);
        return { ...persisted, ref: { type: 'blob', key } };
      }

      return persisted; // 'session': no durable bytes to duplicate
    }),
  );
}

export function revokeIfBlob(item: ContentItem | null | undefined): void {
  if (item?.src?.startsWith('blob:')) {
    URL.revokeObjectURL(item.src);
  }
}

/**
 * Releases whatever durable IndexedDB storage an item owns (a
 * `FileSystemFileHandle` or a stored `Blob`) — best-effort, never throws.
 * This is about the durable copy in `platform/fileStore`, not the in-memory
 * object URL (`revokeIfBlob` handles that separately); callers that remove
 * an item from the live UI generally want both. Shared by `Panel`'s own
 * cleanup sites and by `core/presets.ts` deleting a saved preset.
 */
export function cleanupItemRefs(item: ContentItem | null | undefined): void {
  if (item?.ref?.type === 'handle') deleteHandle(item.ref.key).catch(() => {});
  if (item?.ref?.type === 'blob') deleteBlob(item.ref.key).catch(() => {});
}

/**
 * Duplicates `items`' handle/blob refs under fresh keys (see
 * `duplicateItemRefs`) and hydrates the result (see `hydrateList`) — turns a
 * stored snapshot (a saved preset, or an undo/redo entry — see
 * `core/presets.ts` and `core/undoHistory.ts`) into something ready to drop
 * straight into a live window via `Panel.replaceAll`, fully independent of
 * wherever it came from.
 */
export async function prepareSnapshotForWindow(items: ContentItem[]): Promise<ContentItem[]> {
  return hydrateList(await duplicateItemRefs(items));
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
