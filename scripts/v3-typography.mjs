import { spawn } from 'node:child_process'
import { mkdir, writeFile, copyFile, readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import os from 'node:os'
import path from 'node:path'

const root = fileURLToPath(new URL('../', import.meta.url))
const output = path.join(root, 'artifacts/v3/typography')
const base = 'http://127.0.0.1:5193'
const options = [
  { id: 'bodoni-500', letter: 'A', name: 'Bodoni Moda Italic', weight: 500, optical: 48, tracking: '-0.045em', entranceTracking: '-0.05em' },
  { id: 'bodoni-600', letter: 'B', name: 'Bodoni Moda Italic', weight: 600, optical: 48, tracking: '-0.045em', entranceTracking: '-0.05em' },
  { id: 'playfair-500', letter: 'C', name: 'Playfair Display Italic', weight: 500, optical: null, tracking: '-0.055em', entranceTracking: '-0.055em' },
  { id: 'cormorant-600', letter: 'D', name: 'Cormorant Garamond Semibold Italic', weight: 600, optical: null, tracking: '-0.035em', entranceTracking: '-0.04em' },
]
const mode = process.argv[2] ?? 'individuals'
if (['individuals', 'retina', 'narrow', 'sheets'].includes(mode)) {
  throw new Error('The font comparison is archived after selection of Playfair Display Italic 500. Use the retained typography review and screenshots; the application now renders the selected typeface.')
}
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
await Promise.all(['desktop', 'mobile', 'mobile-dpr2', 'sheets'].map((dir) => mkdir(path.join(output, dir), { recursive: true })))
const browser = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--remote-debugging-port=9364', `--user-data-dir=${path.join(os.tmpdir(), 'amine-v3-typography-chrome')}`, '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--enable-unsafe-swiftshader', 'about:blank'], { windowsHide: true, stdio: 'ignore' })
let ws
let id = 0
const pending = new Map()
const errors = []
const failedRequests = []
const measurements = []
try {
  let tabs
  for (let retry = 0; retry < 80; retry++) {
    try { tabs = await (await fetch('http://127.0.0.1:9364/json')).json(); break } catch { await pause(100) }
  }
  if (!tabs) throw new Error('Chrome did not start')
  ws = new WebSocket(tabs.find((tab) => tab.type === 'page').webSocketDebuggerUrl)
  await new Promise((resolve) => ws.addEventListener('open', resolve, { once: true }))
  const send = (method, params = {}) => new Promise((resolve, reject) => { const key = ++id; pending.set(key, { resolve, reject }); ws.send(JSON.stringify({ id: key, method, params })) })
  ws.addEventListener('message', (event) => {
    const message = JSON.parse(event.data)
    if (message.id && pending.has(message.id)) { const task = pending.get(message.id); pending.delete(message.id); message.error ? task.reject(message.error) : task.resolve(message.result) }
    if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails)
    if (message.method === 'Network.responseReceived' && message.params.response.status >= 400) failedRequests.push({ url: message.params.response.url, status: message.params.response.status })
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
  const navigate = async (url, width, height, dpr = 1, selector = 'h1') => {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: dpr, mobile: width < 700 })
    await send('Page.navigate', { url })
    let ready = false
    for (let retry = 0; retry < 150; retry++) {
      await pause(80)
      ready = await evaluate(`location.href === ${JSON.stringify(url)} && document.readyState === 'complete' && !!document.querySelector(${JSON.stringify(selector)})`)
      if (ready) break
    }
    if (!ready) throw new Error(`Page not ready: ${url}`)
    await evaluate('document.fonts.ready')
    await pause(250)
  }
  const screenshot = async (name, full = false) => {
    let clip
    if (full) { const { cssContentSize } = await send('Page.getLayoutMetrics'); clip = { x: 0, y: 0, width: cssContentSize.width, height: cssContentSize.height, scale: 1 } }
    const result = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: full, ...(clip ? { clip } : {}) })
    await writeFile(path.join(output, name), Buffer.from(result.data, 'base64'))
    console.log(`Captured ${name}`)
  }
  const measure = async (option, scene, width, dpr) => {
    const value = await evaluate(`(() => { const h = document.querySelector('h1'); const s = getComputedStyle(h); const frame = document.querySelector('.exhibition-frame').getBoundingClientRect(); const r = document.createRange(); r.selectNodeContents(h); const rects = [...r.getClientRects()].filter(x=>x.width>0).map(x=>({x:x.x,y:x.y,width:x.width,height:x.height,right:x.right,bottom:x.bottom})); const canvas = document.createElement('canvas'); const c = canvas.getContext('2d'); c.font = s.fontStyle+' '+s.fontWeight+' '+s.fontSize+' '+s.fontFamily; c.fontKerning='normal'; const kern = c.measureText('Am Mo En gi ee re').width; c.fontKerning='none'; const noKern = c.measureText('Am Mo En gi ee re').width; return { text:h.textContent,family:s.fontFamily,style:s.fontStyle,weight:s.fontWeight,size:s.fontSize,lineHeight:s.lineHeight,tracking:s.letterSpacing,kerning:s.fontKerning,features:s.fontFeatureSettings,synthesis:s.fontSynthesis,opticalSizing:s.fontOpticalSizing,variations:s.fontVariationSettings,rects,clippedAtViewportEdge:rects.some(x=>x.x<frame.left+2||x.right>frame.right-2),overflow:document.documentElement.scrollWidth>innerWidth,canvasFont:c.font,canvasKerningDifference:kern-noKern,artwork:document.querySelector('.engineering-scene')?.dataset.render??null,cssFonts:[...document.fonts].filter(f=>f.status==='loaded').map(f=>({family:f.family,weight:f.weight,style:f.style,status:f.status}))}; })()`)
    const { root: documentRoot } = await send('DOM.getDocument')
    const { nodeId } = await send('DOM.querySelector', { nodeId: documentRoot.nodeId, selector: 'h1' })
    const platformFonts = await send('CSS.getPlatformFontsForNode', { nodeId })
    if (!platformFonts.fonts.some((font) => font.isCustomFont)) throw new Error('Heading failed to use a custom font')
    measurements.push({ option: option?.id ?? 'current', scene, width, dpr, ...value, platformFonts: platformFonts.fonts })
  }
  if (mode === 'review') {
    await navigate(`${base}/artifacts/v3/typography/review.html`,1440,1000)
    await evaluate(`Promise.all([...document.images].map(image=>{image.loading='eager';return image.decode()}))`)
    const result = await evaluate(`(async()=>({images:document.images.length,allImagesLoaded:[...document.images].every(image=>image.naturalWidth>0),missingLinks:(await Promise.all([...document.querySelectorAll('a[href]')].filter(a=>a.origin===location.origin&&!a.hash).map(async a=>({url:a.href,status:(await fetch(a.href,{method:'HEAD'})).status})))).filter(item=>item.status>=400)}))()`)
    measurements.push(result)
    await screenshot('review-browser.png')
  } else if (mode === 'study') {
    await navigate(`${base}/artifacts/v3/typography/stroke-study.html`,1800,1620)
    await screenshot('sheets/stroke-study.png',true)
  } else if (mode === 'individuals') {
    for (const [device, width, height] of [['desktop',1440,900],['mobile',390,844]]) {
      for (const scene of ['entrance','home']) {
        await navigate(`${base}/exhibition.html?view=${scene}`,width,height)
        await screenshot(`${device}/current-${scene}.png`)
        await measure(null,scene,width,1)
        for (const option of options) {
          await navigate(`${base}/exhibition.html?view=${scene}&typeface=${option.id}`,width,height)
          await screenshot(`${device}/${option.id}-${scene}.png`)
          await measure(option,scene,width,1)
        }
      }
    }
  } else if (mode === 'retina') {
    for (const scene of ['entrance','home']) for (const option of options) {
      await navigate(`${base}/exhibition.html?view=${scene}&typeface=${option.id}`,390,844,2)
      await screenshot(`mobile-dpr2/${option.id}-${scene}.png`)
      await measure(option,scene,390,2)
    }
  } else if (mode === 'narrow') {
    for (const scene of ['entrance','home']) for (const option of options) {
      await navigate(`${base}/exhibition.html?view=${scene}&typeface=${option.id}`,320,844)
      await measure(option,scene,320,1)
    }
  } else if (mode === 'sheets') {
    for (const [device,width,height,columns] of [['desktop',1440,900,2],['mobile',390,844,4]]) for (const scene of ['entrance','home']) {
      const sheet = `<!doctype html><html lang="en"><head><meta charset="utf-8"><link rel="icon" href="favicon.svg"><title>${scene} / ${device} / font comparison</title><style>body{margin:0;background:#e7ded1;color:#201d18;font:16px Arial,sans-serif}.grid{display:grid;grid-template-columns:repeat(${columns},${width}px)}article{width:${width}px}header{height:68px;box-sizing:border-box;padding:12px 20px;background:#f8f1e7;border-bottom:1px solid #b6a991}header b{display:block;font-size:16px;margin-bottom:5px}header span{font-size:12px}iframe{width:${width}px;height:${height}px;border:0;display:block}h1{position:absolute;left:-9999px}</style></head><body><h1>${scene} / ${device} font comparison</h1><div class="grid">${options.map(option=>`<article><header><b>${option.letter} — ${option.name}</b><span>Weight ${option.weight}${option.optical?' / optical size '+option.optical:''} / ${width} × ${height} / DPR 1</span></header><iframe title="${option.letter} ${scene}" src="../../../exhibition.html?view=${scene}&typeface=${option.id}"></iframe></article>`).join('')}</div></body></html>`
      const filename = `side-by-side-${device}-${scene}.html`
      await writeFile(path.join(output, filename),sheet)
      await navigate(`${base}/artifacts/v3/typography/${filename}`,width*columns,(height+68)*Math.ceil(options.length/columns),1,'iframe')
      await evaluate(`Promise.all([...document.querySelectorAll('iframe')].map(async frame=>{for(let n=0;n<150;n++){if(frame.contentDocument?.readyState==='complete'&&frame.contentDocument?.querySelector('h1'))break;await new Promise(r=>setTimeout(r,80))}await frame.contentDocument.fonts.ready;return true}))`)
      await pause(700)
      await screenshot(`sheets/${device}-${scene}.png`,true)
      measurements.push(await evaluate(`({sheet:true,frames:[...document.querySelectorAll('iframe')].map(f=>({url:f.contentWindow.location.href,width:f.contentWindow.innerWidth,height:f.contentWindow.innerHeight,fonts:f.contentDocument.fonts.status,artwork:f.contentDocument.querySelector('.engineering-scene')?.dataset.render??null}))})`))
    }
  }
  await writeFile(path.join(output, `browser-report-${mode}.json`),JSON.stringify({ capturedAt:new Date().toISOString(),options,measurements,runtimeErrors:errors,failedRequests },null,2))
  console.log(JSON.stringify({measurements:measurements.length,errors:errors.length,failedRequests:failedRequests.length,clipped:measurements.filter(m=>m.clippedAtViewportEdge).map(m=>({option:m.option,scene:m.scene,width:m.width}))}))
  await copyFile(path.join(root,'public/favicon.svg'),path.join(output,'favicon.svg'))
} finally {
  ws?.close()
  browser.kill()
}
