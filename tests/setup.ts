// jsdom doesn't implement IndexedDB; fake-indexeddb provides a real
// in-memory implementation so tests exercising `platform/fileStore.ts` (and
// anything that depends on it, like `hydrate`) run against the real code
// path instead of a mock.
import 'fake-indexeddb/auto';
import { Blob as NodeBlob, File as NodeFile } from 'node:buffer';

// fake-indexeddb clones every value on insert via the platform's real
// `structuredClone` (per the IndexedDB spec — see its `cloneValueForInsertion`).
// Node's native `structuredClone` only recognizes *its own* native Blob
// implementation as "a Blob" (an internal engine check, not an `instanceof`
// one) — jsdom's separate Blob/File classes silently clone down to an empty
// plain object instead. Node's `node:buffer` Blob/File are otherwise
// faithful, spec-compliant stand-ins (name/type/size/`text()`/`arrayBuffer()`
// all behave the same as the browser's), so swapping the globals for them
// is what lets `platform/fileStore.ts`'s blob storage (and anything built on
// it, like `hydrate`'s `ref.type === 'blob'` branch) round-trip real bytes in
// tests instead of silently losing them. Must happen before any test
// constructs a `File`/`Blob` or touches IndexedDB.
globalThis.Blob = NodeBlob as unknown as typeof Blob;
globalThis.File = NodeFile as unknown as typeof File;

// jsdom's Blob/File implementation is missing a few browser APIs the app
// relies on (`Blob#text()`, `URL.createObjectURL`/`revokeObjectURL`). These
// lightweight polyfills let tests exercise the real code paths (text file
// reading, object-URL creation) instead of mocking around them — kept as a
// harmless no-op now that `Blob` above is Node's own (which already has
// `text()`), in case that ever changes.
if (typeof Blob.prototype.text !== 'function') {
  Blob.prototype.text = function (this: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error);
      reader.readAsText(this);
    });
  };
}

if (typeof URL.createObjectURL !== 'function') {
  let counter = 0;
  URL.createObjectURL = () => `blob:mock-${++counter}`;
}

if (typeof URL.revokeObjectURL !== 'function') {
  URL.revokeObjectURL = () => {};
}
