import assert from 'node:assert/strict'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { createServer } from 'node:http'
import test from 'node:test'
import { publicPages, privatePages } from '../src/v3/seo/metadata.ts'
import { buildV3Site, renderMetadata, seoSettings, v3Policy } from './v3-site.mjs'
import { v3Preview } from './v3-preview.mjs'
import { homeSculpturePoster, mobileSculptureQuery, usesSculpturePoster } from '../src/v3/artwork/sculpturePolicy.ts'

test('automatic sculpture poster is limited to the phone homepage composition', () => {
  assert.equal(mobileSculptureQuery, '(max-width: 700px)')
  for (const path of ['/', '/?panel=selected']) {
    assert.equal(usesSculpturePoster(new URL(path, 'https://exhibition.example'), true), true)
    assert.equal(usesSculpturePoster(new URL(path, 'https://exhibition.example'), false), false)
  }
  for (const path of ['/studies/artwork', '/work/cspj']) assert.equal(usesSculpturePoster(new URL(path, 'https://exhibition.example'), true), false)
  for (const mobile of [true, false]) assert.equal(usesSculpturePoster(new URL('/studies/artwork?renderer=poster', 'https://exhibition.example'), mobile), true)
})

test('only Home preloads the exact selected mobile poster URL once', async () => {
  for (const page of [...publicPages, ...privatePages]) {
    const file = page.path === '/' ? 'index.html' : page.path === '/exhibition.html' ? 'exhibition.html' : `${page.path.slice(1)}/index.html`
    const html = await readFile(`dist-v3/${file}`, 'utf8')
    const links = html.match(/<link[^>]+rel="preload"[^>]+as="image"[^>]*>/g) || []
    assert.equal(links.length, page.path === '/' ? 1 : 0, page.path)
    if (links.length) {
      assert(links[0].includes(`href="${homeSculpturePoster}"`))
      assert(links[0].includes(`media="${mobileSculptureQuery}"`) && links[0].includes('fetchpriority="high"'))
    }
  }
})

test('indexing is fail-closed and never borrows the V2 origin', () => {
  assert.deepEqual(seoSettings({}), { origin: '', assetOrigin: '', indexing: false })
  assert.throws(() => seoSettings({ V3_INDEXING: 'enabled' }))
  assert.throws(() => seoSettings({ V3_INDEXING: 'enabled', V3_APPROVED_ORIGIN: 'https://exhibition.example', VERCEL_ENV: 'preview' }))
  for (const origin of ['http://exhibition.example', 'https://exhibition.example/path', 'https://name:secret@exhibition.example', 'https://exhibition.example/?query=1']) assert.throws(() => seoSettings({ V3_APPROVED_ORIGIN: origin }))
  const preview = renderMetadata(publicPages[0], seoSettings({ VERCEL_URL: 'preview.example' }))
  assert(!preview.includes('rel="canonical"') && !preview.includes('opal.vercel.app'))
  assert(preview.includes('https://preview.example/exhibition/sculpture-home.png'))
})

test('approved production metadata, structured data and private pages', () => {
  const settings = seoSettings({ V3_INDEXING: 'enabled', V3_APPROVED_ORIGIN: 'https://exhibition.example', VERCEL_ENV: 'production' })
  assert.equal(publicPages.length, 20)
  assert.equal(new Set(publicPages.map(page => page.path)).size, 20)
  for (const page of publicPages) {
    assert(page.description && page.description.length < 350)
    const html = renderMetadata(page, settings)
    assert(html.includes(`href="https://exhibition.example${page.path}"`))
    assert(html.includes('content="index, follow"'))
    assert(html.includes('application/ld+json'))
    const json = JSON.parse(html.match(/application\/ld\+json">([^<]*)<\/script>/)[1])
    assert.equal(json['@graph'][0].name, 'Amine Moussaid')
    assert(!JSON.stringify(json).includes('telephone'))
    const policy = v3Policy(html)
    assert(policy.includes("'sha256-") && !policy.includes('unsafe-'))
  }
  for (const page of privatePages) {
    const html = renderMetadata(page, settings)
    assert(html.includes('noindex, nofollow') && !html.includes('rel="canonical"'))
  }
})

test('explicit production fixture generates a V3-only sitemap and exact route rules', async () => {
  const directory = 'artifacts/v3-seo-production-fixture'
  await mkdir(directory, { recursive: true })
  await writeFile(`${directory}/exhibition.html`, await readFile('exhibition.html', 'utf8'))
  await buildV3Site(directory, { V3_APPROVED_ORIGIN: 'https://exhibition.example', V3_INDEXING: 'enabled', VERCEL_ENV: 'production' })
  const sitemap = await readFile(`${directory}/sitemap.xml`, 'utf8')
  const robots = await readFile(`${directory}/robots.txt`, 'utf8')
  assert.equal((sitemap.match(/<loc>/g) || []).length, 20)
  assert(!sitemap.includes('/review') && !sitemap.includes('/studies') && !sitemap.includes('vercel.app'))
  assert(robots.includes('Sitemap: https://exhibition.example/sitemap.xml'))
  const { config, headers } = JSON.parse(await readFile(`${directory}/v3-routing.json`, 'utf8'))
  assert(!headers['X-Robots-Tag'])
  const exactRoutes = config.routes.filter(route => route.dest && route.status !== 404)
  for (const page of [...publicPages, ...privatePages]) assert.equal(exactRoutes.filter(route => new RegExp(route.src).test(page.path)).length, 1, page.path)
  assert(!exactRoutes.some(route => new RegExp(route.src).test('/work/nonexistent')))
  assert(!exactRoutes.some(route => new RegExp(route.src).test('/work/cspj/additional')))
  for (const page of privatePages) assert.equal(exactRoutes.find(route => new RegExp(route.src).test(page.path)).headers['X-Robots-Tag'], 'noindex, nofollow')
})

test('built V3 route heads, headers, missing assets, downloads and real HTTP errors', async () => {
  const artifact = JSON.parse(await readFile('dist-v3/v3-routing.json', 'utf8'))
  assert.equal(artifact.settings.indexing, false, 'Review artifact must remain non-indexable')
  assert.equal(artifact.settings.origin, '', 'No production domain has been approved')
  const routes = artifact.config.routes
  assert.equal(routes.at(-1).status, 404)
  assert(routes.some(route => route.handle === 'filesystem'))
  assert(!Object.values(artifact.headers).join(' ').includes('unsafe-'))
  const server = createServer(v3Preview('dist-v3'))
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const origin = `http://127.0.0.1:${server.address().port}`
  try {
    for (const page of [...publicPages, ...privatePages]) {
      const response = await fetch(origin + page.path)
      const html = await response.text()
      assert.equal(response.status, 200, page.path)
      assert(response.headers.get('content-type').startsWith('text/html'))
      assert.equal(response.headers.get('x-robots-tag'), 'noindex, nofollow')
      assert.equal(response.headers.get('x-content-type-options'), 'nosniff')
      assert.equal(response.headers.get('x-frame-options'), 'DENY')
      assert.equal(response.headers.get('content-security-policy'), artifact.headers['Content-Security-Policy'])
      assert(html.includes('noindex, nofollow') && !html.includes('rel="canonical"'), page.path)
      assert(html.includes(page.description.replaceAll('&', '&amp;').replaceAll("'", '&#39;')), page.path)
      assert.equal((html.match(/<title>/g) || []).length, 1)
      assert.equal((html.match(/name="description"/g) || []).length, 1)
      assert(html.includes('property="og:title"') && html.includes('name="twitter:card"'))
      const image = await fetch(origin + page.image, { method: 'HEAD' })
      assert.equal(image.status, 200, page.image)
      assert(image.headers.get('content-type').startsWith('image/'))
    }
    for (const path of ['/work/unknown', '/unknown', '/missing.webp', '/projects/cspj-mail.webp', '/projects/cspj-mail.png']) {
      const response = await fetch(origin + path)
      assert.equal(response.status, 404, path)
      assert.equal(response.headers.get('cache-control'), 'no-store')
      assert((await response.text()).includes('noindex, nofollow'))
    }
    const filtered = await fetch(origin + '/work?category=Web')
    assert.equal(filtered.status, 200)
    assert((await filtered.text()).includes('Work — Amine Moussaid'))
    const robots = await (await fetch(origin + '/robots.txt')).text()
    const sitemap = await (await fetch(origin + '/sitemap.xml')).text()
    assert(!robots.includes('Sitemap:') && !sitemap.includes('<loc>'))
    for (const file of ['/exhibition/cv/Amine_Moussaid_EN.pdf', '/exhibition/cv/Amine_Moussaid_FR.pdf', '/cv/Amine-Moussaid-CV.pdf']) {
      const response = await fetch(origin + file, { method: 'HEAD' })
      assert.equal(response.status, 200)
      assert.equal(response.headers.get('content-type'), 'application/pdf')
      const partial = await fetch(origin + file, { headers: { Range: 'bytes=0-15' } })
      assert.equal(partial.status, 206)
      assert.equal((await partial.arrayBuffer()).byteLength, 16)
    }
  } finally { await new Promise(resolve => server.close(resolve)) }
})
