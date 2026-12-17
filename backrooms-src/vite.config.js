import { defineConfig } from 'vite';

// Output goes to ../backrooms so the GitHub Pages hub can link to ./backrooms/.
// base './' keeps every asset path relative, matching the other game pages.
export default defineConfig({
  base: './',
  publicDir: 'public',
  build: {
    outDir: '../backrooms',
    assetsDir: 'assets',
    emptyOutDir: true,
    target: 'es2022',
    chunkSizeWarningLimit: 1600,
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
  },
});
