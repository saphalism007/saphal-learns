/// <reference types="vitest" />
import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const pkg = JSON.parse(readFileSync('./package.json', 'utf8')) as { version: string };
const BUILT_AT = new Date().toISOString();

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
        source: JSON.stringify({ version: pkg.version, builtAt: BUILT_AT }, null, 2),
      });
    },
  };
}

export default defineConfig({
  // Relative base: the same build runs from disk, a LAN address and GitHub Pages.
  base: './',
  plugins: [react(), versionFile()],
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __BUILT_AT__: JSON.stringify(BUILT_AT),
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
