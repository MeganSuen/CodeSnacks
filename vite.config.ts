import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      injectRegister: 'auto',
      registerType: 'autoUpdate',
      includeAssets: ['apple-touch-icon-v3.png'],
      manifest: {
        id: '/',
        name: 'CodeSnacks',
        short_name: 'CodeSnacks',
        description: '一次一小口，慢慢看懂 Python 代码。',
        lang: 'zh-CN',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        orientation: 'portrait-primary',
        background_color: '#fff4cf',
        theme_color: '#fff4cf',
        icons: [
          {
            src: '/icons/icon-192-v3.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/icons/icon-512-v3.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        cleanupOutdatedCaches: true,
        globPatterns: ['**/*.{js,css,html,svg,png}'],
        navigateFallback: 'index.html',
      },
    }),
  ],
})

