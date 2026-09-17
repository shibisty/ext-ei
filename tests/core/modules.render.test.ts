import { describe, it, expect, vi } from 'vitest';
import { videoModule } from '@/core/modules/video';
import { imageModule } from '@/core/modules/image';
import { docModule } from '@/core/modules/doc';
import type { RenderContext } from '@/core/types';

function fakeCtx(onUpdate: RenderContext['onUpdate'] = vi.fn()): RenderContext {
  return { locale: (key) => key, onUpdate };
}

describe('videoModule.render', () => {
  it('renders a <video> reflecting the item.loop flag', () => {
    const container = document.createElement('div');
    videoModule.render(container, { kind: 'video', src: 'x.mp4', loop: true }, fakeCtx());
    const video = container.querySelector('video');
    expect(video).not.toBeNull();
    expect(video!.loop).toBe(true);
  });

  it('clicking the loop toggle flips video.loop and calls onUpdate with the new value', () => {
    const onUpdate = vi.fn();
    const container = document.createElement('div');
    videoModule.render(container, { kind: 'video', src: 'x.mp4', loop: false }, fakeCtx(onUpdate));
    const video = container.querySelector('video')!;
    const toggle = container.querySelector<HTMLButtonElement>('.loop-toggle')!;

    expect(video.loop).toBe(false);
    toggle.click();
    expect(video.loop).toBe(true);
    expect(onUpdate).toHaveBeenCalledWith({ loop: true });

    toggle.click();
    expect(video.loop).toBe(false);
    expect(onUpdate).toHaveBeenCalledWith({ loop: false });
  });

  it('defaults loop to false when not set on the item', () => {
    const container = document.createElement('div');
    videoModule.render(container, { kind: 'video', src: 'x.mp4' }, fakeCtx());
    expect(container.querySelector('video')!.loop).toBe(false);
  });
});

describe('imageModule.render', () => {
  it('renders an <img> with the item src/label and returns a cleanup function', () => {
    const container = document.createElement('div');
    const cleanup = imageModule.render(container, { kind: 'image', src: 'cat.png', label: 'A cat' }, fakeCtx());
    const img = container.querySelector('img')!;
    expect(img.src).toContain('cat.png');
    expect(img.alt).toBe('A cat');
    expect(typeof cleanup).toBe('function');
    expect(() => cleanup!()).not.toThrow();
  });
});

describe('docModule.render', () => {
  it('renders an iframe for a PDF src', () => {
    const container = document.createElement('div');
    docModule.render(container, { kind: 'doc', src: 'https://example.com/report.pdf', label: 'report.pdf' }, fakeCtx());
    expect(container.querySelector('iframe.doc-frame')).not.toBeNull();
  });

  it('renders a download link for a blob: src', () => {
    const container = document.createElement('div');
    docModule.render(container, { kind: 'doc', src: 'blob:abc', label: 'file.docx' }, fakeCtx());
    const link = container.querySelector<HTMLAnchorElement>('.doc-open')!;
    expect(link.download).toBe('file.docx');
  });

  it('renders an "open in new tab" link for a remote non-PDF src', () => {
    const container = document.createElement('div');
    docModule.render(container, { kind: 'doc', src: 'https://example.com/file.zip', label: 'file.zip' }, fakeCtx());
    const link = container.querySelector<HTMLAnchorElement>('.doc-open')!;
    expect(link.target).toBe('_blank');
  });
});
