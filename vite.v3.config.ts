import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import { extname } from 'node:path'
import type { IncomingMessage, ServerResponse } from 'node:http'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function v3Navigation(): Plugin {
  const serveExhibition = (request: IncomingMessage, _response: ServerResponse, next: () => void) => {
    const url = new URL(request.url ?? '/', 'http://localhost')
    const navigation = ['GET', 'HEAD'].includes(request.method ?? '') && request.headers.accept?.includes('text/html')
    const internal = /^\/(?:@|src\/|node_modules\/|artifacts\/)/.test(url.pathname)
    // Scope HTML fallback to the V3 server. The ordinary V2 config/entry are untouched.
    if (navigation && !internal && !extname(url.pathname)) request.url = '/exhibition.html' + url.search
    next()
  }
  return {
    name: 'v3-navigation',
    configureServer(server) { server.middlewares.use(serveExhibition) },
    configurePreviewServer(server) { server.middlewares.use(serveExhibition) },
  }
}

export default defineConfig({
  plugins: [v3Navigation(), react(), tailwindcss()],
  optimizeDeps: { entries: ['exhibition.html'] },
  server: { watch: { ignored: ['**/artifacts/**', '**/dist-v3/**'] } },
  build: {
    outDir: 'dist-v3',
    rolldownOptions: { input: 'exhibition.html' },
  },
})
