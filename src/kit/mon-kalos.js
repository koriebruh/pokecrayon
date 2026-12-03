import { C } from './palette.js'
import { ellipse } from '../engine/geom.js'
import { part } from './mon.js'

export const K = {
  dark: '#1B2444',
  blue: '#2F6FC2',
  antler: '#F3E6B0',
  black: '#2A2326',
  red: '#D0281E',
  crystal: '#F8E4EA',
  violet: '#8B5FD0',
  azure: '#3FA9F5'
}

const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.7), p: 1.15, register: 0 })
const mxs = (pts, s) => pts.map(([x, y]) => [x * s, y])

const TINES = [
  [[60, -330], [50, -402], C.scarlet],
  [[10, -360], [-12, -432], C.tangerine],
  [[-20, -372], [-66, -396], C.marigold],
  [[-10, -366], [-74, -342], C.leaf],
  [[126, -336], [108, -412], C.lagoon],
  [[160, -374], [160, -444], K.azure],
  [[170, -380], [206, -418], K.violet],
  [[176, -378], [214, -360], C.rose]
]

export const GEMS = TINES.map(([a, b]) => [a[0] + (b[0] - a[0]) * 0.62, a[1] + (b[1] - a[1]) * 0.62])

export function xerneas(k) {
  const D = K.dark
  const B = K.blue
  const A = K.antler
  const o = { ink: 'white', lp: 0.4, lw: 2.2 }
  const leg = (x, dx, color, tip) => {
    part(k, [[x - 12, -128], [x + 12, -128], [x + 7 + dx, -62], [x + 3 + dx, 0], [x - 3 + dx, 0], [x - 7 + dx, -62]], color, { raw: true, w: 6, ...o })
    k.wax([[x + dx - 5, -22], [x + dx + 5, -22]], { color: tip, w: 5, p: 1.15, hand: 0.3 })
    k.wax([[x + dx - 5, -36], [x + dx + 5, -36]], { color: tip, w: 3.4, p: 1, hand: 0.3 })
  }
  part(k, [[-92, -152], [-134, -182], [-118, -140]], B, { raw: true, w: 5, ...o })
  leg(-52, 14, '#151C36', C.leaf)
  leg(84, 12, '#151C36', C.marigold)
  part(k, [[-98, -150], [-50, -174], [30, -170], [80, -186], [100, -150], [74, -116], [-40, -108], [-100, -122]], D, { w: 12, ...o })
  k.wax([[-80, -146], [-30, -160], [30, -156]], { color: B, w: 4, p: 0.8 })
  leg(-76, -6, D, C.scarlet)
  leg(62, -4, D, K.azure)
  part(k, [[48, -178], [98, -150], [126, -250], [106, -278], [84, -252], [68, -204]], B, { w: 9, ...o })
  k.wax([[70, -176], [92, -216], [104, -256]], { color: C.sky, w: 4, p: 0.8 })
  for (const [x0, y0, pts] of [
    [98, -284, [[98, -284], [60, -330], [10, -360], [-50, -384]]],
    [108, -288, [[108, -288], [126, -336], [166, -378], [196, -398]]]
  ]) {
    k.wax(pts, { color: A, w: 11, p: 1.15, hand: 0.5 })
    k.pen(pts.map(([x, y]) => [x - 2, y + 5]), { ink: 'sepia', w: 2, p: 0.6 })
    k.dot(x0, y0, 3, { ink: 'sepia' })
  }
  for (const [a, b, color] of TINES) {
    k.wax([a, b], { color: A, w: 9, p: 1.15, hand: 0.4 })
    const g = [a[0] + (b[0] - a[0]) * 0.62, a[1] + (b[1] - a[1]) * 0.62]
    const rot = Math.atan2(b[1] - a[1], b[0] - a[0])
    k.scribble(ellipse(g[0], g[1], 15, 8.5, 12, rot), { color, w: 6, p: 1.15, register: 0 })
    k.pen(ellipse(g[0], g[1], 15, 8.5, 12, rot), { closed: true, ink: 'night', w: 1.8, p: 0.6 })
  }
  part(k, [[86, -274], [112, -294], [150, -272], [174, -252], [156, -240], [116, -244], [92, -252]], B, { w: 7, ...o })
  part(k, [[156, -262], [176, -252], [158, -242]], D, { raw: true, w: 4, line: false })
  part(k, [[92, -276], [72, -300], [100, -288]], B, { raw: true, w: 4, ...o })
  spot(k, 126, -268, 8, 7, C.mist)
  k.pen([[121, -273], [131, -263]], { ink: 'night', w: 2.4, p: 0.95, hand: 0 })
  k.pen([[131, -273], [121, -263]], { ink: 'night', w: 2.4, p: 0.95, hand: 0 })
}

export function yveltalWing(k, s) {
  const o = { ink: 'night', lp: 0.6 }
  part(k, mxs([[8, -44], [60, -96], [124, -150], [160, -226], [186, -176], [236, -214], [220, -150], [268, -140], [216, -108], [176, -66], [160, -22], [134, -62], [112, -10], [86, -48], [44, 14], [12, 22]], s), K.black, { raw: true, w: 12, ...o })
  part(k, mxs([[30, -30], [82, -86], [140, -138], [196, -148], [160, -92], [102, -52], [50, -4]], s), K.red, { raw: true, w: 9, line: false })
  for (const x of [70, 110, 150]) k.pen(mxs([[x, -74 - (x - 70) * 0.75], [x + 14, -34 - (x - 70) * 0.9]], s), { ink: 'night', w: 3, p: 0.9 })
}

export function yveltal(k) {
  const o = { ink: 'night', lp: 0.6 }
  part(k, [[-24, 26], [24, 26], [42, 130], [66, 206], [32, 184], [16, 224], [0, 190], [-16, 224], [-32, 184], [-66, 206], [-42, 130]], K.black, { raw: true, w: 12, ...o })
  part(k, [[-12, 50], [12, 50], [26, 130], [34, 172], [0, 164], [-34, 172], [-26, 130]], K.red, { raw: true, w: 8, line: false })
  for (const y of [84, 116, 148]) k.pen([[-22, y + 8], [0, y], [22, y + 8]], { ink: 'night', w: 3, p: 0.9 })
  part(k, [[-36, -48], [0, -62], [36, -48], [32, 30], [0, 52], [-32, 30]], K.black, { w: 10, ...o })
  part(k, [[-20, -34], [0, -42], [20, -34], [16, 22], [0, 34], [-16, 22]], K.red, { w: 7, line: false })
  k.pen([[-14, -8], [0, 2], [14, -8]], { ink: 'night', w: 3, p: 0.9 })
  part(k, [[-12, -104], [-58, -160], [-64, -112], [-22, -84]], K.black, { raw: true, w: 6, ...o })
  part(k, [[12, -104], [58, -160], [64, -112], [22, -84]], K.black, { raw: true, w: 6, ...o })
  part(k, ellipse(0, -52, 50, 20, 18), C.stone, { raw: true, w: 8, tint: C.ivory, tp: 0.5, ...o })
  for (const x of [-30, -10, 10, 30]) k.pen([[x, -64], [x * 1.15, -40]], { ink: 'night', w: 2, p: 0.5 })
  part(k, [[-24, -104], [0, -118], [24, -104], [20, -74], [0, -44], [-20, -74]], K.black, { raw: true, w: 8, ...o })
  part(k, [[-8, -70], [8, -70], [0, -48]], K.red, { raw: true, w: 4, line: false })
  for (const x of [-11, 11]) {
    spot(k, x, -90, 7, 5.5, K.azure)
    k.dot(x, -90, 2.2, { ink: 'white' })
  }
}
