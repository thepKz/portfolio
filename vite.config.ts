import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Lúc chạy dev, form gọi /api/lien-he sẽ được chuyển sang máy chủ nhỏ (npm start).
  server: {
    proxy: {
      '/api': `http://localhost:${process.env.API_PORT || 8080}`,
    },
  },
  build: {
    // Split the two vendor groups that never change alongside app code, so a
    // content edit doesn't invalidate the React or animation runtime in cache.
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          motion: ['gsap', 'lenis'],
        },
      },
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        quietDeps: true,
        silenceDeprecations: [
          'import',
          'color-functions',
          'slash-div',
          'global-builtin',
        ],
      },
    },
  },
})
