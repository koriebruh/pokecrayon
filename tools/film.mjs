import { spawn } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { serve, root } from './serve.mjs'

const CHROME = process.env.CHROME || (process.platform === 'darwin' ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : 'google-chrome')
const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, '').split('=')))
const fps = Number(args.fps ?? 30)
const [W, H] = (args.size ?? '1280x720').split('x').map(Number)
const per = Number(args.per ?? 2.1)
const from = Number(args.from ?? 0)
const dpr = Number(args.dpr ?? 1)
const file = path.resolve(root, args.out ?? 'film/tour.mp4')
fs.mkdirSync(path.dirname(file), { recursive: true })

function launch(profile) {
  return new Promise((resolve, reject) => {
    const child = spawn(CHROME, ['--headless=new', ...(process.platform === 'darwin' ? ['--use-angle=metal'] : []), '--enable-gpu', '--ignore-gpu-blocklist', '--remote-debugging-port=0', `--user-data-dir=${profile}`, `--window-size=${W},${H}`, '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] })
    let buf = ''
    const timer = setTimeout(() => reject(new Error('Chrome did not start')), 20000)
    child.stderr.on('data', (d) => {
      buf += d
      const m = buf.match(/DevTools listening on (ws:\/\/\S+)/)
      if (m) {
        clearTimeout(timer)
        resolve({ child, ws: m[1] })
      }
    })
  })
}

function connect(url) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url)
    let id = 0
    const waiting = new Map()
    ws.addEventListener('open', () =>
      resolve({
        send(method, params = {}, sessionId) {
          const n = ++id
          ws.send(JSON.stringify({ id: n, method, params, sessionId }))
          return new Promise((res, rej) => waiting.set(n, { res, rej, method }))
        },
        close: () => ws.close()
      })
    )
    ws.addEventListener('error', reject)
    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data)
      if (msg.id && waiting.has(msg.id)) {
        const w = waiting.get(msg.id)
        waiting.delete(msg.id)
        if (msg.error) w.rej(new Error(`${w.method}: ${msg.error.message}`))
        else w.res(msg.result)
      } else if (msg.method === 'Runtime.exceptionThrown') console.error('[page]', msg.params.exceptionDetails.exception?.description)
    })
  })
}

const { server, port } = await serve(0)
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'pokecrayon-film-'))
const { child, ws } = await launch(profile)
const silent = file.replace(/\.mp4$/, '.silent.mp4')
const wav = file.replace(/\.mp4$/, '.wav')
const enc = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', String(args.crf ?? 23), '-pix_fmt', 'yuv420p', silent], { stdio: ['pipe', 'inherit', 'inherit'] })
let code = 0
try {
  const cdp = await connect(ws)
  const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' })
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true })
  const S = (m, p) => cdp.send(m, p, sessionId)
  await S('Page.enable')
  await S('Runtime.enable')
  await S('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: dpr, mobile: false })
  await S('Page.navigate', { url: `http://127.0.0.1:${port}/index.html?shot=1` })
  const evaluate = async (expression) => {
    const r = await S('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text)
    return r.result.value
  }
  const t0 = Date.now()
  while (!(await evaluate('window.__ready === true').catch(() => false))) {
    if (Date.now() - t0 > 60000) throw new Error('page never became ready')
    await new Promise((r) => setTimeout(r, 100))
  }
  const count = await evaluate(`(async () => {
    const m = await import('/src/scenes/index.js')
    window.__defs = await m.load()
    const s = document.createElement('style')
    s.textContent = '.shot #tag{display:flex!important}#tag button{display:none!important}#when{margin:0 .4rem!important;font-size:${Math.round(W / 46)}px!important}#tag{padding:.5rem 1.2rem!important;bottom:${Math.round(H / 30)}px!important}'
    document.head.append(s)
    await document.fonts.load('24px "Patrick Hand"')
    return window.__defs.length
  })()`)
  const scenes = Number(args.scenes ?? count)
  const last = Math.round(scenes * per * fps)
  const start = Date.now()
  for (let f = Math.round(from * per * fps); f < last; f++) {
    const t = f / fps
    const b = t / per
    const k = Math.floor(b)
    const u = b - k
    const pos = k + u - (0.7 * Math.sin(2 * Math.PI * u)) / (2 * Math.PI)
    await evaluate(`(async () => {
      const d = window.__defs[${Math.round(pos) % count}]
      document.getElementById('when').textContent = ${JSON.stringify(args.url && f >= last - fps * 1.5 ? args.url : '')} || d.when + ' · ' + d.name
      await window.__set(${JSON.stringify({ pos, time: t, intro: 1 })})
    })()`)
    const shot = await S('Page.captureScreenshot', { format: 'jpeg', quality: 95, captureBeyondViewport: false })
    if (!enc.stdin.write(Buffer.from(shot.data, 'base64'))) await new Promise((r) => enc.stdin.once('drain', r))
    if (f % (fps * 10) === 0) console.log(`frame ${f} of ${last}, ${((Date.now() - start) / 1000).toFixed(0)}s`)
  }
  // the soundtrack: the site's own sound engine, rendered offline along the same camera path
  const seconds = last / fps
  const b64 = await evaluate(`(async () => {
    const { createSound } = await import('/src/sound.js')
    const rate = 44100
    const ctx = new OfflineAudioContext(1, Math.ceil(${seconds} * rate), rate)
    const moods = window.__defs.map((d) => d.mood)
    const sound = createSound(() => moods, () => ctx)
    sound.set(true)
    for (let t = 0; t < ${seconds}; t += 0.1) {
      ctx.suspend(t).then(() => {
        const b = t / ${per}
        const k = Math.floor(b)
        const u = b - k
        sound.update(k + u - (0.7 * Math.sin(2 * Math.PI * u)) / (2 * Math.PI), false)
        ctx.resume()
      })
    }
    const data = (await ctx.startRendering()).getChannelData(0)
    const pcm = new Int16Array(data.length)
    for (let i = 0; i < data.length; i++) pcm[i] = Math.max(-1, Math.min(1, data[i])) * 32767
    const bytes = new Uint8Array(pcm.buffer)
    let s = ''
    for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 32768))
    return btoa(s)
  })()`)
  const pcm = Buffer.from(b64, 'base64')
  const head = Buffer.alloc(44)
  head.write('RIFF', 0)
  head.writeUInt32LE(36 + pcm.length, 4)
  head.write('WAVEfmt ', 8)
  head.writeUInt32LE(16, 16)
  head.writeUInt16LE(1, 20)
  head.writeUInt16LE(1, 22)
  head.writeUInt32LE(44100, 24)
  head.writeUInt32LE(88200, 28)
  head.writeUInt16LE(2, 32)
  head.writeUInt16LE(16, 34)
  head.write('data', 36)
  head.writeUInt32LE(pcm.length, 40)
  fs.writeFileSync(wav, Buffer.concat([head, pcm]))
  cdp.close()
} catch (err) {
  console.error(String(err.stack || err))
  code = 1
} finally {
  enc.stdin.end()
  await new Promise((r) => enc.on('close', r))
  if (!code && fs.existsSync(wav)) {
    const d = fs.statSync(wav).size / 88200
    const mux = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', silent, '-i', wav, '-c:v', 'copy', '-af', `loudnorm=I=-16:TP=-1.5,afade=t=in:d=0.4,afade=t=out:st=${(d - 1.5).toFixed(2)}:d=1.5`, '-c:a', 'aac', '-b:a', '192k', '-ar', '44100', '-shortest', '-movflags', '+faststart', file], { stdio: 'inherit' })
    code = await new Promise((r) => mux.on('close', r))
    if (!code) for (const f of [silent, wav]) fs.rmSync(f)
  }
  child.kill('SIGKILL')
  server.close()
  setTimeout(() => {
    fs.rmSync(profile, { recursive: true, force: true })
    console.log(code ? 'failed' : `wrote ${file}`)
    process.exit(code)
  }, 300)
}
