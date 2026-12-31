import { defineConfig } from 'vite';

export default defineConfig({
  base: './', // relative URLs, so the build works from any folder on any static host
  build: { assetsInlineLimit: 0, chunkSizeWarningLimit: 2000 },
});
