import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig({
    plugins: [
        react(),
        VitePWA({
            registerType: 'autoUpdate',
            includeAssets: ['favicon.ico', 'robots.txt'],
            manifest: {
                name: 'SONORA',
                short_name: 'SONORA',
                description: 'Music belongs to you',
                theme_color: '#171717',
                background_color: '#F5F0E8',
                display: 'standalone',
                scope: '/',
                start_url: '/',
                icons: []
            }
        })
    ],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
            '@sonora/ui': path.resolve(__dirname, '../../packages/ui/src'),
            '@sonora/player': path.resolve(__dirname, '../../packages/player/src'),
            '@sonora/library': path.resolve(__dirname, '../../packages/library/src'),
            '@sonora/themes': path.resolve(__dirname, '../../packages/themes/src'),
            '@sonora/shared': path.resolve(__dirname, '../../packages/shared/src')
        }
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
//# sourceMappingURL=vite.config.js.map