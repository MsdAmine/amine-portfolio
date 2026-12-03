import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  optimizeDeps: { entries: ['exhibition.html'] },
  server: { watch: { ignored: ['**/artifacts/**', '**/dist-v3/**'] } },
  build: {
    outDir: 'dist-v3',
    rolldownOptions: { input: 'exhibition.html' },
  },
})
