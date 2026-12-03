import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { resolve, relative } from 'node:path';
import { readdirSync, statSync } from 'node:fs';

/**
 * Recursively collect all generated .html entry points in the project root
 * (excluding node_modules, dist, src, scripts, public).
 */
function collectHtmlInputs(dir, rootDir, inputs = {}) {
  const skip = new Set(['node_modules', 'dist', 'src', 'scripts', 'public', '.git', 'base_iter']);
  for (const entry of readdirSync(dir)) {
    if (skip.has(entry)) continue;
    const full = resolve(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      collectHtmlInputs(full, rootDir, inputs);
    } else if (entry.endsWith('.html')) {
      const rel = relative(rootDir, full).replace(/\\/g, '/');
      const key = rel === 'index.html' ? 'index' : rel.replace(/\.html$/, '');
      inputs[key] = full;
    }
  }
  return inputs;
}

export default defineConfig({
  base: './',
  plugins: [tailwindcss()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: collectHtmlInputs(__dirname, __dirname),
    },
  },
});
