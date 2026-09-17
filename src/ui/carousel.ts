// Pure index math for a wrapping carousel, kept separate from the DOM/timer
// wiring in Panel so it can be unit tested without touching the DOM.

/** The index one step forward from `current`, wrapping to 0 past the end. */
export function nextIndex(current: number, length: number): number {
  if (length <= 0) return 0;
  return (current + 1) % length;
}

/** The index one step back from `current`, wrapping to the end before 0. */
export function prevIndex(current: number, length: number): number {
  if (length <= 0) return 0;
  return (current - 1 + length) % length;
}
