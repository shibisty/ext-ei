import { describe, it, expect, beforeEach, vi } from 'vitest';

// Same reasoning as tests/core/presets.test.ts: mocking the fileStore module
// lets this focus on the stack's own bookkeeping (cap, eviction, clear) —
// the real IndexedDB round-trip for a restored snapshot is covered by
// tests/ui/app.undoRedo.test.ts.
vi.mock('@/platform/fileStore', () => ({
  loadHandle: vi.fn(),
  saveHandle: vi.fn(async () => {}),
  deleteHandle: vi.fn(async () => {}),
  loadBlob: vi.fn(),
  saveBlob: vi.fn(async () => {}),
  deleteBlob: vi.fn(async () => {}),
  makeKey: vi.fn(() => 'k'),
}));

import { UndoStack } from '@/core/undoHistory';
import { deleteBlob } from '@/platform/fileStore';
import type { ContentItem } from '@/core/types';

function item(key: string): ContentItem {
  return { kind: 'image', label: key, ref: { type: 'blob', key } };
}

describe('core/undoHistory — UndoStack', () => {
  beforeEach(() => {
    vi.mocked(deleteBlob).mockReset().mockImplementation(async () => {});
  });

  it('pops entries in LIFO order', () => {
    const stack = new UndoStack();
    stack.push({ storageKey: 'a', items: [], activeIndex: 0 });
    stack.push({ storageKey: 'b', items: [], activeIndex: 0 });
    expect(stack.pop()?.storageKey).toBe('b');
    expect(stack.pop()?.storageKey).toBe('a');
    expect(stack.pop()).toBeUndefined();
  });

  it('canPop reflects whether anything is left', () => {
    const stack = new UndoStack();
    expect(stack.canPop).toBe(false);
    stack.push({ storageKey: 'a', items: [], activeIndex: 0 });
    expect(stack.canPop).toBe(true);
    stack.pop();
    expect(stack.canPop).toBe(false);
  });

  it('clear() releases every remaining entry\'s storage and empties the stack', () => {
    const stack = new UndoStack();
    stack.push({ storageKey: 'a', items: [item('k1')], activeIndex: 0 });
    stack.push({ storageKey: 'b', items: [item('k2')], activeIndex: 0 });

    stack.clear();

    expect(stack.canPop).toBe(false);
    expect(deleteBlob).toHaveBeenCalledWith('k1');
    expect(deleteBlob).toHaveBeenCalledWith('k2');
  });

  it('evicts the oldest entry (releasing its storage) once past the cap', () => {
    const stack = new UndoStack();
    for (let i = 0; i < 51; i++) {
      stack.push({ storageKey: 'a', items: [item(`k${i}`)], activeIndex: 0 });
    }
    // The very first entry (k0) should have been evicted and cleaned up.
    expect(deleteBlob).toHaveBeenCalledWith('k0');
    expect(deleteBlob).not.toHaveBeenCalledWith('k1');
  });
});
