import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { attachImageZoomPan } from '@/ui/zoomPan';

function setup() {
  const container = document.createElement('div');
  // jsdom returns a zero rect by default; wheel-zoom math divides by it, so
  // give it a plausible size.
  container.getBoundingClientRect = () =>
    ({ left: 0, top: 0, width: 200, height: 200, right: 200, bottom: 200, x: 0, y: 0, toJSON() {} }) as DOMRect;
  const img = document.createElement('img');
  container.appendChild(img);
  document.body.appendChild(container);
  return { container, img };
}

describe('attachImageZoomPan', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('applies a restored initial zoom/pan immediately, without waiting for interaction', () => {
    const { img } = setup();
    attachImageZoomPan(document.createElement('div'), img, { scale: 2, x: 10, y: -5 });
    expect(img.style.transform).toBe('translate(10px, -5px) scale(2)');
  });

  it('defaults to no zoom/pan when nothing was restored', () => {
    const { img } = setup();
    attachImageZoomPan(document.createElement('div'), img);
    expect(img.style.transform).toBe('translate(0px, 0px) scale(1)');
  });

  it('reports a zoom change via onChange, debounced, after a wheel event', () => {
    const { container, img } = setup();
    const onChange = vi.fn();
    attachImageZoomPan(container, img, undefined, onChange);

    container.dispatchEvent(new WheelEvent('wheel', { deltaY: -100, clientX: 100, clientY: 100 }));
    expect(onChange).not.toHaveBeenCalled();

    vi.advanceTimersByTime(150);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0]![0].scale).toBeGreaterThan(1);
  });

  it('resets to defaults and notifies on double-click', () => {
    const { container, img } = setup();
    const onChange = vi.fn();
    attachImageZoomPan(container, img, { scale: 3, x: 4, y: 4 }, onChange);

    container.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
    vi.advanceTimersByTime(150);

    expect(img.style.transform).toBe('translate(0px, 0px) scale(1)');
    expect(onChange).toHaveBeenCalledWith({ scale: 1, x: 0, y: 0 });
  });

  it('the returned cleanup removes listeners and cancels a pending debounce', () => {
    const { container, img } = setup();
    const onChange = vi.fn();
    const cleanup = attachImageZoomPan(container, img, undefined, onChange);

    container.dispatchEvent(new WheelEvent('wheel', { deltaY: -100, clientX: 100, clientY: 100 }));
    cleanup();
    vi.advanceTimersByTime(200);

    expect(onChange).not.toHaveBeenCalled();
  });
});
