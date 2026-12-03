import { C } from './palette.js'
import { TAU } from '../engine/rng.js'
import { ellipse } from '../engine/geom.js'
import { part } from './mon.js'

export const K = {
  orange: '#F08A2E',
  cream: '#F7E3A6',
  wing: '#2F8F94',
  toad: '#62B3A6',
  toadDark: '#3E8C86',
  petal: '#EC6A84',
  petalDark: '#C8455F',
  blue: '#4D8FD6',
  blueDark: '#3A6FB0',
  shell: '#8A5A3C'
}

export const MOUTH = [80, -238]
export const BLOOM = [-14, -172]
export const CANNONS = [[46, -240], [2, -230]]
export const TAIL = [120, -122]

const N = { ink: 'night', lp: 0.75 }
const mx = (pts) => pts.map(([x, y]) => [-x, y])
const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.6), p: 1.15, register: 0 })
const claws = (k, x, y, n, dx, h) => {
  for (let i = 0; i < n; i++) part(k, [[x + i * dx, y], [x + i * dx + dx * 0.5, y - h], [x + i * dx + dx, y]], C.ivory, { raw: true, w: 3.4, ...N })
}

export function charizard(k, wing = (name, fn) => fn()) {
  const O = K.orange
  const w = [[14, -134], [50, -196], [96, -252], [150, -238], [176, -176], [150, -190], [136, -150], [112, -166], [100, -124], [70, -134], [40, -104]]
  const inner = [[26, -132], [56, -186], [98, -234], [140, -224], [160, -188], [144, -194], [130, -160], [108, -174], [96, -136], [68, -144], [44, -116]]
  for (const [name, f] of [['wl', mx], ['wr', (p) => p]]) {
    wing(name, () => {
      part(k, f(w), O, { ...N, w: 10, step: 4 })
      part(k, f(inner), K.wing, { w: 8, line: false, step: 4 })
      for (const [x, y] of [[98, -244], [148, -230]]) k.pen(f([[22, -130], [x, y]]), { ink: 'night', w: 2.2, p: 0.55 })
    })
  }
  const tail = [[30, -40], [78, -26], [116, -44], [130, -84], [120, -116]]
  k.wax(tail, { color: O, w: 22, p: 1.15, hand: 0.5 })
  k.wax(tail, { color: O, w: 16, p: 1.15, hand: 0.5 })
  k.wax(tail.map(([x, y]) => [x - 4, y + 8]), { color: K.cream, w: 6, p: 0.9, hand: 0.5 })
  k.pen(tail.map(([x, y], i) => [x - [0, 2, 10, 12, 11][i], y - [12, 12, 8, 0, 0][i]]), { ink: 'night', w: 2.4, p: 0.6 })
  k.pen(tail.map(([x, y], i) => [x + [2, 2, 8, 12, 12][i], y + [12, 13, 10, 2, 0][i]]), { ink: 'night', w: 2.4, p: 0.6 })
  for (const s of [-1, 1]) {
    part(k, [[s * 12, -64], [s * 50, -66], [s * 58, -22], [s * 62, 0], [s * 14, 0], [s * 10, -30]], O, { ...N, w: 10 })
    claws(k, s > 0 ? 22 : -62, 0, 3, 13, 12)
  }
  part(k, [[-40, -134], [0, -150], [40, -134], [54, -78], [40, -26], [-40, -26], [-54, -78]], O, { ...N, w: 13 })
  part(k, [[-22, -124], [22, -124], [34, -76], [24, -30], [-24, -30], [-34, -76]], K.cream, { w: 10, line: false })
  for (const y of [-100, -76, -52]) k.pen([[-28, y], [0, y + 4], [28, y]], { ink: 'sepia', w: 2, p: 0.45 })
  for (const s of [-1, 1]) {
    part(k, [[s * 40, -126], [s * 68, -112], [s * 84, -88], [s * 70, -80], [s * 52, -98], [s * 40, -104]], O, { ...N, w: 7 })
    claws(k, s > 0 ? 70 : -88, -80, 3, 6, -9)
  }
  part(k, [[-18, -138], [-16, -176], [-10, -204], [20, -196], [26, -168], [24, -136]], O, { ...N, w: 10 })
  k.at({ x: 6, y: -200, rot: -0.55, s: 1.2 }, () => {
    part(k, [[-8, -14], [-54, -32], [-10, -2]], O, { raw: true, w: 5, ...N })
    part(k, [[-8, 2], [-50, 8], [-8, 14]], O, { raw: true, w: 5, ...N })
    part(k, [[-6, 8], [28, 10], [60, 26], [52, 38], [20, 32], [-8, 22]], O, { ...N, w: 7 })
    part(k, [[18, 2], [72, -2], [58, 26], [24, 14]], C.scarlet, { raw: true, w: 6, line: false })
    part(k, [[-14, -16], [10, -26], [42, -22], [72, -14], [82, -2], [62, 3], [30, 5], [-10, 12]], O, { ...N, w: 10 })
    claws(k, 54, 3, 2, 10, -11)
    claws(k, 40, 26, 2, 9, 9)
    spot(k, 24, -10, 7.5, 8, C.ivory)
    spot(k, 26, -10, 3.6, 4.4, C.pine)
    k.pen([[12, -21], [36, -17]], { ink: 'night', w: 2.8, p: 0.9 })
    k.dot(72, -9, 2, { ink: 'night' })
  })
}

export function venusaur(k) {
  const T = K.toad
  for (const [x, far] of [[-66, true], [34, true], [-84, false], [62, false]]) {
    part(k, [[x - 20, -44], [x + 20, -44], [x + 24, 0], [x - 24, 0]], far ? K.toadDark : T, { raw: true, w: 9, ...N })
    claws(k, x - 20, 0, 3, 14, 11)
  }
  part(k, [[-104, -52], [-80, -92], [-30, -106], [40, -100], [84, -80], [92, -44], [60, -22], [-70, -20]], T, { ...N, w: 14 })
  for (const [x, y, r] of [[-70, -64, 9], [-40, -40, 7], [-8, -62, 8], [30, -38, 6], [-84, -40, 5]]) spot(k, x, y, r, r * 0.8, K.toadDark)
  const leaf = (a, len, wd, color) => {
    const c = Math.cos(a)
    const s = Math.sin(a)
    const P = (u, v) => [-12 + c * u - s * v, -106 + s * u + c * v]
    part(k, [P(0, -8), P(len * 0.4, -wd), P(len * 0.8, -wd * 0.7), P(len, 0), P(len * 0.8, wd * 0.7), P(len * 0.4, wd), P(0, 8)], color, { ...N, w: 9 })
    k.pen([P(6, 0), P(len * 0.9, 0)], { ink: 'night', w: 2, p: 0.45 })
  }
  leaf(Math.PI + 0.5, 112, 26, C.pine)
  leaf(-0.5, 112, 26, C.pine)
  leaf(Math.PI - 0.12, 122, 28, C.deep)
  leaf(0.12, 118, 28, C.deep)
  part(k, [[-28, -100], [-24, -150], [0, -150], [6, -100]], C.umber, { raw: true, w: 8, tint: C.bark, tp: 0.5, ...N })
  const [bx, by] = BLOOM
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + 0.3
    const px = bx + Math.cos(a) * 44
    const py = by + Math.sin(a) * 22
    part(k, ellipse(px, py, 34, 19, 14, a * 0.3), i % 2 ? K.petal : K.petalDark, { raw: true, w: 9, ...N })
    spot(k, px + Math.cos(a) * 10, py + Math.sin(a) * 5, 5, 4, C.ivory)
    spot(k, px - Math.sin(a) * 14, py + Math.cos(a) * 6, 3.4, 3, C.ivory)
  }
  part(k, ellipse(bx, by, 24, 14, 14), C.marigold, { raw: true, w: 7, tint: C.tangerine, tp: 0.6, cover: 0.5, ...N })
  part(k, [[40, -92], [56, -122], [74, -96]], T, { raw: true, w: 6, ...N })
  part(k, [[84, -96], [104, -120], [114, -90]], T, { raw: true, w: 6, ...N })
  part(k, [[36, -84], [70, -102], [112, -94], [140, -66], [138, -38], [108, -18], [64, -16], [38, -40]], T, { ...N, w: 12 })
  part(k, [[84, -50], [136, -52], [132, -34], [104, -22], [80, -30]], K.petalDark, { w: 6, ...N })
  for (const x of [92, 124]) part(k, [[x - 5, -50], [x, -38], [x + 5, -50]], C.ivory, { raw: true, w: 3, ...N })
  part(k, [[88, -82], [112, -80], [108, -66], [90, -68]], C.ivory, { raw: true, w: 4, ...N })
  k.dot(102, -73, 4, { tool: 'wax', color: C.scarlet, p: 1.15 })
  k.dot(102, -73, 1.8, { ink: 'night' })
  k.pen([[82, -88], [116, -84]], { ink: 'night', w: 3, p: 0.9 })
  for (const x of [122, 132]) k.dot(x, -62, 1.8, { ink: 'night' })
}

export function blastoise(k) {
  const B = K.blue
  const G = C.stone
  const barrel = (x0, y0, x1, y1, w) => {
    const dx = x1 - x0
    const dy = y1 - y0
    const l = Math.hypot(dx, dy)
    const nx = (-dy / l) * w
    const ny = (dx / l) * w
    part(k, [[x0 - nx, y0 - ny], [x1 - nx, y1 - ny], [x1 + nx, y1 + ny], [x0 + nx, y0 + ny]], G, { raw: true, w: 7, tint: C.ivory, tp: 0.6, cover: 0.5, ...N })
    k.wax([[x1 - nx * 1.15, y1 - ny * 1.15], [x1 + nx * 1.15, y1 + ny * 1.15]], { color: C.black, w: 8, p: 1.15, hand: 0.2 })
    k.pen([[x0 - nx * 0.3 + dx * 0.5, y0 - ny * 0.3 + dy * 0.5], [x0 + nx + dx * 0.5, y0 + ny + dy * 0.5]], { ink: 'night', w: 2, p: 0.5 })
  }
  part(k, [[-56, -34], [-92, -22], [-104, -44], [-70, -52]], B, { w: 7, ...N })
  barrel(-48, -150, CANNONS[1][0], CANNONS[1][1], 13)
  part(k, [[-70, -134], [-36, -166], [14, -160], [28, -50], [-6, -18], [-58, -30], [-82, -84]], K.shell, { ...N, w: 13, tint: C.bark, tp: 0.4, cover: 0.5 })
  k.wax([[-70, -140], [-34, -172], [18, -166]], { color: C.ivory, w: 7, p: 1.15, hand: 0.5 })
  k.wax([[-62, -24], [-6, -12], [34, -46]], { color: C.ivory, w: 7, p: 1.15, hand: 0.5 })
  barrel(-12, -156, CANNONS[0][0], CANNONS[0][1], 14)
  part(k, [[-46, -52], [-4, -52], [2, 0], [-52, 0]], K.blueDark, { raw: true, w: 9, ...N })
  part(k, [[6, -52], [48, -52], [56, 0], [4, 0]], B, { raw: true, w: 9, ...N })
  claws(k, -50, 0, 3, 16, 11)
  claws(k, 6, 0, 3, 16, 11)
  part(k, [[-18, -146], [34, -142], [60, -96], [54, -40], [4, -28], [-24, -60], [-28, -112]], K.cream, { ...N, w: 11 })
  for (const y of [-116, -90, -64]) k.pen([[-22, y], [14, y + 5], [56, y - 2]], { ink: 'sepia', w: 2.2, p: 0.55 })
  k.pen([[18, -140], [16, -32]], { ink: 'sepia', w: 2.2, p: 0.5 })
  part(k, [[14, -132], [58, -122], [84, -98], [80, -80], [60, -84], [34, -104], [14, -110]], B, { ...N, w: 8 })
  claws(k, 68, -80, 3, 6, -9)
  part(k, [[8, -186], [10, -208], [24, -192]], B, { raw: true, w: 5, ...N })
  part(k, [[30, -194], [40, -214], [50, -192]], B, { raw: true, w: 5, ...N })
  part(k, [[-4, -152], [4, -186], [36, -198], [70, -184], [80, -160], [58, -142], [14, -138]], B, { ...N, w: 10 })
  part(k, [[30, -160], [78, -162], [72, -146], [48, -138], [28, -144]], K.cream, { w: 6, ...N })
  k.pen([[40, -152], [76, -156]], { ink: 'night', w: 2.4, p: 0.8 })
  part(k, [[34, -180], [54, -178], [52, -168], [36, -166]], C.ivory, { raw: true, w: 4, ...N })
  k.dot(46, -173, 3, { tool: 'wax', color: C.bark, p: 1.15 })
  k.pen([[30, -186], [58, -180]], { ink: 'night', w: 3, p: 0.9 })
}
