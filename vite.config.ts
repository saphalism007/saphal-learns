/// <reference types="vitest" />
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const pkg = JSON.parse(readFileSync('./package.json', 'utf8')) as { version: string };
const BUILT_AT = new Date().toISOString();

/*
  Build code: the git commit the build came from, so the version shown in the
  app can be matched against the commit reported in chat and on GitHub.
  "+local" marks a build made from uncommitted changes; deploys refuse those.
*/
function buildId(): string {
  try {
    const hash = execSync('git rev-parse --short=7 HEAD', { encoding: 'utf8' }).trim();
    const dirty = execSync('git status --porcelain', { encoding: 'utf8' }).trim() !== '';
    return dirty ? `${hash}+local` : hash;
  } catch {
    return 'local';
  }
}
const BUILD = buildId();

/*
  Emits version.json beside the app. The update check fetches it with
  no-store and compares it against the version compiled into the bundle.
*/
function versionFile() {
  return {
    name: 'saphal-learns-version',
    generateBundle(this: { emitFile: (f: { type: 'asset'; fileName: string; source: string }) => void }) {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: JSON.stringify({ version: pkg.version, build: BUILD, builtAt: BUILT_AT }, null, 2),
      });
    },
  };
}

/*
  Emits assets.json: every built file the app needs offline. After the
  service worker starts, the app asks it to cache these, so screens never
  opened before still work without a connection. The optional AI library is
  left out; it only loads when the owner turns AI on.
*/
type OutFile = { type: 'chunk' | 'asset'; fileName: string; moduleIds?: string[] };
function offlineList() {
  return {
    name: 'saphal-learns-offline-list',
    generateBundle(this: { emitFile: (f: { type: 'asset'; fileName: string; source: string }) => void }, _o: unknown, bundle: Record<string, OutFile>) {
      const files = Object.values(bundle)
        .filter((f) => !f.fileName.endsWith('.map') && f.fileName !== 'version.json')
        .filter((f) => !(f.type === 'chunk' && (f.moduleIds ?? []).some((id) => id.includes('@anthropic-ai'))))
        .map((f) => `./${f.fileName}`);
      this.emitFile({ type: 'asset', fileName: 'assets.json', source: JSON.stringify(files) });
    },
  };
}

export default defineConfig({
  // Relative base: the same build runs from disk, a LAN address and GitHub Pages.
  base: './',
  plugins: [react(), versionFile(), offlineList()],
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __BUILT_AT__: JSON.stringify(BUILT_AT),
    __BUILD_ID__: JSON.stringify(BUILD),
  },
  server: { host: true, port: 5174, allowedHosts: ['.local'] },
  preview: { host: true, port: 4174, allowedHosts: ['.local'] },
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('node_modules/react')) return 'vendor-react';
          if (id.includes('node_modules/minisearch')) return 'vendor-search';
          if (id.includes('node_modules/lucide-react')) return 'vendor-icons';
          if (id.includes('/src/content/lessons')) return 'content-lessons';
          if (id.includes('/src/content/')) return 'content-data';
          return undefined;
        },
      },
    },
  },
  test: { environment: 'node', include: ['src/**/*.test.ts', 'tests/**/*.test.ts'] },
});
