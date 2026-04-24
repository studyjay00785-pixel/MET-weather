import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api/meteoalarm': {
        target: 'https://feeds.meteoalarm.org',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/meteoalarm/, '/feeds/meteoalarm-legacy-atom-belgium'),
      },
    },
  },
})
