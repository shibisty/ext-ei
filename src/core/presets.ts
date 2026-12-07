import type { ContentItem, Preset } from './types';
import { getStorage } from '@/platform/storage';
import { duplicateItemRefs, prepareSnapshotForWindow, cleanupItemRefs } from './persistence';

/** All saved presets live under this one key, as a plain array — there's no per-preset key, since the whole list is always read/written together and is expected to stay small. */
const PRESETS_STORAGE_KEY = 'embedInserter:presets';

export async function loadPresets(): Promise<Preset[]> {
  const raw = await getStorage().get<Preset[]>(PRESETS_STORAGE_KEY);
  return Array.isArray(raw) ? raw : [];
}

async function savePresets(presets: Preset[]): Promise<void> {
  await getStorage().set(PRESETS_STORAGE_KEY, presets);
}

function makePresetId(): string {
  return `preset-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Saves a snapshot of one window's current `items`/`activeIndex` (see
 * `Panel.getSnapshot`) as a new named preset. Duplicates every handle/blob
 * ref under a fresh key first (see `duplicateItemRefs`), so the live window
 * and the new preset are fully independent from this point on — clearing or
 * replacing the window afterward never touches the preset, and deleting the
 * preset later never touches the window. Returns the full updated list.
 */
export async function savePreset(
  name: string,
  items: ContentItem[],
  activeIndex: number,
): Promise<Preset[]> {
  const duplicated = await duplicateItemRefs(items);
  const preset: Preset = {
    id: makePresetId(),
    name,
    createdAt: Date.now(),
    items: duplicated,
    activeIndex,
  };
  const presets = [...(await loadPresets()), preset];
  await savePresets(presets);
  return presets;
}

export async function renamePreset(id: string, name: string): Promise<Preset[]> {
  const presets = await loadPresets();
  const next = presets.map((p) => (p.id === id ? { ...p, name } : p));
  await savePresets(next);
  return next;
}

/**
 * Deletes a preset and releases whatever durable storage its own duplicated
 * items own — never the live window's copies, since `savePreset` already
 * split those apart into independent keys.
 */
export async function deletePreset(id: string): Promise<Preset[]> {
  const presets = await loadPresets();
  const target = presets.find((p) => p.id === id);
  target?.items.forEach((item) => cleanupItemRefs(item));
  const next = presets.filter((p) => p.id !== id);
  await savePresets(next);
  return next;
}

/**
 * Prepares a preset's items for inserting into a live window: duplicates its
 * handle/blob refs under fresh keys (same independence reasoning as saving —
 * the window gets its own copies, so clearing it later, or deleting this
 * preset, never corrupts the other) and hydrates them so they're ready to
 * render immediately (see `Panel.replaceAll`).
 */
export async function openPresetItems(preset: Preset): Promise<ContentItem[]> {
  return prepareSnapshotForWindow(preset.items);
}
