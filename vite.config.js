import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Workaround for Vite's "#" path bug when the workspace folder contains "#" (e.g. divicos#3)
function hashPathFix() {
  const exts = ['.jsx', '.js', '.css', '.json'];
  return {
    name: 'hash-path-fix',
    enforce: 'pre',
    resolveId(source, importer) {
      if (!importer || (!source.startsWith('./') && !source.startsWith('../'))) return null;
      const cleanImporter = importer.split('?')[0];
      const base = path.resolve(path.dirname(cleanImporter), source);
      if (fs.existsSync(base) && fs.statSync(base).isFile()) return base;
      for (const ext of exts) {
        if (fs.existsSync(base + ext)) return base + ext;
      }
      for (const ext of exts) {
        const idx = path.join(base, 'index' + ext);
        if (fs.existsSync(idx)) return idx;
      }
      return null;
    },
  };
}

export default defineConfig({
  plugins: [hashPathFix(), react()],
});
