import { spawn } from 'node:child_process'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import os from 'node:os'

const root = fileURLToPath(new URL('../', import.meta.url))
const output = path.join(root, ['selected', 'selected-review'].includes(process.argv[2]) ? 'artifacts/v3/font-selection' : 'artifacts/v3')
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const chromePath = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const browserProfile = path.join(os.tmpdir(), 'amine-v3-visual-capture-profile')
const port = 9363
await Promise.all(['desktop', 'mobile', 'baseline', 'motion/frames'].map((folder) => mkdir(path.join(output, folder), { recursive: true })))
const browser = spawn(chromePath, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${browserProfile}`, '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--enable-unsafe-swiftshader', 'about:blank'], { windowsHide: true, stdio: 'ignore' })
const errors = []
const requests = []
const checks = []
const pending = new Map()
let ws
let sequence = 0
let frameCounter = 0
const frames = []
const writes = []
let recording = false
const mode = process.argv[2] ?? 'stills'

try {
  let tabs
  for (let i = 0; i < 80; i++) {
    try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break } catch { await pause(150) }
  }
  if (!tabs) throw new Error('Chrome debugger did not become available')
  ws = new WebSocket(tabs.find((tab) => tab.type === 'page').webSocketDebuggerUrl)
  await new Promise((resolve) => ws.addEventListener('open', resolve, { once: true }))
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++sequence
    pending.set(id, { resolve, reject })
    ws.send(JSON.stringify({ id, method, params }))
  })
  ws.addEventListener('message', (event) => {
    const message = JSON.parse(event.data)
    if (message.id) {
      const task = pending.get(message.id)
      if (task) { pending.delete(message.id); message.error ? task.reject(message.error) : task.resolve(message.result) }
    }
    if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails)
    if (message.method === 'Network.responseReceived' && message.params.response.status >= 400) requests.push({ url: message.params.response.url, status: message.params.response.status })
    if (message.method === 'Page.screencastFrame') {
      const data = message.params
      void send('Page.screencastFrameAck', { sessionId: data.sessionId })
      if (recording) {
        const filename = `image-${String(frameCounter++).padStart(5, '0')}.jpg`
        frames.push({ filename, timestamp: data.metadata.timestamp })
        writes.push(writeFile(path.join(output, 'motion/frames', filename), Buffer.from(data.data, 'base64')))
      }
    }
  })
  const evaluate = async (expression) => {
    const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails))
    return result.result.value
  }
  await send('Page.enable')
  await send('Runtime.enable')
  await send('Network.enable')
  await send('DOM.enable')
  await send('CSS.enable')
  const navigate = async (url, width = 1440, height = 900, selector = '#composition, #home') => {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 700 })
    await send('Page.navigate', { url })
    for (let i = 0; i < 120; i++) {
      await pause(100)
      if (await evaluate(`location.href === ${JSON.stringify(url)} && document.readyState === "complete" && document.querySelector(${JSON.stringify(selector)}) !== null`)) break
    }
    await evaluate('document.fonts.ready')
    await pause(600)
    const scene = await evaluate('document.querySelector(".engineering-scene")?.dataset.render ?? null')
    if (scene && !['ready', 'poster'].includes(scene)) throw new Error(`Artwork renderer failed: ${scene}`)
    checks.push(await evaluate(`({ url: location.href, viewport: [innerWidth,innerHeight], overflow: document.documentElement.scrollWidth > innerWidth, fonts: document.fonts.status, artwork: document.querySelector('.engineering-scene')?.dataset.render ?? null, theme: getComputedStyle(document.documentElement).colorScheme, projectCount: document.querySelectorAll('.archive-card').length })`))
  }
  const screenshot = async (filename, full = false) => {
    let clip
    if (full) {
      const { cssContentSize } = await send('Page.getLayoutMetrics')
      clip = { x: 0, y: 0, width: cssContentSize.width, height: cssContentSize.height, scale: 1 }
    }
    const result = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: full, ...(clip ? { clip } : {}) })
    await writeFile(path.join(output, filename), Buffer.from(result.data, 'base64'))
    console.log(`Captured ${filename}`)
  }
  const base = 'http://127.0.0.1:5193/exhibition.html?view='
  if (mode === 'selected-review') {
    await navigate('http://127.0.0.1:5193/artifacts/v3/font-selection/review.html',1440,1000,'main')
    await evaluate(`Promise.all([...document.images].map(image=>{image.loading='eager';return image.decode()}))`)
    checks.push(await evaluate(`(async()=>({images:document.images.length,allImagesLoaded:[...document.images].every(image=>image.naturalWidth>0),missingLinks:(await Promise.all([...document.querySelectorAll('a[href]')].filter(a=>a.origin===location.origin&&!a.hash).map(async a=>({url:a.href,status:(await fetch(a.href,{method:'HEAD'})).status})))).filter(item=>item.status>=400)}))()`))
    await screenshot('review-browser.png')
  } else if (mode === 'selected') {
    const typography = async () => {
      const result = await evTypography()
      const { root: documentRoot } = await send('DOM.getDocument')
      for (const selector of ['h1', '.monogram', '.exhibition-header nav a', '.exhibition-action', '.entrance-progress']) {
        const { nodeId } = await send('DOM.querySelector', { nodeId: documentRoot.nodeId, selector })
        if (nodeId) result.platformFonts[selector] = (await send('CSS.getPlatformFontsForNode', { nodeId })).fonts
      }
      checks.push(result)
      if (result.wrongHeading.length || result.wrongUI.length || !result.logoCorrect) throw new Error('Selected typography roles do not match the approved system')
    }
    const evTypography = () => evaluate(`(() => { const describe = e => {const s=getComputedStyle(e);return {text:e.textContent.trim().slice(0,80),family:s.fontFamily,weight:s.fontWeight,style:s.fontStyle,size:s.fontSize,tracking:s.letterSpacing}}; const headings=[...document.querySelectorAll('h1,h2,h3')].map(describe); const ui=[...document.querySelectorAll('.exhibition-header nav a,.exhibition-action,.archive-filters a,.entrance-progress')].map(describe); const logo=describe(document.querySelector('.monogram')); const nav=document.querySelector('.exhibition-header nav').getBoundingClientRect();const mark=document.querySelector('.monogram').getBoundingClientRect();const frame=document.querySelector('.exhibition-frame').getBoundingClientRect();const clipped=[];for(const h of document.querySelectorAll('h1,h2')){const r=document.createRange();r.selectNodeContents(h);if([...r.getClientRects()].some(x=>x.width>0&&(x.left<frame.left+1||x.right>frame.right-1)))clipped.push(h.textContent)}return {url:location.href,viewport:[innerWidth,innerHeight],headings,ui,logo,logoCorrect:logo.family.includes('Exhibition Playfair')&&logo.weight==='600'&&logo.style==='italic',wrongHeading:headings.filter(h=>!h.family.includes('Exhibition Playfair')||h.weight!=='500'||h.style!=='italic'),wrongUI:ui.filter(h=>!h.family.includes('Exhibition Inter')||h.weight!=='500'||h.style!=='normal'),navigationGap:nav.left-mark.right,clipped,colors:['--paper','--ink','--orange'].map(n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim()),platformFonts:{}};})()`)
    for (const [device,width,height] of [['desktop',1440,900],['mobile',390,844]]) {
      for (const scene of ['entrance','home','selected','practice','invitation','work','project','about','toolkit','contact','artwork','review']) {
        await navigate(base+scene,width,height)
        await typography()
        await screenshot(`${device}/${scene}-${width}.png`)
        if (['work','project','about','toolkit'].includes(scene)) await screenshot(`${device}/${scene}-full.png`,true)
      }
    }
    for (const scene of ['entrance','home','work','contact']) {
      await navigate(base+scene,320,844)
      await typography()
      await screenshot(`mobile/${scene}-320.png`)
    }
  } else if (mode === 'narrow') {
    for (const scene of ['home', 'work', 'artwork']) {
      await navigate(`${base}${scene}`, 320, 844)
      await screenshot(`mobile/${scene}-320.png`)
    }
  } else if (mode === 'verify') {
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }] })
    await navigate(`${base}home`)
    checks.push(await evaluate(`({ systemDarkStillUsesLight: getComputedStyle(document.documentElement).colorScheme === 'light', themeSwitches: document.querySelectorAll('.theme-toggle').length })`))
    await evaluate(`document.querySelector('.engineering-scene canvas').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()`)
    await pause(500)
    checks.push(await evaluate(`({ lostContextPosterVisible: document.querySelector('.engineering-scene').dataset.render === 'unavailable' && getComputedStyle(document.querySelector('.sculpture-poster')).opacity === '1' && document.querySelector('.sculpture-poster').naturalWidth > 0 && getComputedStyle(document.querySelector('.engineering-scene canvas')).visibility === 'hidden' })`))
    await screenshot('desktop/artwork-context-loss.png')
    await navigate(`${base}work`)
    checks.push(await evaluate(`(async () => ({ projectRecords: document.querySelectorAll('.archive-card').length, supportingRecords: document.querySelectorAll('.supporting-work > a').length, forkAttribution: document.querySelector('.supporting-work').textContent.includes('anuraghazra/github-readme-stats') && document.querySelector('.supporting-work').textContent.includes('DenverCoder1/github-readme-streak-stats'), hasDataAI: document.querySelector('.archive-filters').textContent.includes('Data & AI'), cvStatus: (await fetch('/cv/Amine-Moussaid-CV.pdf')).status }))()`))
    await navigate('http://127.0.0.1:5193/artifacts/v3/review.html', 1440, 900, 'main')
    checks.push(await evaluate(`new Promise(resolve => { const video = document.querySelector('video'); const done = () => resolve({videoWidth:video.videoWidth,videoHeight:video.videoHeight,videoDuration:video.duration,videoError:video.error?.message ?? null}); if(video.readyState >= 1) done(); else {video.addEventListener('loadedmetadata',done,{once:true});video.addEventListener('error',done,{once:true});setTimeout(done,5000);} })`))
    await evaluate(`document.querySelector('video').muted = true; document.querySelector('video').play()`)
    await pause(600)
    checks.push(await evaluate(`({recordingPlays: document.querySelector('video').currentTime > 0, currentTime: document.querySelector('video').currentTime})`))
    await evaluate(`document.querySelector('video').pause()`)
    await screenshot('review-browser-1440.png')
  } else if (mode === 'motion') {
    await navigate(`${base}artwork&motion=1`)
    await send('Page.startScreencast', { format: 'jpeg', quality: 90, maxWidth: 1440, maxHeight: 900, everyNthFrame: 1 })
    recording = true
    await pause(12000)
    recording = false
    await send('Page.stopScreencast')
    await Promise.all(writes)
    const lines = frames.flatMap((frame, i) => [`file '${frame.filename}'`, `duration ${i + 1 < frames.length ? Math.max(0.005, frames[i + 1].timestamp - frame.timestamp).toFixed(6) : '0.04'}`])
    if (frames.length) lines.push(`file '${frames.at(-1).filename}'`)
    await writeFile(path.join(output, 'motion/frames/sequence.txt'), lines.join('\n'))
    await writeFile(path.join(output, 'motion/recording.json'), JSON.stringify({ durationRequestedSeconds: 12, frames: frames.length, timestamps: frames, viewport: [1440, 900], source: 'Chrome DevTools Page.screencastFrame; actual running Three.js/GSAP prototype' }, null, 2))
    console.log(`Recorded ${frames.length} browser frames`)
  } else if (mode === 'quick') {
    await navigate(`${base}home`)
    await screenshot('desktop/home-1440.png')
    await navigate(`${base}artwork`)
    await screenshot('desktop/artwork-1440.png')
    await navigate(`${base}work`)
    await screenshot('desktop/work-1440.png')
    await navigate(`${base}home`, 390, 844)
    await screenshot('mobile/home-390.png', true)
  } else {
    await navigate('http://127.0.0.1:5191/', 1440, 900)
    await pause(3000)
    await screenshot('baseline/v2-desktop-1440.png')
    await navigate('http://127.0.0.1:5191/', 390, 844)
    await pause(3000)
    await screenshot('baseline/v2-mobile-390.png')
    for (const scene of ['entrance', 'home', 'selected', 'practice', 'invitation', 'work', 'project', 'about', 'toolkit', 'contact', 'artwork', 'review']) {
      await navigate(base + scene)
      await screenshot(`desktop/${scene}-1440.png`)
      if (scene === 'home') {
        const poster = await evaluate('document.querySelector(".engineering-scene canvas").toDataURL("image/png").split(",")[1]')
        await writeFile(path.join(root, 'public/exhibition/sculpture-home.png'), Buffer.from(poster, 'base64'))
      }
      if (['work', 'project', 'about', 'toolkit'].includes(scene)) await screenshot(`desktop/${scene}-full.png`, true)
    }
    await navigate(`${base}work&overlay=ecommerce`)
    await screenshot('desktop/work-overlay-1440.png')
    await navigate(`${base}work&category=Data%20%26%20AI`)
    await screenshot('desktop/work-data-ai-1440.png')
    await navigate(`${base}project&project=ckd`)
    await screenshot('desktop/project-ckd-1440.png')
    for (const scene of ['entrance', 'home', 'selected', 'practice', 'invitation', 'work', 'project', 'about', 'toolkit', 'contact', 'artwork']) {
      await navigate(base + scene, 390, 844)
      await screenshot(`mobile/${scene}-390.png`)
      if (['home', 'work', 'project', 'artwork'].includes(scene)) await screenshot(`mobile/${scene}-full.png`, true)
    }
    for (const width of [320, 768, 1024, 1920]) {
      await navigate(`${base}home`, width, width < 700 ? 844 : 1080)
      await screenshot(`${width < 700 ? 'mobile' : 'desktop'}/home-${width}.png`)
    }
    await navigate(`${base}artwork`)
    const poster = await evaluate('document.querySelector(".engineering-scene canvas").toDataURL("image/png").split(",")[1]')
    await writeFile(path.join(root, 'public/exhibition/sculpture-poster.png'), Buffer.from(poster, 'base64'))
    await navigate(`${base}artwork&renderer=poster`)
    await screenshot('desktop/artwork-poster-fallback.png')
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] })
    await navigate(`${base}artwork&motion=1`)
    const first = await evaluate('document.querySelector(".engineering-scene canvas").toDataURL()')
    await pause(500)
    const second = await evaluate('document.querySelector(".engineering-scene canvas").toDataURL()')
    checks.push({ reducedMotionStopsArtwork: first === second })
    await screenshot('desktop/artwork-reduced-motion.png')
  }
  await writeFile(path.join(output, `browser-report-${mode}.json`), JSON.stringify({ capturedAt: new Date().toISOString(), checks, runtimeErrors: errors, failedResponses: requests }, null, 2))
  console.log(JSON.stringify({ checks: checks.length, errors: errors.length, failedResponses: requests.length, overflow: checks.filter((check) => check.overflow).map((check) => check.url) }))
} finally {
  ws?.close()
  browser.kill()
}
