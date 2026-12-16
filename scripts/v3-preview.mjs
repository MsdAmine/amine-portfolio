import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs'
import { resolve, sep, extname } from 'node:path'
import { createServer } from 'node:http'
import { fileURLToPath } from 'node:url'
import { resolvePage } from './v3-site.mjs'

// Local verification of the isolated static V3 artifact, not a production server.
// Vercel serves the same files using the generated Build Output API routes.
export function v3Preview(directory) {
  const root = resolve(directory)
  const { headers } = JSON.parse(readFileSync(resolve(root, 'v3-routing.json'), 'utf8'))
  const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.pdf': 'application/pdf', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8' }
  return (request, response) => {
    for (const [name, value] of Object.entries(headers)) response.setHeader(name, value)
    if (!['GET', 'HEAD'].includes(request.method)) { response.writeHead(405, { Allow: 'GET, HEAD' }); response.end(); return }
    let pathname
    try { pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname) } catch { response.writeHead(400); response.end(); return }
    const page = resolvePage(pathname)
    let file = resolve(root, '.' + (page?.file || pathname))
    let status = page?.status || 200
    if (!file.startsWith(root + sep) || /[\\\0]/.test(pathname) || /\/projects\/cspj-mail\.(?:png|webp)$/i.test(pathname) || !existsSync(file) || !statSync(file).isFile()) { file = resolve(root, '404.html'); status = 404 }
    if (!page && extname(file) === '.html') response.setHeader('X-Robots-Tag', 'noindex, nofollow')
    const size = statSync(file).size
    response.setHeader('Content-Type', mime[extname(file)] || 'application/octet-stream')
    response.setHeader('Cache-Control', status === 404 ? 'no-store' : 'no-cache')
    response.setHeader('Accept-Ranges', 'bytes')
    let start = 0, end = size - 1
    if (request.headers.range && status === 200) {
      const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range)
      if (!range || (!range[1] && !range[2])) { response.writeHead(416, { 'Content-Range': `bytes */${size}` }); response.end(); return }
      start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]))
      end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1
      if (start > end || start >= size) { response.writeHead(416, { 'Content-Range': `bytes */${size}` }); response.end(); return }
      status = 206
      response.setHeader('Content-Range', `bytes ${start}-${end}/${size}`)
    }
    response.setHeader('Content-Length', end - start + 1)
    response.writeHead(status)
    if (request.method === 'HEAD') response.end()
    else createReadStream(file, { start, end }).pipe(response)
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const directory = resolve(process.argv[2] || 'dist-v3')
  const port = Number(process.argv[3] || 5294)
  createServer(v3Preview(directory)).listen(port, '127.0.0.1', () => console.log(`V3 enforced-header preview: http://127.0.0.1:${port}`))
}
