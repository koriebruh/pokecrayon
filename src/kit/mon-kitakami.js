import { C } from './palette.js'
import { ellipse, arc } from '../engine/geom.js'
import { part, M } from './mon.js'

export const K = {
  teal: '#2E9C8E',
  cape: '#2F6B3C',
  dog: '#4A4854',
  fur: '#8E8C98',
  chain: '#D060D0',
  chainD: '#7A3A9A',
  monk: '#7460A8',
  monkD: '#4E4070',
  face: '#DCCBE6',
  pink: '#EC6AA8',
  peach: '#F4A98A',
  shell: '#C2508C',
  plum: '#6A3F8A'
}

const N = { ink: 'night', lp: 0.75 }
const W = { ink: 'white', lp: 0.6 }
const still = (name, fn) => fn()
const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.6), p: 1.15, register: 0 })
const fat = (k, pts, color, w) => {
  k.wax(pts, { color, w, p: 1.15, hand: 0.4 })
  k.wax(pts, { color, w: w * 0.7, p: 1.15, hand: 0.4 })
}

function links(k, pts, r = 4.5) {
  pts.forEach(([x, y], i) => {
    spot(k, x, y, r, r, i % 2 ? K.chainD : K.chain)
    if (i % 2 === 0) k.dot(x - 1, y - 1, 1.4, { ink: 'white' })
  })
}

export function ogerpon(k, b = still) {
  fat(k, [[-12, -24], [-14, -2]], C.black, 9)
  fat(k, [[12, -24], [14, -2]], C.black, 9)
  for (const x of [-16, 16]) k.wax([[x - 7, 0], [x + 7, 0]], { color: C.tangerine, w: 6, p: 1.15, hand: 0.2 })
  fat(k, [[-28, -58], [-46, -44], [-50, -30]], C.black, 8)
  spot(k, -50, -28, 6, 6, C.tangerine)
  b('club', () => {
    fat(k, [[26, -58], [46, -70]], C.black, 8)
    fat(k, [[42, -56], [54, -90], [66, -128]], C.bark, 15)
    fat(k, [[60, -112], [68, -134]], C.bark, 19)
    for (const [x, y] of [[46, -70], [52, -88], [58, -106], [64, -124]]) k.wax([[x - 9, y + 4], [x + 9, y - 4]], { color: C.leaf, w: 4, p: 1.15, hand: 0.2 })
    for (const [x, y, dx] of [[72, -120, 9], [56, -122, -9], [66, -100, 9]]) k.wax([[x, y], [x + dx, y - 4]], { color: C.ivory, w: 3.5, p: 1.15, hand: 0 })
    k.pen([[34, -58], [48, -92], [58, -134], [76, -136], [72, -100], [52, -54]], { ink: 'white', w: 2, p: 0.5 })
    spot(k, 46, -68, 6.5, 6.5, C.tangerine)
  })
  part(k, [[-42, -18], [-36, -62], [0, -78], [36, -62], [42, -18], [28, -8], [14, -24], [0, -6], [-14, -24], [-28, -8]], K.cape, { ...W, w: 9, step: 3 })
  for (const [x, y] of [[-28, -12], [0, -10], [28, -12], [-14, -28], [14, -28]]) k.wax([[x, y - 16], [x, y]], { color: C.leaf, w: 5, p: 1.1, hand: 0.3 })
  k.wax([[-24, -56], [0, -64], [24, -56]], { color: C.leaf, w: 5, p: 1 })
  b('head', () => {
    part(k, ellipse(0, -98, 38, 30, 18), C.black, { raw: true, w: 9, ...W })
    part(k, [[-38, -100], [-44, -132], [-22, -120], [0, -134], [22, -120], [44, -132], [38, -100], [28, -74], [0, -64], [-28, -74]], K.teal, { ...N, w: 9, step: 3 })
    k.wax([[-30, -116], [0, -124], [30, -116]], { color: C.lagoon, w: 6, p: 1 })
    k.wax([[-8, -124], [0, -112], [8, -124]], { color: C.marigold, w: 4.5, p: 1.15, hand: 0.2 })
    for (const s of [-1, 1]) {
      spot(k, s * 17, -96, 10, 12, C.black)
      spot(k, s * 17, -96, 5, 6, C.marigold)
      k.dot(s * 17 - 2, -99, 1.8, { ink: 'white' })
      spot(k, s * 30, -82, 4, 3, C.rose)
    }
    k.wax([[-12, -78], [0, -73], [12, -78]], { color: C.ivory, w: 5, p: 1.15, hand: 0.2 })
    k.pen([[-14, -80], [0, -74], [14, -80]], { ink: 'night', w: 2, p: 0.7 })
    for (const x of [-6, 0, 6]) k.pen([[x, -79], [x, -73]], { ink: 'night', w: 1.6, p: 0.6, hand: 0 })
  })
}

export function okidogi(k, b = still) {
  for (const x of [-22, 22]) {
    part(k, [[x - 15, -46], [x + 15, -46], [x + 13, -4], [x + 18, 0], [x - 18, 0], [x - 13, -4]], K.dog, { raw: true, w: 8, ...W })
    k.wax([[x - 14, -2], [x + 14, -2]], { color: K.fur, w: 5, p: 1.15, hand: 0.2 })
  }
  k.wax([[-30, -50], [-52, -40], [-58, -20]], { color: K.dog, w: 8, p: 1.15 })
  b('arms', () => {
    for (const s of [-1, 1]) {
      part(k, [[s * 44, -112], [s * 78, -100], [s * 76, -128], [s * 72, -146], [s * 98, -148], [s * 104, -120], [s * 100, -84], [s * 74, -70], [s * 46, -84]], K.dog, { ...W, w: 10, step: 3 })
      k.wax([[s * 70, -90], [s * 86, -84], [s * 92, -98]], { color: K.fur, w: 5, p: 0.9 })
      k.pen([[s * 78, -136], [s * 96, -136]], { ink: 'white', w: 2, p: 0.5 })
    }
  })
  part(k, [[-60, -106], [0, -120], [60, -106], [38, -42], [-38, -42]], K.dog, { ...W, w: 12 })
  part(k, [[-28, -100], [0, -108], [28, -100], [16, -56], [0, -48], [-16, -56]], K.fur, { w: 8, line: false })
  for (const y of [-78, -64]) k.pen([[-12, y], [0, y + 4], [12, y]], { ink: 'night', w: 2, p: 0.6 })
  b('head', () => {
    for (const s of [-1, 1]) part(k, [[s * 12, -146], [s * 26, -172], [s * 30, -140]], K.dog, { raw: true, w: 5, ...W })
    part(k, [[-26, -118], [-30, -142], [-14, -154], [14, -154], [30, -142], [26, -118], [0, -106]], K.dog, { ...W, w: 9 })
    part(k, [[-13, -128], [13, -128], [10, -112], [0, -108], [-10, -112]], K.fur, { w: 5, line: false })
    spot(k, 0, -126, 4.5, 3.5, C.black)
    for (const s of [-1, 1]) {
      k.wax([[s * 22, -146], [s * 8, -139]], { color: K.pink, w: 4.5, p: 1.15, hand: 0.2 })
      k.wax([[s * 20, -137], [s * 10, -134]], { color: C.butter, w: 4, p: 1.15, hand: 0.2 })
      k.dot(s * 14, -135, 1.6, { ink: 'night' })
    }
    k.pen([[-8, -116], [0, -113], [8, -116]], { ink: 'night', w: 2, p: 0.7 })
  })
  links(k, arc(0, -110, 44, 0.15, Math.PI - 0.15, 11, 20), 5.5)
  links(k, [[-20, -86], [-24, -74], [-22, -62]], 5)
}

export function munkidori(k, b = still) {
  b('tail', () => {
    const t = [[-22, -8], [-52, -6], [-70, -30], [-62, -58], [-44, -54]]
    fat(k, t, K.monk, 8)
    k.pen(t.map(([x, y]) => [x - 3, y - 5]), { ink: 'white', w: 1.8, p: 0.45 })
  })
  part(k, [[-28, 0], [-32, -40], [-16, -64], [16, -64], [32, -40], [28, 0]], K.monk, { ...W, w: 10 })
  part(k, ellipse(0, -30, 16, 22, 14), K.face, { raw: true, w: 7, line: false })
  for (const s of [-1, 1]) {
    fat(k, [[s * 20, -8], [s * 36, -4]], K.monkD, 10)
    spot(k, s * 38, -3, 8, 5, K.face)
    fat(k, [[s * 24, -54], [s * 46, -70], [s * 50, -96]], K.monk, 9)
    spot(k, s * 50, -102, 7, 7, K.face)
    k.pen([[s * 44, -106], [s * 46, -114]], { ink: 'white', w: 1.8, p: 0.6 })
    k.pen([[s * 54, -106], [s * 58, -113]], { ink: 'white', w: 1.8, p: 0.6 })
  }
  b('head', () => {
    for (const s of [-1, 1]) {
      spot(k, s * 28, -84, 9, 9, K.monkD)
      spot(k, s * 28, -84, 4.5, 4.5, K.face)
    }
    part(k, ellipse(0, -84, 27, 23, 18), K.monkD, { raw: true, w: 9, ...W })
    part(k, [[-12, -112], [-2, -122], [4, -110], [12, -120], [14, -104]], K.monkD, { raw: true, w: 4, ...W })
    part(k, [[-18, -86], [-9, -94], [0, -88], [9, -94], [18, -86], [12, -70], [0, -66], [-12, -70]], K.face, { w: 6, line: false, step: 3 })
    for (const s of [-1, 1]) {
      spot(k, s * 9, -84, 4.5, 4, C.marigold)
      k.dot(s * 9, -84, 1.8, { ink: 'night' })
    }
    k.pen([[-5, -74], [0, -72], [5, -74]], { ink: 'night', w: 2, p: 0.7 })
    links(k, arc(0, -92, 27, Math.PI + 0.25, 2 * Math.PI - 0.25, 8, 14), 4.5)
    links(k, [[28, -98], [34, -90], [36, -80]], 4)
  })
}

export function fezandipiti(k, b = still) {
  b('tail', () => {
    for (const [pts, c] of [[[[-30, -50], [-70, -78], [-110, -120], [-118, -160]], K.pink], [[[-30, -46], [-80, -58], [-124, -84], [-146, -122]], K.shell], [[[-30, -42], [-76, -38], [-120, -48], [-152, -76]], K.pink]]) {
      fat(k, pts, c, 11)
      k.wax(pts.slice(2), { color: C.black, w: 5, p: 1.1, hand: 0.4 })
      spot(k, pts[3][0], pts[3][1], 8, 8, C.black)
      spot(k, pts[3][0], pts[3][1], 4, 4, K.chain)
      k.pen(pts.map(([x, y]) => [x + 2, y - 7]), { ink: 'white', w: 1.8, p: 0.45 })
    }
  })
  for (const x of [-4, 14]) {
    k.wax([[x, -26], [x + 2, -2]], { color: M.gold, w: 4.5, p: 1.15, hand: 0.2 })
    k.wax([[x - 6, 0], [x + 10, 0]], { color: M.gold, w: 4, p: 1.15, hand: 0.2 })
  }
  part(k, [[-38, -46], [-12, -76], [26, -72], [42, -50], [22, -26], [-20, -24]], '#2A2630', { ...W, w: 11 })
  part(k, [[16, -70], [42, -52], [28, -30], [8, -44]], K.pink, { w: 7, line: false })
  for (const [a, c] of [[[[-28, -50], [-6, -40], [14, -44]], K.pink], [[[-24, -60], [-2, -52], [12, -56]], K.shell]]) k.wax(a, { color: c, w: 5, p: 1.1 })
  b('head', () => {
    fat(k, [[28, -66], [38, -92], [42, -108]], '#2A2630', 13)
    for (const [pts, c] of [[[[38, -122], [18, -140], [-8, -138]], K.pink], [[[40, -120], [26, -150], [6, -160]], K.shell]]) fat(k, pts, c, 7)
    spot(k, 44, -112, 15, 14, '#2A2630')
    k.ellipse(44, -112, 15, 14, { ink: 'white', w: 2, p: 0.55, n: 14 })
    part(k, [[56, -118], [76, -110], [56, -104]], M.gold, { raw: true, w: 4, ...N })
    spot(k, 48, -114, 5, 5, C.ivory)
    k.dot(49, -114, 2.2, { ink: 'night' })
    k.wax([[38, -104], [48, -100]], { color: K.pink, w: 4, p: 1.15 })
    links(k, [[26, -86], [34, -80], [42, -80], [50, -86]], 4.5)
  })
}

export function pecharunt(k) {
  for (const s of [-1, 1]) part(k, [[0, -60], [s * 10, -78], [s * 26, -72], [s * 12, -60]], K.plum, { raw: true, w: 4, ...W })
  part(k, [[0, -64], [24, -58], [38, -34], [30, -10], [0, 0], [-30, -10], [-38, -34], [-24, -58]], K.shell, { ...W, w: 10 })
  k.scribble(ellipse(0, -14, 30, 14, 14), { color: K.plum, w: 7, p: 0.9, register: 0.2 })
  k.wax([[-26, -44], [-18, -54], [-8, -58]], { color: K.peach, w: 5, p: 1 })
  spot(k, 0, -32, 15, 17, '#241A30')
  for (const s of [-1, 1]) {
    spot(k, s * 6, -35, 3.6, 4.2, C.marigold)
    k.dot(s * 6, -35, 1.4, { ink: 'night' })
  }
  k.pen([[-5, -24], [0, -21], [5, -24]], { ink: 'white', w: 1.8, p: 0.8 })
  links(k, [[-34, -22], [-42, -14], [-44, -4], [34, -22], [42, -14], [44, -4]], 4)
}
