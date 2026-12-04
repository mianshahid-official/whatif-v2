import { resolve } from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        render: resolve(__dirname, 'render.html'),
        topic_001: resolve(__dirname, 'topic_001.html'),
        topic_002: resolve(__dirname, 'topic_002.html'),
        topic_003: resolve(__dirname, 'topic_003.html'),
      },
    },
  },
});
