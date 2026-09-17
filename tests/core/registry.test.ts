import { describe, it, expect, beforeEach } from 'vitest';
import { resetRegistry, registerModule, resolveInput, classifyFile, iconFor, getModule } from '@/core/registry';
import { registerDefaultModules } from '@/core/modules';

describe('registry', () => {
  beforeEach(() => {
    resetRegistry();
    registerDefaultModules();
  });

  describe('resolveInput', () => {
    it('returns null for empty input', () => {
      expect(resolveInput('')).toBeNull();
      expect(resolveInput('   ')).toBeNull();
    });

    it('resolves a direct image URL', () => {
      const result = resolveInput('https://example.com/cat.png');
      expect(result).toEqual({ kind: 'image', src: 'https://example.com/cat.png', label: 'cat.png' });
    });

    it('resolves a direct video URL', () => {
      const result = resolveInput('https://example.com/clip.mp4?x=1');
      expect(result?.kind).toBe('video');
      expect(result?.label).toBe('clip.mp4');
    });

    it('resolves a direct audio URL', () => {
      const result = resolveInput('https://example.com/song.mp3');
      expect(result?.kind).toBe('audio');
    });

    it('resolves a document URL', () => {
      const result = resolveInput('https://example.com/report.pdf');
      expect(result?.kind).toBe('doc');
    });

    it('resolves a text-extension URL as doc (no cross-origin fetch)', () => {
      const result = resolveInput('https://example.com/notes.txt');
      expect(result?.kind).toBe('doc');
    });

    it('extracts the src from an <iframe> snippet', () => {
      const result = resolveInput('<iframe src="https://example.com/embed" width="640"></iframe>');
      expect(result).toEqual({ kind: 'iframe', src: 'https://example.com/embed', label: 'https://example.com/embed' });
    });

    it('returns null for an <iframe> snippet with no src', () => {
      expect(resolveInput('<iframe width="640"></iframe>')).toBeNull();
    });

    it('normalizes a YouTube watch URL to its embed form', () => {
      const result = resolveInput('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
      expect(result?.kind).toBe('iframe');
      expect(result?.src).toBe('https://www.youtube.com/embed/dQw4w9WgXcQ');
    });

    it('normalizes a youtu.be short link', () => {
      const result = resolveInput('https://youtu.be/dQw4w9WgXcQ');
      expect(result?.src).toBe('https://www.youtube.com/embed/dQw4w9WgXcQ');
    });

    it('falls back to a generic iframe for any other valid URL', () => {
      const result = resolveInput('https://example.com/some/page');
      expect(result).toEqual({
        kind: 'iframe',
        src: 'https://example.com/some/page',
        label: 'https://example.com/some/page',
      });
    });

    it('returns null for garbage input', () => {
      expect(resolveInput('not a url at all!!')).toBeNull();
    });
  });

  describe('classifyFile', () => {
    it('classifies an image file by MIME type', () => {
      const file = new File(['x'], 'photo.jpg', { type: 'image/jpeg' });
      expect(classifyFile(file)).toEqual({ kind: 'image', label: 'photo.jpg' });
    });

    it('classifies a video file by extension when MIME type is missing', () => {
      const file = new File(['x'], 'movie.mp4', { type: '' });
      expect(classifyFile(file)).toEqual({ kind: 'video', label: 'movie.mp4' });
    });

    it('classifies a text file', () => {
      const file = new File(['hello'], 'notes.md', { type: 'text/markdown' });
      expect(classifyFile(file)).toEqual({ kind: 'text', label: 'notes.md' });
    });

    it('classifies a PDF as doc', () => {
      const file = new File(['x'], 'file.pdf', { type: 'application/pdf' });
      expect(classifyFile(file)).toEqual({ kind: 'doc', label: 'file.pdf' });
    });

    it('falls back to doc for an unrecognized binary file', () => {
      const file = new File(['x'], 'archive.bin', { type: 'application/octet-stream' });
      expect(classifyFile(file)).toEqual({ kind: 'doc', label: 'archive.bin' });
    });
  });

  it('iconFor returns the registered module icon, or a fallback', () => {
    expect(iconFor('image')).toBe('🖼️');
    expect(iconFor('video')).toBe('🎬');
  });

  it('registerModule throws when a kind is already registered', () => {
    expect(() => registerModule(getModule('image')!)).toThrow(/already registered/);
  });
});
