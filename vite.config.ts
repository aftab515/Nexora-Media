import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Every page is its own HTML file, so each has its own title and description.
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: ['index.html', 'dental-clinic-marketing.html', 'beauty-brand-marketing.html', 'restaurant-marketing.html'],
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
