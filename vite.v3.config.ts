import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import { extname, posix, resolve } from 'node:path'
import { rmSync } from 'node:fs'
import type { IncomingMessage, ServerResponse } from 'node:http'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function v3Navigation(): Plugin {
  // Privacy hold: retain the historical V2 asset, but never serve or ship it in V3.
  const withheldAsset = '/projects/cspj-mail.webp'
  let outputDirectory = ''
  const serveExhibition = (request: IncomingMessage, _response: ServerResponse, next: () => void) => {
    const url = new URL(request.url ?? '/', 'http://localhost')
    let assetPath = url.pathname
    try { assetPath = decodeURIComponent(assetPath) } catch { /* Leave malformed escapes to Vite. */ }
    if (posix.normalize(assetPath.replace(/\\/g, '/')).toLowerCase() === withheldAsset) {
      _response.statusCode = 404
      _response.setHeader('Cache-Control', 'no-store')
      _response.end()
      return
    }
    const navigation = ['GET', 'HEAD'].includes(request.method ?? '') && request.headers.accept?.includes('text/html')
    const internal = /^\/(?:@|src\/|node_modules\/|artifacts\/)/.test(url.pathname)
    // Scope HTML fallback to the V3 server. The ordinary V2 config/entry are untouched.
    if (navigation && !internal && !extname(url.pathname)) request.url = '/exhibition.html' + url.search
    next()
  }
  return {
    name: 'v3-navigation',
    configResolved(config) {
      if (config.command === 'build') outputDirectory = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      if (outputDirectory) rmSync(resolve(outputDirectory, 'projects/cspj-mail.webp'), { force: true })
    },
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
