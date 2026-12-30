import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { loadEnv } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vitest/config'

export default defineConfig(({ command, mode }) => {
  // Sin la dirección de la API, la PWA se compilaría igual y fallaría en el teléfono del cliente.
  if (command === 'build' && !loadEnv(mode, process.cwd()).VITE_API_URL) {
    throw new Error('Falta VITE_API_URL: copia .env.example como .env.local, o defínela en el hosting')
  }
  return {
    plugins: [
      react(),
      VitePWA({
        // La persona decide cuándo pasar a la versión nueva: recargar solo borraría lo que está escribiendo.
        registerType: 'prompt',
        includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
        manifest: {
          name: 'AmaiCoin',
          short_name: 'AmaiCoin',
          description: 'Pide en el carrito de tu escuela y retira sin hacer fila.',
          lang: 'es-EC',
          id: '/',
          start_url: '/',
          display: 'standalone',
          theme_color: '#3b1235',
          background_color: '#fbeff4',
          icons: [
            { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
            { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          ],
        },
        workbox: {
          // Solo los archivos de la PWA. Nada de la API: un pedido o un saldo guardado podría ser viejo (SAD 6.1).
          globPatterns: ['**/*.{js,css,html,woff2}'], // los íconos ya los agrega el manifest
          globIgnores: ['**/*-{latin-ext,cyrillic,extra}-*.woff2'],
          navigateFallback: '/index.html',
        },
      }),
    ],
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
    server: { port: 5173, strictPort: true }, // el origen que el backend acepta en desarrollo
    test: {
      environment: 'jsdom',
      setupFiles: './src/test/setup.ts',
      restoreMocks: true,
      unstubGlobals: true,
      env: { VITE_API_URL: 'http://api.prueba', VITE_GOOGLE_CLIENT_ID: '' },
    },
  }
})
