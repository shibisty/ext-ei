import { describe, it, expect } from 'vitest';
import { nextIndex, prevIndex } from '@/ui/carousel';

describe('carousel index math', () => {
  describe('nextIndex', () => {
    it('advances by one within range', () => {
      expect(nextIndex(0, 3)).toBe(1);
      expect(nextIndex(1, 3)).toBe(2);
    });

    it('wraps from the last item back to the first', () => {
      expect(nextIndex(2, 3)).toBe(0);
    });

    it('returns 0 for an empty or invalid length', () => {
      expect(nextIndex(0, 0)).toBe(0);
      expect(nextIndex(5, -1)).toBe(0);
    });

    it('is a no-op cycle of length 1', () => {
      expect(nextIndex(0, 1)).toBe(0);
    });
  });

  describe('prevIndex', () => {
    it('steps back by one within range', () => {
      expect(prevIndex(2, 3)).toBe(1);
      expect(prevIndex(1, 3)).toBe(0);
    });

    it('wraps from the first item back to the last', () => {
      expect(prevIndex(0, 3)).toBe(2);
    });

    it('returns 0 for an empty or invalid length', () => {
      expect(prevIndex(0, 0)).toBe(0);
      expect(prevIndex(5, -1)).toBe(0);
    });

    it('is a no-op cycle of length 1', () => {
      expect(prevIndex(0, 1)).toBe(0);
    });
  });
});
