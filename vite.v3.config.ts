import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import { extname, posix, resolve } from 'node:path'
import { rmSync } from 'node:fs'
import type { IncomingMessage, ServerResponse } from 'node:http'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { buildV3Site } from './scripts/v3-site.mjs'
import { v3Preview } from './scripts/v3-preview.mjs'

function v3Navigation(): Plugin {
  // Preserve the privacy exclusion even if an old file is accidentally restored.
  const withheldAssets = ['/projects/cspj-mail.webp', '/projects/cspj-mail.png']
  let outputDirectory = ''
  const serveExhibition = (request: IncomingMessage, _response: ServerResponse, next: () => void) => {
    const url = new URL(request.url ?? '/', 'http://localhost')
    let assetPath = url.pathname
    try { assetPath = decodeURIComponent(assetPath) } catch { /* Leave malformed escapes to Vite. */ }
    if (withheldAssets.includes(posix.normalize(assetPath.replace(/\\/g, '/')).toLowerCase())) {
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
    async closeBundle() {
      if (outputDirectory) {
        for (const asset of withheldAssets) rmSync(resolve(outputDirectory, asset.slice(1)), { force: true })
        await buildV3Site(outputDirectory)
      }
    },
    configureServer(server) { server.middlewares.use(serveExhibition) },
    configurePreviewServer(server) { server.middlewares.use(v3Preview(server.config.build.outDir)) },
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
