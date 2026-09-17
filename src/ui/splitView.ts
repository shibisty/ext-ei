// Pure math lives separately from the DOM wiring below so it can be unit
// tested without a browser.

export const MIN_RATIO = 0.15;
export const MAX_RATIO = 0.85;

/** Clamps a split ratio to a sane range so neither slot can be dragged to zero height. */
export function clampRatio(ratio: number): number {
  if (Number.isNaN(ratio) || !Number.isFinite(ratio)) return 0.5;
  return Math.min(MAX_RATIO, Math.max(MIN_RATIO, ratio));
}

/** Converts a pointer's viewport Y position into a clamped split ratio for `containerRect`. */
export function ratioFromPointer(containerRect: { top: number; height: number }, clientY: number): number {
  if (containerRect.height <= 0) return 0.5;
  const y = clientY - containerRect.top;
  return clampRatio(y / containerRect.height);
}

export interface SplitDividerHandle {
  destroy(): void;
}

/**
 * Wires up a divider element that reports a new split ratio (0..1, the
 * fraction of `container`'s height given to the slot above the divider) as
 * the user drags it, plus arrow-key nudging for accessibility.
 */
export function attachSplitDivider(
  container: HTMLElement,
  divider: HTMLElement,
  getRatio: () => number,
  onChange: (ratio: number) => void,
): SplitDividerHandle {
  let dragging = false;

  const onPointerDown = (e: PointerEvent) => {
    dragging = true;
    divider.setPointerCapture(e.pointerId);
    divider.classList.add('dragging');
  };

  const onPointerMove = (e: PointerEvent) => {
    if (!dragging) return;
    const rect = container.getBoundingClientRect();
    onChange(ratioFromPointer(rect, e.clientY));
  };

  const endDrag = () => {
    dragging = false;
    divider.classList.remove('dragging');
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const step = 0.02;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      onChange(clampRatio(getRatio() - step));
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      onChange(clampRatio(getRatio() + step));
    }
  };

  divider.addEventListener('pointerdown', onPointerDown);
  divider.addEventListener('pointermove', onPointerMove);
  divider.addEventListener('pointerup', endDrag);
  divider.addEventListener('pointercancel', endDrag);
  divider.addEventListener('keydown', onKeyDown);

  return {
    destroy() {
      divider.removeEventListener('pointerdown', onPointerDown);
      divider.removeEventListener('pointermove', onPointerMove);
      divider.removeEventListener('pointerup', endDrag);
      divider.removeEventListener('pointercancel', endDrag);
      divider.removeEventListener('keydown', onKeyDown);
    },
  };
}
