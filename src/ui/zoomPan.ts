/** Zoom level + pan offset for a single image preview. */
export interface ZoomPanState {
  scale: number;
  x: number;
  y: number;
}

/**
 * Wheel-to-zoom (centered on the cursor) + drag-to-pan for a single <img>.
 * Restores `initial` on mount (so re-showing a slide keeps its zoom/pan
 * instead of resetting to 1x), and reports settled changes via `onChange`
 * (debounced, so a caller can persist it without writing on every
 * wheel/pointermove event). Returns a cleanup function that removes all
 * listeners it attached, so a panel can call it when a preview is replaced.
 */
export function attachImageZoomPan(
  container: HTMLElement,
  img: HTMLImageElement,
  initial?: ZoomPanState,
  onChange?: (state: ZoomPanState) => void,
): () => void {
  const MIN_SCALE = 1;
  const MAX_SCALE = 8;
  let scale = initial && initial.scale >= MIN_SCALE ? initial.scale : 1;
  let x = initial?.x ?? 0;
  let y = initial?.y ?? 0;
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let panStartX = 0;
  let panStartY = 0;
  let changeTimer: ReturnType<typeof setTimeout> | null = null;

  function apply(): void {
    img.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    container.classList.toggle('zoomed', scale > MIN_SCALE);
  }

  function notifyChange(): void {
    if (!onChange) return;
    if (changeTimer) clearTimeout(changeTimer);
    changeTimer = setTimeout(() => onChange({ scale, x, y }), 150);
  }

  const onWheel = (e: WheelEvent) => {
    e.preventDefault();
    const rect = container.getBoundingClientRect();
    const cx = e.clientX - rect.left - rect.width / 2;
    const cy = e.clientY - rect.top - rect.height / 2;
    const prevScale = scale;
    const delta = -e.deltaY * 0.0015;
    scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale * (1 + delta)));
    const factor = scale / prevScale;
    x = cx - (cx - x) * factor;
    y = cy - (cy - y) * factor;
    if (scale === MIN_SCALE) {
      x = 0;
      y = 0;
    }
    apply();
    notifyChange();
  };

  const onPointerDown = (e: PointerEvent) => {
    if (scale <= MIN_SCALE) return;
    e.preventDefault();
    dragging = true;
    container.classList.add('dragging');
    startX = e.clientX;
    startY = e.clientY;
    panStartX = x;
    panStartY = y;
    container.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent) => {
    if (!dragging) return;
    e.preventDefault();
    x = panStartX + (e.clientX - startX);
    y = panStartY + (e.clientY - startY);
    apply();
  };

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    container.classList.remove('dragging');
    notifyChange();
  };

  const onDblClick = () => {
    scale = 1;
    x = 0;
    y = 0;
    apply();
    notifyChange();
  };

  container.addEventListener('wheel', onWheel, { passive: false });
  container.addEventListener('pointerdown', onPointerDown);
  container.addEventListener('pointermove', onPointerMove);
  container.addEventListener('pointerup', endDrag);
  container.addEventListener('pointercancel', endDrag);
  container.addEventListener('pointerleave', endDrag);
  container.addEventListener('dblclick', onDblClick);

  // Reflect a restored zoom/pan immediately — otherwise a persisted scale > 1
  // would only apply the next time the user touches the wheel/drag.
  apply();

  return () => {
    if (changeTimer) clearTimeout(changeTimer);
    container.removeEventListener('wheel', onWheel);
    container.removeEventListener('pointerdown', onPointerDown);
    container.removeEventListener('pointermove', onPointerMove);
    container.removeEventListener('pointerup', endDrag);
    container.removeEventListener('pointercancel', endDrag);
    container.removeEventListener('pointerleave', endDrag);
    container.removeEventListener('dblclick', onDblClick);
  };
}
