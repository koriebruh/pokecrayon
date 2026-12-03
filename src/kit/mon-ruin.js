import { C } from './palette.js'
import { ellipse, scale } from '../engine/geom.js'
import { part, M } from './mon.js'

export const U = {
  purple: '#8E5CC8',
  yellow: '#F0C030',
  green: '#5FB04A',
  blue: '#4A8CE6',
  mulch: '#56602E',
  olive: '#7C8A3C',
  wood: '#D9B078',
  snow: '#F7F4EC',
  ice: '#BFE3F0',
  blade: '#9AA8B8',
  hide: '#4E3E3C',
  shag: '#33282C',
  bronze: '#C0963C',
  patina: '#5FA08A',
  flame: '#EC5A28',
  bead: '#3F86E0'
}

const N = { ink: 'night', lp: 0.75 }
const W = { ink: 'white', lp: 0.6 }
const still = (name, fn) => fn()

export function box(pts, step = 10) {
  const out = []
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length]
    const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / step))
    for (let j = 0; j < n; j++) out.push([a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n])
  })
  return out
}
const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.6), p: 1.15, register: 0 })

function leaf(k, x, y, a, l, color) {
  const c = Math.cos(a)
  const s = Math.sin(a)
  const P = (u, v) => [x + c * u * l - s * v * l, y + s * u * l + c * v * l]
  part(k, [P(-1, 0), P(-0.2, -0.42), P(1, 0), P(-0.2, 0.42)], color, { raw: true, w: 4, ink: 'night', lp: 0.5, lw: 2 })
  k.pen([P(-0.9, 0), P(0.9, 0)], { ink: 'night', w: 1.8, p: 0.5 })
}

export function woChien(k, b = still) {
  const leaves = [C.umber, C.clay, '#A8842E', C.moss, C.bark]
  part(k, [[-92, 0], [-98, -22], [-70, -44], [-10, -50], [44, -40], [74, -18], [90, 0]], U.mulch, { ...W, w: 11 })
  for (let i = 0; i < 5; i++) {
    const x = -66 + i * 23
    const t = (i - 2) * 0.09
    const top = [x + t * 70, -118 + Math.abs(i - 2) * 7]
    const pts = [[x - 9, -44], [top[0] - 9, top[1]], [top[0] + 9, top[1] - 2], [x + 9, -44]]
    part(k, box(pts, 8), U.wood, { raw: true, w: 6, tint: C.umber, tp: 0.35, cover: 0.5, ...N })
    for (const u of [0.3, 0.52, 0.74]) k.pen([[x - 4 + t * 70 * u, -44 + (top[1] + 44) * u], [x + 4 + t * 70 * u, -44 + (top[1] + 44) * u - 1]], { ink: 'sepia', w: 2.2, p: 0.7 })
  }
  k.wax([[-78, -62], [-20, -70], [36, -60]], { color: C.scarlet, w: 4.5, p: 1.15, hand: 0.5 })
  k.wax([[-74, -92], [-20, -102], [32, -90]], { color: C.scarlet, w: 3.5, p: 1.15, hand: 0.5 })
  ;[[-78, -20, 0.3, 0], [-52, -30, -0.4, 1], [-58, -8, 0.1, 2], [-26, -34, 0.5, 3], [-30, -12, -0.2, 0], [0, -32, -0.5, 1], [2, -10, 0.3, 4], [28, -26, 0.2, 2], [36, -8, -0.3, 1], [-88, -6, 0.9, 3]].forEach(([x, y, a, c]) => leaf(k, x, y, a, 13, leaves[c]))
  k.wax([[-84, -4], [-40, -20], [-6, -4], [30, -18], [70, -4]], { color: C.leaf, w: 3, p: 1, hand: 0.9 })
  b('head', () => {
    part(k, [[38, -24], [44, -70], [52, -104], [78, -112], [96, -92], [92, -62], [84, -18]], U.olive, { ...W, w: 9 })
    for (const [x0, x1, y1, c] of [[60, 50, -150, C.clay], [80, 98, -146, '#A8842E']]) {
      k.wax([[x0, -108], [(x0 + x1) / 2, -128], [x1, y1 + 8]], { color: U.mulch, w: 4.5, p: 1.15 })
      leaf(k, x1, y1, -1.4 + (x1 - 70) * 0.012, 15, c)
    }
    leaf(k, 58, -52, 1.2, 14, C.umber)
    leaf(k, 74, -36, 1.5, 13, C.clay)
    spot(k, 78, -90, 10, 10, C.black)
    spot(k, 78, -90, 6.5, 6.5, U.yellow)
    k.dot(79, -90, 2.6, { ink: 'red', p: 0.9 })
    k.pen([[88, -72], [78, -68], [70, -72]], { ink: 'white', w: 2.2, p: 0.7 })
  })
}

export function chienPao(k, b = still) {
  const leg = (pts, c) => {
    k.wax(pts, { color: c, w: 12, p: 1.15, hand: 0.4 })
    k.wax(pts, { color: c, w: 8, p: 1.15, hand: 0.4 })
  }
  b('tail', () => {
    const t = [[-58, -52], [-74, -62], [-78, -88], [-70, -114], [-54, -128]]
    k.wax(t, { color: U.snow, w: 15, p: 1.15, hand: 0.5 })
    k.wax(t, { color: U.snow, w: 11, p: 1.15, hand: 0.5 })
    k.wax(t.slice(2), { color: U.ice, w: 6, p: 1, hand: 0.5 })
    part(k, [[-64, -124], [-46, -146], [-44, -120]], U.ice, { raw: true, w: 4, ...N })
  })
  leg([[-44, -44], [-62, -22], [-70, -2]], '#CFD6DE')
  leg([[38, -44], [46, -24], [50, -4]], '#CFD6DE')
  leg([[-52, -44], [-48, -20], [-40, 0]], U.snow)
  leg([[30, -44], [30, -20], [36, 0]], U.snow)
  for (const [x, y] of [[-70, -1], [52, -3], [-38, 1], [39, 1]]) k.wax([[x - 6, y], [x + 8, y]], { color: U.ice, w: 7, p: 1.15, hand: 0.2 })
  part(k, [[-66, -62], [-24, -78], [34, -78], [64, -66], [46, -38], [-18, -32], [-64, -40]], U.snow, { ...N, w: 11 })
  for (const [x, h] of [[-44, 24], [-22, 30], [2, 30], [26, 22]]) part(k, [[x - 10, -74], [x - 4, -74 - h], [x + 10, -76]], U.ice, { raw: true, w: 5, ...N })
  for (const [x, y, r] of [[-40, -54, 5], [-14, -60, 6], [12, -52, 5], [-26, -42, 4], [32, -58, 4]]) spot(k, x, y, r, r * 0.8, C.slate)
  b('head', () => k.at({ x: -6 }, () => {
    // sabre fangs: straight steel blades from the upper jaw, tips snapped off
    for (const [x, g] of [[96, 2], [72, 0]]) {
      const bl = box([[x - 11, -68], [x + 11, -68], [x + 13 + g, -18], [x + 8 + g, -4], [x + 3 + g, -16], [x - 2 + g, 0], [x - 8 + g, -14]], 7)
      part(k, bl, U.blade, { raw: true, w: 6, ink: 'night', lp: 0.9, lw: 2.4 })
      k.wax([[x - 5, -60], [x - 3 + g, -20]], { color: C.ivory, w: 4, p: 1.1, hand: 0.1 })
      k.pen([[x + 3, -62], [x + 5 + g, -16]], { ink: 'night', w: 1.8, p: 0.6, hand: 0.1 })
    }
    part(k, [[54, -104], [60, -130], [76, -110]], U.snow, { raw: true, w: 5, ...N })
    part(k, [[82, -110], [98, -132], [104, -104]], U.snow, { raw: true, w: 5, ...N })
    part(k, ellipse(80, -86, 30, 24, 18), U.snow, { raw: true, w: 9, ...N })
    part(k, [[56, -74], [40, -62], [58, -62]], U.ice, { raw: true, w: 4, ...N })
    for (const x of [72, 96]) k.wax([[x - 13, -67], [x + 13, -67]], { color: M.gold, w: 7, p: 1.15, hand: 0.2 })
    k.wax([[74, -96], [88, -92]], { color: U.yellow, w: 6, p: 1.15, hand: 0.2 })
    k.dot(83, -93, 2.4, { ink: 'night' })
    k.pen([[68, -103], [90, -97]], { ink: 'night', w: 2.6, p: 0.85 })
    k.dot(107, -84, 2.6, { ink: 'night' })
    k.pen([[107, -82], [102, -76], [94, -76]], { ink: 'night', w: 2.2, p: 0.7 })
  }))
}

export function tingLu(k, b = still) {
  // a moose: long legs, shaggy shoulder hump, neck and long head hanging forward; the cauldron is its crown
  const leg = (x, c) => part(k, [[x - 14, -116], [x + 14, -116], [x + 8, -62], [x + 7, -10], [x + 13, 0], [x - 11, 0], [x - 7, -10], [x - 8, -62]], c, { raw: true, w: 7, ...W })
  const shag = (pts, w = 7) => k.wax(pts, { color: U.shag, w, p: 1.15, hand: 0.6 })
  leg(-46, U.shag)
  leg(52, U.shag)
  part(k, [[-102, -150], [-62, -170], [-14, -178], [26, -206], [62, -192], [82, -152], [66, -112], [8, -100], [-60, -102], [-106, -120]], U.hide, { ...W, w: 13, tint: C.bark, tp: 0.5 })
  for (let i = 0; i < 10; i++) shag([[-90 + i * 16, -108], [-95 + i * 16, -84 - (i % 3) * 5]], 8)
  for (const [x, y] of [[-70, -146], [-38, -152], [-54, -126], [-12, -134]]) k.wax([[x - 10, y + 3], [x, y - 3], [x + 10, y + 2]], { color: '#7A6258', w: 5, p: 0.9 })
  part(k, [[-18, -176], [26, -212], [66, -194], [78, -158], [46, -146], [4, -152]], U.shag, { w: 9, ...W })
  for (let i = 0; i < 6; i++) shag([[-8 + i * 15, -156 + (i % 2) * 4], [-14 + i * 15, -132 + (i % 3) * 4]], 7)
  for (let i = 0; i < 4; i++) k.pen([[6 + i * 16, -196 + Math.abs(i - 1) * 5], [0 + i * 16, -176 + Math.abs(i - 1) * 5]], { ink: 'white', w: 2, p: 0.45 })
  leg(-76, U.hide)
  leg(28, U.hide)
  for (const x of [-76, 28, -46, 52]) k.wax([[x - 11, -3], [x + 12, -3]], { color: C.stone, w: 6, p: 1.15, hand: 0.2 })
  shag([[-102, -146], [-114, -124], [-110, -102]])
  b('head', () => {
    part(k, [[56, -184], [92, -172], [116, -150], [112, -112], [86, -102], [62, -124]], U.hide, { ...W, w: 10 })
    for (let i = 0; i < 4; i++) shag([[70 + i * 10, -112 + i * 2], [66 + i * 10, -82 + i * 5]], 7)
    part(k, [[92, -156], [106, -170], [100, -146]], U.shag, { raw: true, w: 5, ...W })
    part(k, [[96, -156], [124, -152], [142, -124], [152, -84], [148, -58], [126, -52], [112, -70], [106, -100], [94, -124]], '#6A544C', { ...W, w: 9 })
    k.wax([[132, -60], [146, -66]], { color: '#A89080', w: 9, p: 1.1 })
    for (let i = 0; i < 3; i++) shag([[112 + i * 8, -62], [109 + i * 8, -40 + i * 3]], 6)
    spot(k, 122, -122, 7, 6, C.scarlet)
    k.dot(123, -123, 2.4, { ink: 'white' })
    k.pen([[108, -136], [134, -126]], { ink: 'white', w: 2.8, p: 0.9 })
    k.dot(146, -70, 2.6, { ink: 'night' })
    k.pen([[146, -56], [136, -52], [126, -56]], { ink: 'night', w: 2.2, p: 0.7 })
    // the ritual cauldron sits on the skull like a crown; its two handles stand up like antlers
    k.at({ x: 112, y: -150, s: 0.88, rot: 0.1 }, () => {
      for (const s of [-1, 1]) {
        const x = s * 50
        const h = [[x - s * 10, -50], [x + s * 14, -56], [x + s * 18, -84], [x - s * 6, -90]]
        for (const w of [10, 7]) k.wax(h, { color: U.bronze, w, p: 1.15, hand: 0.3 })
        k.pen([[x - s * 10, -56], [x + s * 20, -60], [x + s * 24, -90], [x - s * 8, -96]], { ink: 'white', w: 2, p: 0.5 })
      }
      part(k, box([[-52, -52], [52, -52], [40, 0], [-40, 0]], 8), U.bronze, { raw: true, w: 10, tint: C.butter, tp: 0.4, cover: 0.5, ink: 'white', lp: 0.7 })
      for (const w of [9, 6]) k.wax([[-62, -54], [62, -54]], { color: C.butter, w, p: 1.15, hand: 0.3 })
      k.pen([[-40, -34], [40, -34]], { ink: 'night', w: 2.4, p: 0.7, hand: 0.3 })
      for (const x of [-28, -10, 8, 26]) spot(k, x, -20, 4.5, 4.5, '#7A5A22')
      for (const x of [-34, 34]) k.wax([[x, -8], [x + 6, -3]], { color: U.patina, w: 6, p: 1.1 })
      k.pen([[18, -52], [12, -36], [20, -24], [14, -2]], { ink: 'night', w: 2.4, p: 0.85, hand: 0.2 })
    })
  })
}

export function chiYu(k, b = still) {
  const flame = (pts, ox, oy) => {
    part(k, pts, C.scarlet, { w: 9, step: 3, line: false })
    part(k, scale(pts, 0.72, 0.72, ox, oy), C.tangerine, { w: 7, step: 3, line: false })
    part(k, scale(pts, 0.42, 0.42, ox, oy), C.marigold, { w: 5, step: 3, line: false })
  }
  b('tail', () => {
    flame([[-26, -18], [-54, -40], [-58, -92], [-84, -48], [-130, -46], [-100, -6], [-134, 34], [-92, 26], [-80, 62], [-54, 30], [-26, 18]], -36, 0)
    k.wax([[-34, 0], [-60, 2], [-80, -4]], { color: C.butter, w: 5, p: 1.1 })
  })
  flame([[-22, -20], [-34, -52], [-12, -44], [0, -72], [12, -22]], -6, -22)
  flame([[-6, 22], [-16, 48], [4, 40], [18, 22]], 4, 22)
  part(k, [[50, 2], [34, -24], [-4, -32], [-38, -14], [-40, 12], [-6, 30], [32, 24]], U.flame, { w: 10, line: false })
  k.wax([[-24, 14], [4, 22], [30, 14]], { color: C.marigold, w: 7, p: 1.1 })
  k.pen([[48, 6], [32, 24], [-6, 30], [-38, 14]], { color: C.butter, body: 0.9, w: 2.4, p: 0.8 })
  k.pen([[48, -2], [34, -24], [-4, -32], [-36, -14]], { color: C.butter, body: 0.9, w: 2.4, p: 0.8 })
  k.pen([[48, 8], [40, 12], [34, 8]], { ink: 'night', w: 2.2, p: 0.8 })
  for (const [x, y, r] of [[42, -24, 10], [20, -8, 14]]) {
    k.wax([[x - r * 0.4, y + r * 0.6], [x - r * 1.1, y + r * 1.2], [x - r * 0.6, y + r * 1.9]], { color: U.bead, w: r * 0.8, p: 1.15, hand: 0.3 })
    spot(k, x, y, r, r, U.bead)
    k.ellipse(x, y, r, r, { ink: 'white', w: 2.2, p: 0.8, n: 14 })
    k.dot(x + 1, y, r * 0.3, { ink: 'night' })
    k.dot(x - r * 0.35, y - r * 0.4, r * 0.22, { ink: 'white' })
  }
}
