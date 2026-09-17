import { defineConfig, type Plugin } from 'vite';
import { resolve } from 'node:path';
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, createWriteStream, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { ZipArchive } from 'archiver';

const require = createRequire(import.meta.url);
const pkg = require('./package.json') as { version: string };

const projectRoot = resolve(__dirname);
type Target = 'chrome' | 'firefox';

/**
 * Zips `srcDir`'s *contents* (not the folder itself) to `zipPath`, so
 * `manifest.json` lands at the zip's root — both the Chrome Web Store's
 * "Load unpacked"-equivalent upload and addons.mozilla.org require that,
 * not a zip containing a single top-level folder. Source maps are left out:
 * they're only useful for local debugging against the unpacked `dist/`
 * folder, and stores don't need them in the uploaded package.
 */
function zipDirectory(srcDir: string, zipPath: string): Promise<number> {
  return new Promise((resolvePromise, reject) => {
    const output = createWriteStream(zipPath);
    const archive = new ZipArchive({ zlib: { level: 9 } });

    output.on('close', () => resolvePromise(archive.pointer()));
    archive.on('warning', (err: Error & { code?: string }) => {
      if (err.code !== 'ENOENT') reject(err);
    });
    archive.on('error', (err: Error) => reject(err));

    archive.pipe(output);
    archive.glob('**/*', { cwd: srcDir, dot: true, ignore: ['**/*.map'] });
    void archive.finalize();
  });
}

/** Copies the icons + the target-specific manifest.json into the build output, then packages a store-ready zip. */
function extensionAssets(target: Target): Plugin {
  return {
    name: 'embed-inserter:extension-assets',
    apply: 'build',
    async closeBundle() {
      const outDir = resolve(projectRoot, 'dist', target);
      mkdirSync(resolve(outDir, 'icons'), { recursive: true });
      for (const size of [16, 48, 128]) {
        copyFileSync(
          resolve(projectRoot, `icons/icon${size}.png`),
          resolve(outDir, `icons/icon${size}.png`),
        );
      }

      const manifestPath = resolve(projectRoot, `manifest/manifest.${target}.json`);
      const manifest = JSON.parse(readFileSync(manifestPath, 'utf-8')) as Record<string, unknown>;
      manifest.version = pkg.version;
      writeFileSync(resolve(outDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);

      const zipPath = resolve(projectRoot, 'dist', `embed-inserter-${target}-v${pkg.version}.zip`);
      const bytes = await zipDirectory(outDir, zipPath);
      const kb = (bytes / 1024).toFixed(1);
      const relZipPath = `dist/embed-inserter-${target}-v${pkg.version}.zip`;
      this.info(`Packaged ${target} store zip → ${relZipPath} (${kb} kB)`);
      // Sanity check: a near-empty zip almost always means the glob missed
      // the output directory (e.g. it didn't exist yet), not a genuinely
      // tiny extension.
      if (statSync(zipPath).size < 500) {
        this.warn(`${relZipPath} looks suspiciously small (${bytes} bytes) — check that ${outDir} was built first.`);
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const target: Target = mode === 'firefox' ? 'firefox' : 'chrome';

  return {
    root: resolve(projectRoot, 'src/pages'),
    base: './',
    publicDir: false,
    resolve: {
      alias: {
        '@': resolve(projectRoot, 'src'),
      },
    },
    define: {
      __TARGET__: JSON.stringify(target),
    },
    build: {
      outDir: resolve(projectRoot, 'dist', target),
      emptyOutDir: true,
      target: 'es2022',
      sourcemap: mode !== 'production',
      rollupOptions: {
        input: {
          popup: resolve(projectRoot, 'src/pages/popup.html'),
          sidebar: resolve(projectRoot, 'src/pages/sidebar.html'),
          background: resolve(projectRoot, `src/background/background.${target}.ts`),
        },
        output: {
          entryFileNames: '[name].js',
          chunkFileNames: 'chunks/[name].js',
          assetFileNames: 'assets/[name][extname]',
        },
      },
    },
    plugins: [extensionAssets(target)],
  };
});
