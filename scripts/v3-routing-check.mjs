import { spawn } from 'node:child_process'
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import os from 'node:os'
import path from 'node:path'

// Functional routing checks only. This deliberately does not capture screenshots.
const root = fileURLToPath(new URL('../', import.meta.url))
const output = path.join(root, 'artifacts/v3/phase-4-1')
const mode = process.argv[2] ?? 'dev'
if (!['dev', 'preview'].includes(mode)) throw new Error('Expected dev or preview mode')
const base = `http://127.0.0.1:${mode === 'preview' ? '5194' : '5193'}`
const pause = ms => new Promise(resolve => setTimeout(resolve, ms))
await mkdir(output, { recursive: true })
const browser = spawn(process.env.V3_CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--remote-debugging-port=9365', `--user-data-dir=${path.join(os.tmpdir(), 'amine-v3-routing-check')}`, '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--enable-unsafe-swiftshader', 'about:blank'], { windowsHide: true, stdio: 'ignore' })
let ws
let sequence = 0
let faultExpected = false
const pending = new Map()
const report = { mode, base, checks: [], runtimeErrors: [], failedRequests: [], requestedScripts: [], screenshots: 0 }
const check = (name, passed, details = {}) => {
  report.checks.push({ name, passed: !!passed, ...details })
  if (!passed) throw new Error(`Failed: ${name} ${JSON.stringify(details)}`)
  console.log(`Passed: ${name}`)
}

try {
  let tabs
  for (let retry = 0; retry < 100; retry++) {
    try { tabs = await (await fetch('http://127.0.0.1:9365/json')).json(); break } catch { await pause(100) }
  }
  if (!tabs) throw new Error('Chrome debugger did not start')
  ws = new WebSocket(tabs.find(tab => tab.type === 'page').webSocketDebuggerUrl)
  await new Promise(resolve => ws.addEventListener('open', resolve, { once: true }))
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++sequence
    const timer = setTimeout(() => { pending.delete(id); reject(new Error(`CDP timed out: ${method}`)) }, 15000)
    pending.set(id, { resolve: value => { clearTimeout(timer); resolve(value) }, reject: error => { clearTimeout(timer); reject(error) } })
    ws.send(JSON.stringify({ id, method, params }))
  })
  ws.addEventListener('message', event => {
    const message = JSON.parse(event.data)
    if (message.id && pending.has(message.id)) {
      const task = pending.get(message.id); pending.delete(message.id)
      message.error ? task.reject(message.error) : task.resolve(message.result)
    }
    if (message.method === 'Runtime.exceptionThrown') report.runtimeErrors.push({ expected: faultExpected, detail: message.params.exceptionDetails })
    if (message.method === 'Network.responseReceived' && message.params.type === 'Script') report.requestedScripts.push(message.params.response.url)
    if (message.method === 'Network.loadingFailed') report.failedRequests.push({ expected: faultExpected, ...message.params })
  })
  const evaluate = async expression => {
    const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true, userGesture: true })
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails))
    return result.result.value
  }
  const waitFor = async (expression, description) => {
    for (let retry = 0; retry < 150; retry++) {
      try { if (await evaluate(expression)) return } catch { /* The previous document may be unloading. */ }
      await pause(80)
    }
    throw new Error(`Timed out: ${description}; ${await evaluate('document.body.innerText.slice(0,700)')}`)
  }
  const ready = () => waitFor(`document.readyState==='complete' && !!document.querySelector('#composition h1') && document.querySelector('#composition')?.getAttribute('aria-busy') !== 'true'`, 'route ready')
  const go = async (url, v3 = true) => {
    await evaluate(`window.__routingNavigationToken='previous-document'`)
    await send('Page.navigate', { url: url.startsWith('http') ? url : base + url })
    await waitFor(`window.__routingNavigationToken===undefined && document.readyState==='complete'`, 'new document')
    if (v3) await ready()
    else await waitFor(`!!document.querySelector('#home h1')`, 'V2 document')
    await evaluate('document.fonts.ready')
    await pause(150)
  }
  const click = async selector => {
    await evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`)
    await pause(50)
    await ready()
    await pause(120)
  }
  const state = () => evaluate(`({path:location.pathname,search:location.search,title:document.title,heading:document.querySelector('#composition h1')?.textContent,active:document.querySelector('.exhibition-header nav [aria-current=page]')?.getAttribute('href')??null,focus:document.activeElement?.tagName,scrollY,error:document.querySelector('[data-route-error]')?.dataset.routeError??null})`)
  await send('Page.enable')
  await send('Runtime.enable')
  await send('Network.enable')
  await send('Network.setCacheDisabled', { cacheDisabled: true })
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false })

  await go('/about')
  let current = await state()
  check('Direct About URL and title', current.path === '/about' && current.heading.includes('Curiosity.') && current.title.startsWith('About') && current.active === '/about', current)
  check('About loads without homepage or engineering modules', !report.requestedScripts.some(url => /EngineeringSculpture|HomePage|\/three\.|\/gsap\./.test(url)))
  await evaluate(`window.__v3RoutingSentinel = 'same-document'`)
  await click('.exhibition-header a[href="/work"]')
  check('Navigation is client-side and moves focus to the heading', await evaluate(`location.pathname==='/work' && window.__v3RoutingSentinel==='same-document' && document.activeElement===document.querySelector('#composition h1')`))
  for (const [route, text] of [['/toolkit','The toolkit'],['/contact','Let’s make'],['/about','Curiosity.']]) {
    await click(`.exhibition-header a[href="${route}"]`)
    current = await state()
    check(`Navigation and active state: ${route}`, current.path === route && current.active === route && current.heading.includes(text), current)
  }
  await evaluate(`document.querySelector('.exhibition-header a[href="/work"]').focus()`)
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 })
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 })
  await waitFor(`location.pathname==='/work' && !!document.querySelector('.archive-card')`, 'keyboard navigation')
  check('Keyboard activates a route link', await evaluate(`window.__v3RoutingSentinel==='same-document'`))

  await go('/work?category=Web')
  await evaluate('window.scrollTo(0,650)')
  await pause(100)
  const card = await evaluate(`document.querySelector('.archive-card').getAttribute('href')`)
  await click('.archive-card')
  current = await state()
  check('Existing project detail route and nested Work active state', current.path === card && current.active === '/work' && current.title.includes('CSPJ'), current)
  check('New route begins at the top', current.scrollY === 0, current)
  await evaluate('history.back()')
  await waitFor(`location.pathname==='/work' && location.search==='?category=Web' && !!document.querySelector('.archive-card')`, 'back to filtered gallery')
  await pause(250)
  current = await state()
  check('Back restores the filter and gallery scroll', Math.abs(current.scrollY - 650) < 4, current)
  await evaluate('history.forward()')
  await waitFor(`location.pathname===${JSON.stringify(card)} && !!document.querySelector('.detail-page')`, 'forward to project')
  check('Forward restores the project route', (await state()).active === '/work')
  await click('.back-link')
  current = await state()
  check('Project archive link preserves its originating filter', current.path === '/work' && current.search === '?category=Web' && Math.abs(current.scrollY - 650) < 4, current)
  await evaluate('window.scrollTo(0,100)')
  await evaluate(`document.querySelector('.archive-filters a:last-child').focus()`)
  await click('.archive-filters a:last-child')
  current = await state()
  check('Filter URLs update without reloading or stealing focus', current.search.includes('Data') && await evaluate(`document.querySelectorAll('.archive-card').length===1 && document.activeElement?.textContent==='Data & AI'`), current)

  for (const [url, text] of [
    ['/','Ideas.'], ['/work','The archive'], ['/work/ecommerce','E-commerce Microservices'], ['/work/ckd','CKD Prediction'],
    ['/about','Curiosity.'], ['/toolkit','The toolkit'], ['/contact','Let’s make'], ['/studies/entrance','Amine'], ['/studies/artwork','A study in'], ['/review','The interactive'],
    ['/?panel=selected','Systems.'], ['/?panel=practice','Built with'], ['/?panel=invitation','A good idea.'],
  ]) {
    await go(url)
    current = await state()
    check(`Direct URL: ${url}`, !current.error && current.heading.includes(text), current)
    await evaluate(`window.__routingNavigationToken='previous-document'`)
    await send('Page.reload')
    await waitFor(`window.__routingNavigationToken===undefined && document.readyState==='complete'`, 'refreshed document')
    await ready()
    check(`Refresh: ${url}`, await evaluate(`document.querySelector('#composition h1').textContent.includes(${JSON.stringify(text)}) && !document.querySelector('[data-route-error]')`))
  }
  for (const url of ['/does-not-exist','/work/not-a-project']) {
    await go(url)
    current = await state()
    check(`Recoverable not-found state: ${url}`, current.error === '404' && current.heading.includes('Page not found') && current.title.startsWith('Page not found'), current)
    await click('.route-feedback a[href="/"]')
    check('Not-found recovery returns home', (await state()).path === '/')
  }
  for (const [url, pathname, search] of [
    ['/exhibition.html?view=about','/about',''],
    ['/exhibition.html?view=project&project=ckd','/work/ckd',''],
    ['/exhibition.html?view=selected','/','?panel=selected'],
    ['/exhibition.html?view=work&category=Data%20%26%20AI','/work','?category=Data+%26+AI'],
    ['/exhibition.html?view=artwork&motion=1','/studies/artwork','?motion=1'],
  ]) {
    await go(url)
    current = await state()
    check(`Legacy preview redirect: ${url}`, current.path === pathname && current.search === search && !current.error, current)
  }
  await go('/studies/entrance?progress=invalid')
  check('Invalid entrance progress is handled', await evaluate(`document.querySelector('.entrance-progress').textContent==='63%'`))
  await go('/work')
  check('CV and public artwork resources remain available', await evaluate(`(async()=>{const r=await Promise.all(['/cv/Amine-Moussaid-CV.pdf','/exhibition/sculpture-home.png','/exhibition/fonts/playfair-display-italic.woff2','/exhibition/fonts/inter-latin.woff2'].map(url=>fetch(url)));return r.every(response=>response.status===200)})()`))
  await go('/about')
  check('CV retains native download semantics', await evaluate(`document.querySelector('a[download]').getAttribute('href')==='/cv/Amine-Moussaid-CV.pdf'`))

  // A fresh document has no cached lazy page modules; failure is browser-only.
  await go('/work')
  await send('Network.setBlockedURLs', { urls: ['*AboutPage*'] })
  faultExpected = true
  await evaluate(`document.querySelector('.exhibition-header a[href="/about"]').click()`)
  await waitFor(`document.querySelector('[data-route-error]')?.dataset.routeError==='500'`, 'lazy chunk error boundary')
  check('Blocked lazy page shows recovery controls and keeps navigation', await evaluate(`!!document.querySelector('.route-feedback button') && !!document.querySelector('.exhibition-header nav')`))
  await send('Network.setBlockedURLs', { urls: [] })
  faultExpected = false
  await evaluate(`document.querySelector('.route-feedback button').click()`)
  await waitFor(`location.pathname==='/about' && !!document.querySelector('.about-intro')`, 'reload after lazy failure')
  check('Reload recovers after the failed page chunk is available', !await evaluate(`!!document.querySelector('[data-route-error]')`))

  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true })
  await go('/contact')
  await click('.exhibition-header a[href="/work"]')
  check('Mobile navigation works without horizontal overflow', await evaluate(`location.pathname==='/work' && document.documentElement.scrollWidth<=innerWidth`))
  await go('http://127.0.0.1:5191/', false)
  await waitFor(`!!document.querySelector('#home') && !!document.querySelector('#projects')`, 'preserved V2')
  check('Normal V2 server retains its original sections and entry', await evaluate(`!!document.querySelector('#skills') && !!document.querySelector('#contact') && !document.getElementById('exhibition-root')`))
  check('Unexpected V3 runtime errors are absent', report.runtimeErrors.every(error => error.expected), { count: report.runtimeErrors.length })
} catch (error) {
  report.failure = error instanceof Error ? error.message : String(error)
  console.error(report.failure)
  process.exitCode = 1
} finally {
  await writeFile(path.join(output, `routing-${mode}.json`), JSON.stringify(report, null, 2))
  ws?.close()
  browser.kill()
  console.log(JSON.stringify({ checks: report.checks.length, passed: report.checks.filter(check => check.passed).length, failure: report.failure ?? null, screenshots: 0 }))
}
