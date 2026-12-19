import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: '/SONORA/',
  plugins: [
    react(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@sonora/ui': path.resolve(__dirname, './packages/ui/src'),
      '@sonora/player': path.resolve(__dirname, './packages/player/src'),
      '@sonora/library': path.resolve(__dirname, './packages/library/src'),
      '@sonora/themes': path.resolve(__dirname, './packages/themes/src'),
      '@sonora/shared': path.resolve(__dirname, './packages/shared/src')
    },
    // Ensure Vite uses the TypeScript source files directly
    dedupe: ['react', 'react-dom', '@sonora/ui', '@sonora/player', '@sonora/library', '@sonora/themes', '@sonora/shared']
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom', 'zustand', 'lucide-react']
        }
      }
    }
  },
  server: {
    port: 3000,
    host: true
  }
});