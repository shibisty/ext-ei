import { describe, it, expect, beforeAll, beforeEach, afterEach, vi } from 'vitest';
import { Panel } from '@/ui/panel';
import { getStorage, MemoryStorageAdapter, setStorage } from '@/platform/storage';
import { registerDefaultModules } from '@/core/modules';

describe('Panel — configurable autoplay speed', () => {
  beforeAll(() => {
    registerDefaultModules();
  });

  beforeEach(() => {
    setStorage(new MemoryStorageAdapter());
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('advances after the configured autoplaySeconds, not the old fixed 5s default', async () => {
    await getStorage().set('speed-slot', {
      items: [
        { kind: 'iframe', src: 'https://example.com/one', label: 'one' },
        { kind: 'iframe', src: 'https://example.com/two', label: 'two' },
      ],
      activeIndex: 0,
    });

    const root = document.createElement('div');
    const panel = new Panel({ storageKey: 'speed-slot', autoplaySeconds: 1 });
    await panel.mount(root);

    const activeDot = () => root.querySelectorAll<HTMLElement>('.carousel-dot')[0];
    expect(activeDot()?.classList.contains('active')).toBe(true);

    // Not yet — just under the configured 1s.
    await vi.advanceTimersByTimeAsync(999);
    expect(activeDot()?.classList.contains('active')).toBe(true);

    // Crosses the 1s mark — advances to slide 2.
    await vi.advanceTimersByTimeAsync(10);
    expect(root.querySelectorAll<HTMLElement>('.carousel-dot')[1]?.classList.contains('active')).toBe(true);
  });

  it('setAutoplaySeconds re-arms the timer with the new interval', async () => {
    await getStorage().set('speed-slot-2', {
      items: [
        { kind: 'iframe', src: 'https://example.com/one', label: 'one' },
        { kind: 'iframe', src: 'https://example.com/two', label: 'two' },
      ],
      activeIndex: 0,
    });

    const root = document.createElement('div');
    // Starts at the old fixed default (5s) — long enough that switching to
    // a 1s setting soon after mount only takes effect if `setAutoplaySeconds`
    // actually restarts the pending timer with the new duration.
    const panel = new Panel({ storageKey: 'speed-slot-2', autoplaySeconds: 5 });
    await panel.mount(root);

    panel.setAutoplaySeconds(1);

    await vi.advanceTimersByTimeAsync(1010);
    expect(root.querySelectorAll<HTMLElement>('.carousel-dot')[1]?.classList.contains('active')).toBe(true);
  });
});
