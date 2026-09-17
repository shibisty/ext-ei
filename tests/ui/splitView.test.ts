import { describe, it, expect } from 'vitest';
import { clampRatio, ratioFromPointer, MIN_RATIO, MAX_RATIO } from '@/ui/splitView';

describe('splitView math', () => {
  describe('clampRatio', () => {
    it('leaves an in-range ratio untouched', () => {
      expect(clampRatio(0.5)).toBe(0.5);
    });

    it('clamps below MIN_RATIO', () => {
      expect(clampRatio(0)).toBe(MIN_RATIO);
      expect(clampRatio(-1)).toBe(MIN_RATIO);
    });

    it('clamps above MAX_RATIO', () => {
      expect(clampRatio(1)).toBe(MAX_RATIO);
      expect(clampRatio(5)).toBe(MAX_RATIO);
    });

    it('falls back to 0.5 for NaN/non-finite input', () => {
      expect(clampRatio(NaN)).toBe(0.5);
      expect(clampRatio(Infinity)).toBe(0.5);
    });
  });

  describe('ratioFromPointer', () => {
    it('computes the fraction of the container height above the pointer', () => {
      const rect = { top: 100, height: 200 };
      expect(ratioFromPointer(rect, 200)).toBeCloseTo(0.5);
      expect(ratioFromPointer(rect, 100)).toBeCloseTo(MIN_RATIO <= 0 ? 0 : MIN_RATIO); // clamped
    });

    it('clamps out-of-range pointer positions', () => {
      const rect = { top: 0, height: 100 };
      expect(ratioFromPointer(rect, -50)).toBe(MIN_RATIO);
      expect(ratioFromPointer(rect, 500)).toBe(MAX_RATIO);
    });

    it('returns 0.5 for a zero-height container to avoid division by zero', () => {
      expect(ratioFromPointer({ top: 0, height: 0 }, 50)).toBe(0.5);
    });
  });
});
