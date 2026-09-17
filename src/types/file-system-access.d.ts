// TypeScript's bundled lib.dom.d.ts ships a partial File System Access API
// (it has `FileSystemFileHandle` with `getFile()`, but not the permission
// methods, and no `window.showOpenFilePicker`). This fills in just the
// pieces the extension actually uses. Firefox doesn't implement this API at
// all — code paths that call it always feature-test first (`supportsFSAccess`).

export {};

declare global {
  type FileSystemPermissionMode = 'read' | 'readwrite';

  interface FileSystemHandlePermissionDescriptor {
    mode?: FileSystemPermissionMode;
  }

  interface FileSystemFileHandle {
    queryPermission(descriptor?: FileSystemHandlePermissionDescriptor): Promise<PermissionState>;
    requestPermission(descriptor?: FileSystemHandlePermissionDescriptor): Promise<PermissionState>;
  }

  interface OpenFilePickerOptions {
    multiple?: boolean;
    excludeAcceptAllOption?: boolean;
    types?: Array<{ description?: string; accept: Record<string, string[]> }>;
  }

  interface Window {
    showOpenFilePicker(options?: OpenFilePickerOptions): Promise<FileSystemFileHandle[]>;
  }
}
