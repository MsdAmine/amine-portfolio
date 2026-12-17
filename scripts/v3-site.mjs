import { createHash } from 'node:crypto'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { publicPages, privatePages, metadataForPath } from '../src/v3/seo/metadata.ts'
import { homeSculpturePoster, mobileSculptureQuery } from '../src/v3/artwork/sculpturePolicy.ts'

export function seoSettings(env = process.env) {
  const supplied = env.V3_APPROVED_ORIGIN || ''
  let origin = ''
  if (supplied) {
    const url = new URL(supplied)
    if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) throw new Error('V3_APPROVED_ORIGIN must be an approved HTTPS origin, without a path, credentials or query')
    origin = url.origin
  }
  const requested = env.V3_INDEXING || 'disabled'
  if (!['enabled', 'disabled'].includes(requested)) throw new Error('V3_INDEXING must be enabled or disabled')
  if (requested === 'enabled' && (!origin || env.VERCEL_ENV !== 'production')) throw new Error('V3 indexing requires an approved V3 origin and an explicit production build')
  let assetOrigin = origin
  if (!assetOrigin && env.VERCEL_URL) {
    const url = new URL(`https://${env.VERCEL_URL}`)
    if (url.host !== env.VERCEL_URL || url.username || url.password) throw new Error('Invalid VERCEL_URL')
    assetOrigin = url.origin
  }
  return { origin, assetOrigin, indexing: requested === 'enabled' }
}

const escape = text => String(text).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
const tag = (attribute, name, value) => `<meta ${attribute}="${name}" content="${escape(value)}" />`
export function renderMetadata(page, settings) {
  const canonical = settings.origin && page.public ? new URL(page.path, settings.origin).href : ''
  const image = settings.assetOrigin ? new URL(page.image, settings.assetOrigin).href : page.image
  const result = [
    `<title>${escape(page.title)}</title>`,
    tag('name', 'description', page.description),
    tag('name', 'robots', settings.indexing && page.public ? 'index, follow' : 'noindex, nofollow'),
    tag('name', 'v3-approved-origin', settings.origin),
    tag('name', 'v3-indexing', settings.indexing ? 'enabled' : 'disabled'),
    ...Object.entries({ 'og:type': 'website', 'og:title': page.title, 'og:description': page.description, 'og:image': image, 'og:image:alt': page.imageAlt }).map(([key, value]) => tag('property', key, value)),
    ...Object.entries({ 'twitter:card': 'summary_large_image', 'twitter:title': page.title, 'twitter:description': page.description, 'twitter:image': image, 'twitter:image:alt': page.imageAlt }).map(([key, value]) => tag('name', key, value)),
  ]
  if (canonical) result.push(`<link rel="canonical" href="${escape(canonical)}" />`, tag('property', 'og:url', canonical))
  if (settings.origin && page.public) {
    const graph = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'Person', '@id': `${settings.origin}/#person`, name: 'Amine Moussaid', url: settings.origin, sameAs: ['https://github.com/MsdAmine', 'https://www.linkedin.com/in/amine-msd/'] },
      { '@type': 'WebSite', '@id': `${settings.origin}/#website`, name: 'The Interactive Exhibition', url: settings.origin, author: { '@id': `${settings.origin}/#person` } },
    ] }
    result.push(`<script type="application/ld+json">${JSON.stringify(graph).replaceAll('<', '\\u003c')}</script>`)
  }
  return result.join('\n    ')
}

export function v3Policy(html) {
  const hashes = [...html.matchAll(/<script\b(?![^>]*\bsrc\s*=)[^>]*>([\s\S]*?)<\/script>/gi)].map(match => `'sha256-${createHash('sha256').update(match[1].replace(/\r\n?/g, '\n')).digest('base64')}'`)
  return ["default-src 'none'", "base-uri 'none'", "object-src 'none'", "frame-ancestors 'none'", "form-action 'none'", `script-src 'self' ${[...new Set(hashes)].join(' ')}`.trim(), "script-src-attr 'none'", "style-src 'self'", "style-src-attr 'none'", "font-src 'self'", "img-src 'self'", "connect-src 'self'"].join('; ')
}

export function v3Headers(policy, noindex = true) {
  return {
    'Content-Security-Policy': policy,
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), clipboard-write=(self)',
    ...(noindex ? { 'X-Robots-Tag': 'noindex, nofollow' } : {}),
  }
}

export const htmlPath = path => path === '/' ? '/index.html' : path === '/exhibition.html' ? path : `${path}/index.html`
export function resolvePage(pathname) {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/$/, '')
  const page = [...publicPages, ...privatePages].find(page => page.path === normalized)
  return page ? { file: htmlPath(page.path), status: 200 } : null
}

export async function buildV3Site(directory, env = process.env) {
  const settings = seoSettings(env)
  const template = await readFile(join(directory, 'exhibition.html'), 'utf8')
  const document = page => template.replace(/<!-- v3:metadata -->[\s\S]*?<!-- \/v3:metadata -->/, renderMetadata(page, settings) + (page.path === '/' ? `\n    <link rel="preload" as="image" href="${homeSculpturePoster}" type="image/webp" media="${mobileSculptureQuery}" fetchpriority="high" />` : ''))
  if (!template.includes('<!-- v3:metadata -->')) throw new Error('Missing V3 metadata template boundary')
  const pages = [...publicPages, ...privatePages]
  for (const page of pages) {
    const file = join(directory, htmlPath(page.path))
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, document(page))
  }
  await writeFile(join(directory, '404.html'), document(metadataForPath('/404', '404')))
  const policies = await Promise.all(pages.map(async page => v3Policy(await readFile(join(directory, htmlPath(page.path)), 'utf8'))))
  // Structured identity data is identical across public pages; include all exact
  // hashes needed by either public or private documents, without inline grants.
  const scriptHashes = [...new Set(policies.flatMap(policy => policy.match(/'sha256-[^']+'/g) || []))]
  const policy = v3Policy('').replace("script-src 'self'", `script-src 'self'${scriptHashes.length ? ' ' + scriptHashes.join(' ') : ''}`)
  const headers = v3Headers(policy, !settings.indexing)
  const routes = [
    { src: '^/.*$', headers, continue: true },
    { src: '^/projects/cspj-mail\\.(?:png|webp)$', caseSensitive: false, dest: '/404.html', status: 404, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' } },
    ...pages.map(page => ({ src: page.path === '/' ? '^/$' : '^' + page.path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '/?$', dest: htmlPath(page.path), ...(!page.public ? { headers: { 'X-Robots-Tag': 'noindex, nofollow' } } : {}) })),
    { handle: 'filesystem' },
    { src: '^/.*$', dest: '/404.html', status: 404, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' } },
  ]
  // V2's root vercel.json is never read or changed by this isolated build.
  const config = { version: 3, routes }
  await writeFile(join(directory, 'v3-routing.json'), JSON.stringify({ settings, headers, config }, null, 2) + '\n')
  if (directory.replaceAll('\\', '/').endsWith('/.vercel/output/static')) await writeFile(join(directory, '../config.json'), JSON.stringify(config, null, 2) + '\n')
  const locations = settings.indexing ? publicPages.map(page => `  <url><loc>${escape(new URL(page.path, settings.origin).href)}</loc></url>`).join('\n') : ''
  await writeFile(join(directory, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locations}\n</urlset>\n`)
  // Crawlers must be able to fetch the noindex directive; robots is not an access control.
  await writeFile(join(directory, 'robots.txt'), `User-agent: *\nAllow: /\n${settings.indexing ? `\nSitemap: ${settings.origin}/sitemap.xml\n` : ''}`)
  console.log(`V3 route heads: ${publicPages.length} public, ${privatePages.length} review/legacy; indexing ${settings.indexing ? 'ENABLED' : 'disabled'}; canonical origin ${settings.origin || 'unset'}.`)
}
