import { C } from './palette.js'
import { ellipse, spline } from '../engine/geom.js'
import { part } from './mon.js'

export const F = {
  snor: '#3A7482',
  snorDark: '#2A5562',
  cream: '#F4E4BC',
  pad: '#A9825E',
  ghost: '#7352AC',
  ghostDark: '#523A80',
  drago: '#F2A03A',
  dragoDark: '#D9822A',
  wing: '#3FA39A',
  gyara: '#4585D6',
  gyaraDark: '#2A4C9A',
  maw: '#A8282C'
}

export const SNOOZE = [-88, -40]

const W = { ink: 'white', lp: 0.55 }
const N = { ink: 'night', lp: 0.75 }
const mx = (pts) => pts.map(([x, y]) => [-x, y])
const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.6), p: 1.15, register: 0 })
const tooth = (k, x, y, w, h, o = N) => part(k, [[x - w / 2, y], [x, y + h], [x + w / 2, y]], C.ivory, { raw: true, w: 3.4, ...o })

export function snorlax(k) {
  const B = F.snor
  part(k, ellipse(112, -70, 24, 28, 14), F.cream, { raw: true, w: 10, ...N })
  part(k, [[-118, 0], [-130, -46], [-98, -104], [-24, -140], [58, -132], [116, -90], [138, -36], [130, 0]], B, { w: 16, ...W })
  k.scribble(spline([[-112, -8], [-60, -22], [40, -22], [126, -8], [128, 0], [-116, 0]], true, 6), { color: F.snorDark, w: 9, p: 0.9, angle: 4, register: 0.2 })
  part(k, [[-70, -86], [-22, -128], [54, -122], [104, -86], [112, -50], [40, -60], [-40, -56]], F.cream, { w: 12, line: false })
  k.pen([[-70, -84], [-40, -55], [40, -59], [112, -49]], { ink: 'night', w: 2.4, p: 0.55 })
  part(k, ellipse(140, -36, 27, 33, 14), F.cream, { raw: true, w: 11, ...N })
  spot(k, 141, -30, 12, 15, F.pad)
  for (const [x, y] of [[124, -66], [140, -72], [156, -64]]) tooth(k, x, y + 4, 10, -13)
  part(k, [[-64, -70], [-32, -94], [4, -86], [16, -66], [-8, -54], [-50, -50]], B, { w: 9, ...W })
  for (const x of [2, 10, 17]) tooth(k, x, -70 + (x - 2) * 0.5, 7, -10)
  part(k, [[-156, -70], [-166, -112], [-134, -90]], B, { raw: true, w: 6, ...W })
  part(k, [[-112, -92], [-98, -128], [-84, -84]], B, { raw: true, w: 6, ...W })
  part(k, ellipse(-122, -52, 46, 44, 18), B, { raw: true, w: 13, ...W })
  part(k, [[-154, -48], [-142, -76], [-114, -84], [-90, -68], [-84, -42], [-98, -20], [-130, -16], [-150, -28]], F.cream, { w: 9, line: false })
  k.pen([[-146, -54], [-126, -50]], { ink: 'night', w: 3.2, p: 0.95, hand: 0.3 })
  k.pen([[-112, -56], [-92, -60]], { ink: 'night', w: 3.2, p: 0.95, hand: 0.3 })
  k.pen([[-140, -34], [-120, -29], [-98, -36]], { ink: 'night', w: 2.8, p: 0.9 })
  tooth(k, -132, -32, 6, -7)
  tooth(k, -106, -34, 6, -7)
}

export function gengar(k) {
  const G = F.ghost
  const ear = [[-46, -74], [-64, -132], [-16, -92]]
  part(k, ear, G, { raw: true, w: 7, ...W })
  part(k, mx(ear), G, { raw: true, w: 7, ...W })
  for (const x of [-22, 0, 22]) part(k, [[x - 11, -90], [x, -116 + Math.abs(x) * 0.3], [x + 11, -90]], G, { raw: true, w: 5, ...W })
  const arm = [[-54, -44], [-76, -72], [-84, -58], [-70, -30], [-56, -22]]
  part(k, arm, G, { w: 7, ...W })
  part(k, mx(arm), G, { w: 7, ...W })
  for (const s of [-1, 1]) for (const [x, y] of [[-70, -80], [-80, -76], [-88, -66]]) k.wax([[s * x, y + 8], [s * x * 1.03, y]], { color: G, w: 5, p: 1.15, hand: 0.2 })
  part(k, [[-56, 4], [-64, -40], [-46, -82], [0, -98], [46, -82], [64, -40], [56, 4]], G, { w: 13, ...W })
  k.scribble(spline([[-56, 2], [-62, -36], [-30, -18], [30, -18], [62, -36], [56, 2]], true, 5), { color: F.ghostDark, w: 8, p: 0.9, angle: 6, register: 0.2 })
  const eye = [[-40, -70], [-10, -56], [-12, -44], [-36, -50]]
  part(k, eye, C.scarlet, { raw: true, w: 5, ...N })
  part(k, mx(eye), C.scarlet, { raw: true, w: 5, ...N })
  k.dot(-22, -54, 2.6, { ink: 'night' })
  k.dot(22, -54, 2.6, { ink: 'night' })
  part(k, [[-42, -36], [0, -27], [42, -36], [34, -14], [0, -6], [-34, -14]], C.ivory, { w: 6, ...N })
  for (const x of [-22, -8, 8, 22]) k.pen([[x, -30], [x * 0.9, -10]], { ink: 'night', w: 2, p: 0.7 })
  k.pen([[-36, -22], [0, -16], [36, -22]], { ink: 'night', w: 2, p: 0.6 })
}

export function dragonite(k, wing = (name, fn) => fn()) {
  const O = F.drago
  const w = [[16, -40], [44, -100], [98, -112], [86, -76], [102, -50], [70, -44], [36, -20]]
  wing('wing', () => {
    part(k, w.map(([x, y]) => [x + 20, y + 6]), F.wing, { ...N, w: 8 })
    part(k, w, O, { ...N, w: 9 })
    part(k, [[26, -44], [48, -90], [86, -100], [76, -72], [88, -54], [64, -50], [38, -30]], F.wing, { w: 7, line: false })
    k.pen([[22, -40], [86, -104]], { ink: 'night', w: 2, p: 0.5 })
  })
  part(k, [[8, 40], [40, 78], [86, 82], [116, 46], [86, 62], [52, 54], [32, 24]], O, { ...N, w: 10 })
  k.wax([[30, 62], [60, 74], [92, 66]], { color: F.cream, w: 6, p: 1, hand: 0.5 })
  for (const x of [-30, 12]) {
    part(k, [[x - 16, 44], [x + 14, 44], [x + 10, 78], [x - 26, 80], [x - 22, 62]], x < 0 ? O : F.dragoDark, { w: 8, ...N })
    for (let i = 0; i < 3; i++) tooth(k, x - 20 + i * 9, 80, 8, 9)
  }
  part(k, [[-30, -46], [10, -56], [42, -30], [52, 20], [32, 60], [-16, 66], [-46, 36], [-50, -10]], O, { ...N, w: 13 })
  part(k, [[-40, -30], [-12, -42], [4, -4], [4, 44], [-16, 60], [-42, 36], [-47, -6]], F.cream, { w: 10, line: false })
  for (const y of [-14, 8, 30]) k.pen([[-44, y], [-20, y + 5], [3, y]], { ink: 'sepia', w: 2, p: 0.5 })
  k.pen([[36, -36], [0, -6], [-52, 22]], { ink: 'night', w: 3.4, p: 0.85 })
  part(k, [[-78, 18], [-44, 16], [-40, 50], [-80, 50]], C.umber, { raw: true, w: 8, tint: C.bark, tp: 0.4, ...N })
  part(k, [[-80, 16], [-42, 14], [-44, 32], [-60, 38], [-80, 32]], C.clay, { raw: true, w: 6, ...N })
  k.dot(-61, 34, 3, { tool: 'wax', color: C.butter, p: 1.15 })
  part(k, [[-72, -4], [-44, -12], [-40, 12], [-68, 18]], C.ivory, { raw: true, w: 6, ...N })
  k.pen([[-71, -3], [-56, 6], [-44, -11]], { ink: 'night', w: 2, p: 0.6 })
  k.dot(-56, 8, 3, { tool: 'wax', color: C.scarlet, p: 1.15 })
  part(k, [[-18, -26], [-48, -6], [-58, 12], [-44, 16], [-28, 2], [-8, -6]], O, { ...N, w: 7 })
  for (const [x0, x1] of [[-22, -34], [-2, 6]]) {
    k.wax([[x0, -108], [(x0 + x1) / 2 - 2, -128], [x1, -144]], { color: O, w: 5, p: 1.15, hand: 0.4 })
    k.pen([[x0 + 3, -108], [(x0 + x1) / 2 + 1, -128], [x1 + 3, -144]], { ink: 'night', w: 2, p: 0.6 })
  }
  part(k, [[6, -104], [18, -124], [14, -96]], O, { raw: true, w: 4, ...N })
  part(k, [[-54, -74], [-46, -104], [-16, -114], [10, -98], [10, -66], [-12, -50], [-44, -54]], O, { ...N, w: 11 })
  part(k, [[-74, -80], [-56, -92], [-40, -76], [-46, -58], [-70, -60]], O, { ...N, w: 7 })
  spot(k, -30, -88, 4.5, 6, C.black)
  k.dot(-66, -78, 1.8, { ink: 'night' })
  k.pen([[-70, -66], [-56, -62], [-46, -66]], { ink: 'night', w: 2.2, p: 0.8 })
}

function tube(line, r0, r1) {
  const c = spline(line, false, 6)
  const L = []
  const R = []
  c.forEach((p, i) => {
    const a = c[Math.max(0, i - 1)]
    const b = c[Math.min(c.length - 1, i + 1)]
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    const r = r0 + ((r1 - r0) * i) / (c.length - 1)
    const nx = (-(b[1] - a[1]) / d) * r
    const ny = ((b[0] - a[0]) / d) * r
    L.push([p[0] + nx, p[1] + ny])
    R.push([p[0] - nx, p[1] - ny])
  })
  return { c, L, R, poly: [...L, ...R.reverse()] }
}

export function gyarados(k, head = (fn) => fn()) {
  const B = F.gyara
  const hump = tube([[52, 16], [70, -30], [104, -44], [136, -28], [150, 16]], 20, 13)
  part(k, hump.poly, B, { raw: true, w: 10, ...W })
  k.wax(hump.R.slice().reverse().map(([x, y]) => [x * 0.94 + 6, y * 0.6 + 6]), { color: F.cream, w: 8, p: 1.1, hand: 0.4 })
  for (const [x, y] of [[84, -58], [118, -56]]) part(k, [[x - 10, y + 6], [x + 2, y - 20], [x + 12, y + 8]], C.ivory, { raw: true, w: 4, ...N })
  const body = tube([[-20, 24], [-46, -60], [-32, -140], [8, -200], [62, -226]], 30, 24)
  const n = body.c.length
  for (const u of [0.2, 0.42, 0.62, 0.8]) {
    const i = Math.round(u * (n - 1))
    const p = body.R[n - 1 - i]
    const q = body.c[i]
    const dx = p[0] - q[0]
    const dy = p[1] - q[1]
    part(k, [[p[0] + dy * 0.45, p[1] - dx * 0.45], [p[0] + dx * 1.1, p[1] + dy * 1.1], [p[0] - dy * 0.45, p[1] + dx * 0.45]], C.ivory, { raw: true, w: 5, ...N })
  }
  part(k, body.poly, B, { raw: true, w: 12, ...W })
  const belly = body.c.map((p, i) => [p[0] + (body.L[i][0] - p[0]) * 0.62, p[1] + (body.L[i][1] - p[1]) * 0.62])
  k.wax(belly, { color: F.cream, w: 15, p: 1.15, hand: 0.4 })
  k.wax(belly, { color: F.cream, w: 11, p: 1.15, hand: 0.4 })
  for (let i = 3; i < n - 2; i += 4) k.pen([body.L[i], body.c[i], body.R[n - 1 - i]], { ink: 'night', w: 2.2, p: 0.5 })
  head(() => {
    k.at({ x: 62, y: -226 }, () => {
      part(k, [[-22, -8], [-64, -34], [-54, 2], [-72, 22], [-28, 16]], C.ivory, { raw: true, w: 6, ...N })
      for (const pts of [[[-8, -32], [-14, -68], [10, -36]], [[12, -38], [22, -90], [38, -36]], [[40, -34], [60, -70], [58, -28]]]) part(k, pts, F.gyaraDark, { raw: true, w: 6, ...W })
      part(k, [[-22, 4], [14, 22], [52, 46], [86, 52], [82, 66], [40, 66], [0, 46], [-28, 22]], B, { w: 8, ...W })
      k.wax([[-10, 30], [36, 56], [78, 60]], { color: F.cream, w: 7, p: 1.1, hand: 0.4 })
      part(k, [[6, -2], [94, -6], [84, 52], [30, 32]], F.maw, { raw: true, w: 9, line: false })
      k.wax([[40, 30], [66, 42]], { color: C.rose, w: 8, p: 1, hand: 0.4 })
      part(k, [[-26, -26], [10, -42], [56, -36], [94, -18], [100, -2], [60, -5], [20, -2], [-22, 8]], B, { w: 10, ...W })
      k.wax([[66, -10], [96, -8]], { color: F.cream, w: 6, p: 1.1, hand: 0.3 })
      tooth(k, 58, -4, 11, 16)
      tooth(k, 86, -5, 11, 16)
      tooth(k, 52, 46, 10, -14)
      tooth(k, 76, 52, 10, -14)
      for (const pts of [[[90, -14], [120, -30], [138, -6], [130, 22]], [[72, 62], [102, 74], [112, 100]]]) {
        k.wax(pts, { color: B, w: 6, p: 1.15, hand: 0.5 })
        k.wax(pts, { color: C.sky, w: 2.6, p: 1, hand: 0.5 })
      }
      spot(k, 36, -20, 7, 6, C.ivory)
      k.dot(38, -19, 2.8, { tool: 'wax', color: C.scarlet, p: 1.15 })
      k.pen([[22, -30], [48, -22]], { ink: 'night', w: 3.2, p: 0.95, hand: 0.2 })
    })
  })
}
