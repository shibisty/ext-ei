import type { ContentItem } from './types';
import { cleanupItemRefs } from './persistence';

/** One window's content, captured just before a change — `items` must already be an independent, duplicated-ref snapshot (see `core/persistence.ts#duplicateItemRefs`) by the time it's pushed, since the live window's own copies may be deleted the moment after this is captured. */
export interface UndoEntry {
  /** Which window this entry belongs to — the same storage key `Panel`/`App` already use (`embedInserter:last` for the single/top window, `embedInserter:slot:bottom` for the bottom one). Ctrl+Z always undoes whichever window changed most recently, so this is how the restore gets routed back to the right one. */
  storageKey: string;
  items: ContentItem[];
  activeIndex: number;
}

/** Caps how many steps of history are kept — each entry owns its own duplicated IndexedDB copies, so this also bounds how much of that accumulates. */
const MAX_ENTRIES = 50;

/**
 * A plain capped stack of window snapshots. There's exactly one of these for
 * undo and one for redo, both owned by `App` and shared across both windows
 * (per how this was scoped: one global history, not one per window) — this
 * class only manages the stack mechanics (push/pop/cap/clear) and releasing
 * whatever durable storage falls off the end; it knows nothing about
 * `Panel` or how an entry actually gets restored (see `App`'s
 * `performHistoryMove`).
 */
export class UndoStack {
  private entries: UndoEntry[] = [];

  push(entry: UndoEntry): void {
    this.entries.push(entry);
    if (this.entries.length > MAX_ENTRIES) {
      const evicted = this.entries.shift();
      evicted?.items.forEach((item) => cleanupItemRefs(item));
    }
  }

  pop(): UndoEntry | undefined {
    return this.entries.pop();
  }

  get canPop(): boolean {
    return this.entries.length > 0;
  }

  /** Releases every remaining entry's duplicated storage and empties the stack — called on the redo side whenever a fresh (non-undo/redo) change happens, same as any other undo/redo implementation invalidating "forward" history the moment a new branch is taken. */
  clear(): void {
    this.entries.forEach((entry) => entry.items.forEach((item) => cleanupItemRefs(item)));
    this.entries = [];
  }
}
