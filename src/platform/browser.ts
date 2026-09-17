/**
 * Firefox exposes a Promise-based `browser.*` global alongside the
 * callback-based `chrome.*` compatibility shim; Chrome only has `chrome.*`,
 * but its storage/tabs/etc. APIs also resolve a Promise when called without
 * a callback (since Chrome 88+, i.e. every MV3 Chrome). Picking whichever
 * global is present lets the rest of the codebase write
 * `await ext.storage.local.get(...)` once and run unmodified on both
 * browsers, with no polyfill dependency needed.
 */
declare const browser: typeof chrome | undefined;

function resolveExt(): typeof chrome {
  if (typeof browser !== 'undefined') return browser;
  if (typeof chrome !== 'undefined') return chrome;
  // No extension APIs available at all — e.g. this module was imported
  // under a plain test runner (Vitest/jsdom) rather than inside a real
  // extension page. Callers in that environment are expected to swap in a
  // `MemoryStorageAdapter` (see platform/storage.ts) instead of exercising
  // this value, so a stub is enough to keep the module importable.
  return undefined as unknown as typeof chrome;
}

export const ext: typeof chrome = resolveExt();

export function isFirefox(): boolean {
  return typeof browser !== 'undefined';
}
