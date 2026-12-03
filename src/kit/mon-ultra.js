import { C } from './palette.js'
import { TAU } from '../engine/rng.js'
import { ellipse } from '../engine/geom.js'
import { part } from './mon.js'

export const U = {
  white: '#F4F4F8',
  glass: '#BFE9F2',
  cyan: '#6FE0F0',
  red: '#D5352E',
  green: '#8CCBA2',
  dgreen: '#3E8C6C',
  char: '#2E2C3A',
  black: '#17161C',
  gray: '#5A5C6C',
  blue: '#3F86E0',
  purple: '#A870EC',
  dpurple: '#7B4FD6',
  lilac: '#C9B6E8',
  magenta: '#D2479A',
  yellow: '#F5D64A'
}

const W = { ink: 'white', lp: 0.55 }
const N = { ink: 'night', lp: 0.7 }
const p = (k, pts, color, o = {}) => part(k, pts, color, { raw: true, w: 5, lw: 2.2, ...o })
const oval = (k, x, y, rx, ry, color, o = {}) => p(k, ellipse(x, y, rx, ry, 16), color, { w: Math.max(3, Math.min(rx, ry) * 0.6), ...o })
const spot = (k, x, y, r, color) => k.scribble(ellipse(x, y, r, r, 10), { color, w: Math.max(2.5, r * 0.7), p: 1.15, register: 0 })
const mx = (pts, s) => pts.map(([x, y]) => [x * s, y])
const line = (k, pts, color, w, o = {}) => k.wax(pts, { color, w, p: 1.15, hand: 0.4, ...o })

function star(cx, cy, r1, r0, n, a0 = -Math.PI / 2) {
  const pts = []
  for (let i = 0; i < n * 2; i++) {
    const a = a0 + (i / (n * 2)) * TAU
    const r = i % 2 ? r0 : r1
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r])
  }
  return pts
}

export function nihilego(k) {
  for (let i = 0; i < 6; i++) {
    const x = -20 + i * 8
    const out = (i - 2.5) * 5
    line(k, [[x, 8], [x + out * 0.5, 26], [x + out, 40], [x + out * 1.6, 50]], i % 2 ? U.glass : U.white, 4.5)
  }
  oval(k, 0, 8, 14, 11, U.white, { ...N, tint: U.glass, tp: 0.6 })
  p(k, [[-38, -2], [-24, -13], [24, -13], [38, -2], [24, 4], [-24, 4]], U.white, { ...N, tint: U.glass, tp: 0.6 })
  p(k, [[-26, -11], [-31, -30], [-17, -46], [0, -50], [17, -46], [31, -30], [26, -11]], U.white, { ...N, raw: false, tint: U.glass, tp: 0.5, cover: 0.5 })
  for (const [x, y] of [[-13, -30], [10, -35], [0, -21], [17, -22]]) spot(k, x, y, 3, U.cyan)
  k.pen([[-18, -40], [-8, -45]], { ink: 'white', w: 2, p: 0.9 })
}

export function buzzwole(k) {
  const R = U.red
  for (const s of [-1, 1]) {
    line(k, mx([[8, 18], [24, 34], [30, 52]], s), U.gray, 6)
    line(k, mx([[4, 20], [10, 38], [13, 54]], s), '#A82824', 5)
    p(k, mx([[6, -24], [28, -54], [40, -44]], s), C.tangerine, { ...N, w: 4 })
  }
  p(k, [[-20, -24], [20, -24], [9, 20], [-9, 20]], R, N)
  k.pen([[0, -22], [0, 6]], { ink: 'night', w: 2, p: 0.7 })
  k.pen([[-12, -8], [0, -4], [12, -8]], { ink: 'night', w: 2, p: 0.7 })
  for (const s of [-1, 1]) {
    oval(k, s * 35, -12, 20, 17, R, N)
    k.wax(mx([[26, -20], [36, -26], [46, -18]], s), { color: C.tangerine, w: 3, p: 1, hand: 0.3 })
    oval(k, s * 43, -38, 12, 14, R, N)
    oval(k, s * 40, -55, 8, 7, '#F2B0A0', N)
  }
  oval(k, 0, -32, 8, 8, R, N)
  line(k, [[0, -38], [5, -50], [3, -62]], '#C4C8D4', 3.5)
  k.dot(-3, -33, 1.6, { ink: 'night' })
  k.dot(3, -33, 1.6, { ink: 'night' })
}

export function pheromosa(k) {
  const L = U.lilac
  line(k, [[-2, -70], [-14, -84], [-24, -60], [-26, -20], [-20, 10]], U.white, 3.5)
  line(k, [[2, -70], [14, -84], [24, -60], [26, -24], [22, 4]], U.white, 3.5)
  line(k, [[-6, 6], [-11, 44], [-7, 80]], U.white, 6.5)
  line(k, [[6, 6], [12, 44], [10, 80]], U.white, 6.5)
  for (const [x, y] of [[-11, 44], [12, 44]]) spot(k, x, y, 3.4, L)
  p(k, [[-11, 78], [-3, 78], [-9, 86]], U.yellow, { line: false, w: 3 })
  p(k, [[6, 78], [14, 78], [14, 86]], U.yellow, { line: false, w: 3 })
  p(k, [[-8, -12], [8, -12], [17, 10], [0, 17], [-17, 10]], U.white, { ...N, tint: L, tp: 0.6 })
  line(k, [[0, -52], [0, -12]], U.white, 9)
  k.wax([[0, -46], [0, -18]], { color: L, w: 2.4, p: 0.9, hand: 0.2 })
  line(k, [[-3, -48], [-14, -28], [-11, -8]], U.white, 4.5)
  line(k, [[3, -48], [14, -30], [12, -10]], U.white, 4.5)
  oval(k, 0, -63, 8, 10, U.white, N)
  p(k, [[-5, -70], [0, -86], [5, -70]], U.white, N)
  k.dot(-3, -62, 1.8, { tool: 'wax', color: U.purple, p: 1.15 })
  k.dot(3, -62, 1.8, { tool: 'wax', color: U.purple, p: 1.15 })
}

export function xurkitree(k) {
  const cable = (pts, w = 6) => {
    line(k, pts, '#7E86A8', w + 4)
    line(k, pts, U.black, w)
  }
  const tie = (x, y, a = 0) => k.wax([[x - 6 * Math.cos(a), y - 6 * Math.sin(a)], [x + 6 * Math.cos(a), y + 6 * Math.sin(a)]], { color: U.white, w: 2.6, p: 1.15, hand: 0 })
  cable([[0, 20], [20, 38], [27, 60]], 4)
  p(k, [[22, 58], [32, 58], [32, 70], [22, 70]], U.white, { ...N, w: 4 })
  cable([[0, 22], [-10, 50], [-16, 80]])
  cable([[0, 22], [12, 50], [16, 80]])
  cable([[0, -34], [-20, -22], [-26, 4]], 5)
  cable([[0, -34], [22, -24], [26, 2]], 5)
  cable([[0, -50], [4, -20], [-3, 4], [0, 22]], 8)
  for (const [x, y, a] of [[2, -40, 0], [1, -10, 0], [-1, 12, 0], [-9, 48, 0.3], [11, 48, -0.3], [-17, -24, 1], [19, -25, -1]]) tie(x, y, a)
  for (const [x, y] of [[-27, 8], [27, 6], [-17, 84], [17, 84]]) p(k, star(x, y, 8, 3, 4, 0.4), U.white, { line: false, w: 3 })
  p(k, star(0, -68, 21, 8, 8), U.white, { ...N, lp: 0.4 })
  spot(k, 0, -68, 5, U.yellow)
}

export function celesteela(k) {
  const G = U.green
  const D = U.dgreen
  for (const s of [-1, 1]) {
    p(k, mx([[30, -64], [46, -96], [60, -60], [64, 66], [34, 70], [30, -10]], s), G, { ...N, w: 8 })
    k.scribble(mx([[48, -60], [60, -60], [64, 66], [50, 68]], s), { color: D, w: 6, p: 0.8, angle: 80, register: 0.2 })
    for (const y of [-34, 6, 42]) k.pen(mx([[31, y + 3], [47, y], [63, y + 3]], s), { ink: 'night', w: 2.2, p: 0.7 })
    k.scribble(ellipse(s * 49, 68, 15, 4.5, 12), { color: U.black, w: 4, p: 1.15, register: 0 })
    k.wax(mx([[34, 70], [49, 74], [64, 67]], s), { color: U.yellow, w: 3, p: 1.1, hand: 0.3 })
    line(k, mx([[14, -56], [32, -50]], s), D, 8)
  }
  p(k, [[-15, -72], [15, -72], [20, 30], [38, 108], [-38, 108], [-20, 30]], G, { ...N, w: 9 })
  k.scribble([[-20, 34], [20, 34], [38, 108], [-38, 108]], { color: D, w: 7, p: 0.85, angle: 80, register: 0.2 })
  for (const y of [-42, -8, 30]) k.pen([[-18, y], [0, y - 3], [18, y]], { ink: 'night', w: 2.2, p: 0.7 })
  for (const x of [-18, 0, 18]) k.wax([[x * 0.6, 40], [x * 1.4, 104]], { color: G, w: 3, p: 0.9, hand: 0.3 })
  k.wax([[-38, 108], [38, 108]], { color: U.yellow, w: 4, p: 1.1, hand: 0.3 })
  oval(k, 0, -85, 10, 11, '#EAF4EC', N)
  p(k, [[-28, -97], [0, -106], [28, -97], [0, -92]], D, { ...N, w: 4 })
  p(k, [[-5, -104], [0, -122], [5, -104]], G, { ...N, w: 3 })
  k.dot(-4, -84, 1.7, { ink: 'night' })
  k.dot(4, -84, 1.7, { ink: 'night' })
}

export function kartana(k) {
  const o = { ink: 'night', lp: 0.6, lw: 1.8, w: 3.4 }
  for (const s of [-1, 1]) {
    p(k, mx([[3, -4], [23, -15], [6, 3]], s), U.white, o)
    p(k, mx([[3, 6], [10, 21], [0, 11]], s), U.white, o)
    k.wax(mx([[14, -9], [22, -14]], s), { color: C.tangerine, w: 2.6, p: 1.15, hand: 0 })
  }
  p(k, [[-4, -8], [0, -23], [4, -8]], U.white, o)
  p(k, [[0, -10], [6, 0], [0, 9], [-6, 0]], C.tangerine, o)
  k.dot(0, -1, 2, { tool: 'wax', color: U.yellow, p: 1.15 })
}

export function guzzlord(k) {
  const B = U.char
  for (const s of [-1, 1]) {
    oval(k, s * 50, 86, 21, 12, B, W)
    for (let i = 0; i < 3; i++) p(k, mx([[38 + i * 10, 96], [42 + i * 10, 84], [47 + i * 10, 96]], s), C.ivory, { line: false, w: 3 })
    p(k, mx([[80, -8], [99, 6], [93, 24], [78, 12]], s), B, W)
  }
  p(k, ellipse(0, 8, 90, 78, 28), B, { ...W, w: 12 })
  for (const [x, y, r] of [[-68, -28, 5], [70, -22, 5], [-80, 20, 4], [78, 30, 4], [-40, -52, 4], [42, -54, 4], [-62, 56, 5], [60, 58, 5]]) spot(k, x, y, r, U.yellow)
  oval(k, 0, -76, 15, 11, B, W)
  for (const s of [-1, 1]) {
    p(k, mx([[8, -84], [16, -98], [14, -80]], s), B, { ...W, w: 3 })
    spot(k, s * 6, -76, 2.6, U.cyan)
  }
  p(k, ellipse(0, 16, 63, 45, 24), '#23308A', { line: false, w: 10 })
  k.scribble(ellipse(0, 20, 38, 24, 18), { color: '#0F1030', w: 8, p: 1.15, register: 0.2 })
  k.pen(ellipse(0, 16, 63, 45, 24), { closed: true, ink: 'white', w: 2.4, p: 0.6 })
  for (let i = 0; i < 9; i++) {
    const x = -52 + i * 13
    const e = Math.sqrt(Math.max(0, 1 - (x / 63) ** 2)) * 45
    p(k, [[x - 6, 16 - e + 1], [x, 16 - e + 15], [x + 6, 16 - e + 1]], C.ivory, { line: false, w: 3.4 })
    p(k, [[x - 6, 16 + e - 1], [x, 16 + e - 15], [x + 6, 16 + e - 1]], C.ivory, { line: false, w: 3.4 })
  }
  for (const s of [-1, 1]) {
    const arm = mx([[24, 14], [48, -8], [66, -44], [60, -72]], s)
    line(k, arm, U.blue, 11)
    k.wax(arm.map(([x, y]) => [x - s * 2, y - 2]), { color: U.cyan, w: 3, p: 0.9, hand: 0.4 })
    p(k, mx([[52, -70], [48, -94], [60, -80]], s), U.blue, { ...W, w: 3.4 })
    p(k, mx([[60, -74], [72, -92], [68, -70]], s), U.blue, { ...W, w: 3.4 })
  }
}

export function stakataka(k) {
  const G = '#565866'
  const L = '#8A8E9E'
  const box = (x0, y0, x1, y1, color, tint) => p(k, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], color, { ...W, w: 7, tint, tp: 0.6 })
  box(-30, 14, -8, 48, '#3E404C')
  box(8, 14, 30, 48, '#3E404C')
  box(-64, 8, -36, 54, G, L)
  box(36, 8, 64, 54, G, L)
  box(-24, -55, 24, -32, G, L)
  box(-52, -36, 52, 14, G, L)
  for (const y of [-20, -4]) k.pen([[-52, y], [52, y]], { ink: 'white', w: 1.8, p: 0.4 })
  for (const [x, y0] of [[-34, -36], [-8, -36], [22, -36], [-22, -20], [6, -20], [34, -20], [-36, -4], [-10, -4], [18, -4]]) k.pen([[x, y0], [x, y0 + 16]], { ink: 'white', w: 1.8, p: 0.4 })
  for (const y of [24, 40]) for (const s of [-1, 1]) k.pen(mx([[36, y], [64, y]], s), { ink: 'white', w: 1.8, p: 0.4 })
  k.wax([[-34, 16], [34, 16]], { color: C.tangerine, w: 3, p: 1, hand: 0.2 })
  const eyes = [[-43, -28, 0], [-21, -12, 1], [8, -28, 0], [32, -12, 0], [0, -45, 1], [-50, 31, 0], [50, 16, 0], [45, 4, 0], [-6, 5, 0]]
  for (const [x, y, red] of eyes) {
    k.scribble([[x - 6, y - 4], [x + 6, y - 4], [x + 6, y + 4], [x - 6, y + 4]], { color: red ? U.red : U.blue, w: 4, p: 1.15, register: 0 })
    k.dot(x, y, 1.8, { ink: 'white' })
  }
}

export function blacephalon(k, toss = (fn) => fn()) {
  const P = '#F06CA8'
  const B = '#5A6AD8'
  for (const s of [-1, 1]) {
    line(k, mx([[6, 30], [12, 50], [14, 64]], s), U.white, 7)
    for (const y of [40, 52]) k.wax(mx([[6 + (y - 30) * 0.24, y], [15 + (y - 30) * 0.24, y]], s), { color: s < 0 ? P : B, w: 2.6, p: 1.15, hand: 0 })
    p(k, mx([[9, 62], [25, 69], [9, 70]], s), s < 0 ? B : P, { ...W, w: 3 })
  }
  oval(k, 0, 24, 18, 13, U.white, N)
  for (const [x, y, c] of [[-9, 22, P], [2, 28, B], [9, 20, U.yellow], [-2, 18, U.cyan]]) spot(k, x, y, 2.8, c)
  p(k, [[-12, -18], [12, -18], [9, 14], [-9, 14]], U.white, N)
  line(k, [[-8, -12], [-27, -22], [-24, -40]], U.white, 6.5)
  line(k, [[8, -12], [25, -4], [18, 10]], U.white, 6.5)
  spot(k, -24, -42, 3.6, P)
  spot(k, 18, 11, 3.6, B)
  k.wax([[-17, -17], [-11, -24], [-5, -17], [1, -24], [7, -17], [13, -24], [17, -17]], { color: P, w: 3.4, p: 1.15, hand: 0.2 })
  k.wax([[-14, -14], [-8, -19], [-2, -14], [4, -19], [10, -14]], { color: U.yellow, w: 2.6, p: 1.15, hand: 0.2 })
  toss(() => {
    for (const s of [-1, 1]) p(k, mx([[5, -64], [12, -76], [15, -60]], s), s < 0 ? U.yellow : P, { ...N, w: 3 })
    oval(k, 0, -50, 18, 18, U.white, N)
    for (const [x, y, c] of [[-9, -56, P], [7, -58, B], [10, -46, U.yellow], [-10, -44, U.cyan], [0, -50, B], [-1, -38, P], [1, -62, U.yellow]]) spot(k, x, y, 3.2, c)
  })
}

export function poipole(k) {
  line(k, [[6, 22], [22, 27], [29, 13], [20, 6]], U.purple, 5)
  oval(k, 0, 18, 11, 13, U.purple, { ...W, tint: U.lilac, tp: 0.6, cover: 0.5 })
  line(k, [[-9, 12], [-18, 18]], U.purple, 4)
  line(k, [[9, 12], [17, 20]], U.purple, 4)
  for (const s of [-1, 1]) p(k, mx([[16, -16], [23, -31], [9, -21]], s), U.purple, { ...W, w: 3.4 })
  p(k, [[-7, -20], [0, -42], [7, -20]], U.magenta, { ...W, w: 4 })
  oval(k, 0, -6, 21, 17, U.purple, W)
  for (const s of [-1, 1]) {
    spot(k, s * 9, -7, 5.4, U.white)
    spot(k, s * 9, -6, 3, U.cyan)
    k.dot(s * 9, -6, 1.6, { ink: 'night' })
  }
  k.pen([[-5, 3], [0, 6], [5, 3]], { ink: 'white', w: 2, p: 0.9 })
}

export function naganadel(k) {
  const D = U.dpurple
  const M = U.magenta
  p(k, [[10, -18], [40, -52], [64, -44], [30, -12]], M, { ...W, w: 6 })
  p(k, [[4, -18], [-8, -52], [20, -46], [16, -14]], M, { ...W, w: 6 })
  k.wax([[16, -22], [46, -44]], { color: U.lilac, w: 2.6, p: 0.9, hand: 0.3 })
  k.wax([[8, -24], [6, -44]], { color: U.lilac, w: 2.6, p: 0.9, hand: 0.3 })
  p(k, [[20, -14], [48, -12], [62, 12], [54, 38], [34, 50], [38, 28], [26, 8]], D, { ...W, raw: false, w: 8 })
  for (const [a, b] of [[[44, -8], [34, 8]], [[56, 6], [42, 20]], [[58, 26], [42, 36]]]) k.wax([a, b], { color: M, w: 4, p: 1.15, hand: 0.2 })
  p(k, [[33, 42], [24, 58], [43, 49]], U.yellow, { ...W, w: 3.4 })
  p(k, [[48, 36], [52, 52], [57, 34]], M, { line: false, w: 3 })
  line(k, [[6, -10], [-20, -32], [-42, -30]], D, 12)
  k.pen([[4, -20], [-20, -40], [-42, -37]], { ink: 'white', w: 2, p: 0.55 })
  oval(k, 10, -8, 20, 14, D, { ...W, w: 7 })
  k.wax([[0, -6], [20, -6]], { color: M, w: 3.4, p: 1.1, hand: 0.2 })
  line(k, [[0, 0], [-12, 12], [-8, 20]], D, 4.5)
  line(k, [[12, 4], [8, 18], [14, 24]], D, 4.5)
  p(k, [[-42, -38], [-28, -54], [-34, -34]], M, { ...W, w: 3 })
  p(k, [[-38, -38], [-60, -38], [-72, -26], [-58, -16], [-40, -20]], D, { ...W, w: 6 })
  spot(k, -57, -29, 3.4, U.yellow)
  k.dot(-58, -29, 1.5, { ink: 'night' })
}
