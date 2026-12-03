import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist/widgets',
    emptyOutDir: true,
    rollupOptions: {
      input: 'src/landingEntry.jsx',
      output: {
        entryFileNames: 'landing-widgets.js',
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'landing-widgets.css';
          }
          return 'assets/[name]-[hash][extname]';
        },
      },
    },
  },
});
