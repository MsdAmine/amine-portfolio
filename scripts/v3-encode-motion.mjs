import { spawn } from 'node:child_process'
import { readFile, writeFile } from 'node:fs/promises'
import { once } from 'node:events'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = fileURLToPath(new URL('../', import.meta.url))
const output = path.join(root, 'artifacts/v3')
const recording = JSON.parse(await readFile(path.join(output, 'motion/recording.json'), 'utf8'))
const frames = recording.timestamps
if (frames.length < 2) throw new Error('Insufficient actual browser frames')
const fps = 30
const duration = Math.min(12, frames.at(-1).timestamp - frames[0].timestamp)
const encoder = spawn('C:/Users/mouss/AppData/Local/ms-playwright/ffmpeg-1013/ffmpeg-win64.exe', ['-hide_banner', '-y', '-f', 'image2pipe', '-r', String(fps), '-c:v', 'mjpeg', '-i', 'pipe:0', '-an', '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '32', '-deadline', 'realtime', '-cpu-used', '6', '-pix_fmt', 'yuv420p', path.join(output, 'artwork-motion.webm')], { windowsHide: true, stdio: ['pipe', 'ignore', 'pipe'] })
let log = ''
encoder.stderr.on('data', (chunk) => { log += chunk.toString() })
encoder.stdin.on('error', () => {})
let sourceIndex = 0
let used = 0
let lastFile = ''
let lastBuffer
for (let frame = 0; frame < Math.floor(duration * fps); frame++) {
  const at = frames[0].timestamp + frame / fps
  while (sourceIndex + 1 < frames.length && frames[sourceIndex + 1].timestamp <= at) sourceIndex++
  const file = frames[sourceIndex].filename
  if (file !== lastFile) {
    lastBuffer = await readFile(path.join(output, 'motion/frames', file))
    lastFile = file
    used++
  }
  if (!encoder.stdin.write(lastBuffer)) await once(encoder.stdin, 'drain')
}
encoder.stdin.end()
const [code] = await once(encoder, 'close')
await writeFile(path.join(output, 'motion/encoding.log'), log)
if (code !== 0) throw new Error(log)
await writeFile(path.join(output, 'motion/encoding.json'), JSON.stringify({ source: 'Actual browser screencast frames', sourceFrames: frames.length, sampledFrames: Math.floor(duration * fps), distinctFramesUsed: used, fps, duration, output: 'artwork-motion.webm' }, null, 2))
console.log(`Encoded ${duration.toFixed(2)}s / ${used} distinct browser frames to artwork-motion.webm`)
