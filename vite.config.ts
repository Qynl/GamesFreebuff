import { defineConfig } from 'vite';

export default defineConfig({
  // Relative base: the build runs from a subfolder on GitHub Pages (e.g. /after-rain/) as well as from the root.
  base: './',
  server: { host: '0.0.0.0', port: 3006 },
  preview: { host: '0.0.0.0', port: 3006 },
  build: { target: 'es2022', chunkSizeWarningLimit: 1800 },
});
