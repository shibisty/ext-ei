// jsdom doesn't implement IndexedDB; fake-indexeddb provides a real
// in-memory implementation so tests exercising `platform/fileStore.ts` (and
// anything that depends on it, like `hydrate`) run against the real code
// path instead of a mock.
import 'fake-indexeddb/auto';

// jsdom's Blob/File implementation is missing a few browser APIs the app
// relies on (`Blob#text()`, `URL.createObjectURL`/`revokeObjectURL`). These
// lightweight polyfills let tests exercise the real code paths (text file
// reading, object-URL creation) instead of mocking around them.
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
