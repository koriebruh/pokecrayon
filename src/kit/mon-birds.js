import { C } from './palette.js'
import { ellipse, scale } from '../engine/geom.js'
import { part, M } from './mon.js'

export const B = {
  ice: '#6FB6EA',
  iced: '#3A78C4',
  frost: '#D3ECF7',
  zap: M.pika,
  zapd: '#E0A920',
  fire: '#F4A63A'
}

export const SHOULDER = [-8, -14]

const N = { ink: 'night', lp: 0.75 }
const still = (name, fn) => fn()
const spot = (k, x, y, r, color) => k.scribble(ellipse(x, y, r, r, 10), { color, w: Math.max(2.5, r * 0.7), p: 1.15, register: 0 })
const BODY = [[-50, 3], [-20, -24], [30, -23], [56, -6], [44, 21], [-2, 29], [-37, 21]]

function legs(k, color) {
  for (const x of [-4, 16]) {
    k.wax([[x, 22], [x + 6, 40]], { color, w: 5, p: 1.15, hand: 0.3 })
    k.wax([[x - 2, 40], [x + 16, 44]], { color, w: 4, p: 1.15, hand: 0.3 })
  }
}

function ribs(k, tips, ink = 'night') {
  for (const [x, y] of tips) k.pen([[8 + (x - 8) * 0.25, -14 + (y + 14) * 0.25], [8 + (x - 8) * 0.9, -14 + (y + 14) * 0.9]], { ink, w: 2.2, p: 0.5 })
}

export function articuno(k, wing = still) {
  wing('far', () => {
    part(k, [[-6, -10], [-44, -66], [-86, -122], [-60, -134], [-34, -112], [-20, -142], [4, -90], [22, -18]], B.iced, { ...N, w: 10 })
  })
  for (const pts of [[[-40, 2], [-98, -18], [-150, 4], [-204, -14]], [[-40, 10], [-98, 24], [-152, 14], [-200, 38]], [[-38, 16], [-82, 48], [-130, 52], [-168, 80]]]) {
    k.wax(pts, { color: B.iced, w: 16, p: 1.15, hand: 0.8 })
    k.wax(pts, { color: B.iced, w: 12, p: 1.15, hand: 0.8 })
    k.wax(pts, { color: B.frost, w: 4, p: 0.95, hand: 0.8 })
    k.pen(pts.map(([x, y]) => [x, y - 9]), { ink: 'night', w: 2.2, p: 0.55 })
  }
  legs(k, C.slate)
  part(k, BODY, B.ice, { ...N, w: 12 })
  k.wax([[4, 20], [36, 13], [52, -1]], { color: B.frost, w: 10, p: 1.05 })
  part(k, [[34, -18], [52, -48], [72, -62], [94, -52], [92, -32], [62, -2]], B.ice, { ...N, w: 9 })
  for (const f of [[[58, -54], [30, -80], [66, -46]], [[64, -60], [54, -106], [78, -62]], [[76, -60], [90, -100], [90, -54]]]) part(k, f, B.iced, { raw: true, w: 5, ...N })
  part(k, [[90, -50], [116, -40], [92, -34]], C.slate, { raw: true, w: 5, ...N })
  spot(k, 80, -46, 4.4, C.scarlet)
  k.dot(79, -48, 1.6, { ink: 'white' })
  wing('near', () => k.at({ x: -16 }, () => {
    const w = [[-22, -8], [-56, -64], [-66, -136], [-40, -178], [-12, -140], [14, -176], [36, -124], [42, -56], [30, -10]]
    part(k, w, B.ice, { ...N, w: 11 })
    part(k, scale(w, 0.7, 0.7, 6, -30), B.frost, { w: 8, line: false })
    ribs(k, [[-66, -136], [-40, -178], [14, -176], [36, -124]])
  }))
}

export function zapdos(k, wing = still) {
  const Y = B.zap
  wing('far', () => {
    part(k, [[0, -10], [-34, -58], [-90, -104], [-50, -100], [-64, -148], [-22, -112], [-8, -154], [14, -88], [24, -18]], C.black, { raw: true, w: 8, ...N })
  })
  part(k, [[-38, -4], [-108, -40], [-84, -10], [-126, 6], [-84, 16], [-104, 48], [-38, 20]], C.black, { raw: true, w: 7, ...N })
  part(k, [[-38, 0], [-84, -20], [-70, -4], [-98, 6], [-70, 12], [-80, 28], [-38, 16]], Y, { raw: true, w: 6, line: false })
  legs(k, C.tangerine)
  part(k, BODY, Y, { ...N, w: 12, tint: B.zapd, tp: 0.4, cover: 0.4 })
  part(k, [[32, -18], [48, -46], [68, -56], [86, -46], [82, -28], [58, -4]], Y, { ...N, w: 9 })
  for (const f of [[[44, -42], [22, -82], [58, -54]], [[54, -52], [50, -104], [70, -56]], [[66, -54], [88, -94], [80, -46]]]) part(k, f, Y, { raw: true, w: 5, ...N })
  part(k, [[82, -47], [142, -32], [82, -29]], C.tangerine, { raw: true, w: 5, ...N })
  k.wax([[62, -48], [78, -44]], { color: C.black, w: 5, p: 1.15, hand: 0.3 })
  spot(k, 72, -41, 4.6, C.black)
  k.dot(71, -43, 1.6, { ink: 'white' })
  wing('near', () => k.at({ x: -18 }, () => {
    const w = [[-18, -8], [-44, -68], [-98, -116], [-52, -114], [-64, -172], [-20, -130], [-4, -190], [20, -130], [56, -162], [46, -88], [36, -12]]
    part(k, scale(w, 1.13, 1.1, 8, -30), C.black, { raw: true, w: 9, line: false })
    part(k, w, Y, { raw: true, w: 10, ...N })
    ribs(k, [[-98, -116], [-64, -172], [-4, -190], [56, -162]])
  }))
}

function flame(k, pts, [cx, cy], w = 9) {
  part(k, pts, C.scarlet, { w, ink: 'red', lp: 0.6 })
  part(k, scale(pts, 0.76, 0.76, cx, cy), C.tangerine, { w: w * 0.9, line: false })
  part(k, scale(pts, 0.52, 0.52, cx, cy), C.marigold, { w: w * 0.8, line: false })
  part(k, scale(pts, 0.28, 0.28, cx, cy), C.butter, { w: w * 0.6, line: false })
}

export function moltres(k, wing = still) {
  const O = B.fire
  wing('far', () => {
    flame(k, [[0, -10], [-34, -60], [-86, -112], [-50, -104], [-60, -152], [-22, -116], [-6, -158], [14, -88], [24, -18]], [8, -24])
  })
  flame(k, [[-34, -6], [-92, -44], [-82, -16], [-146, -24], [-106, 6], [-154, 32], [-94, 26], [-104, 56], [-38, 20]], [-42, 6])
  legs(k, C.umber)
  part(k, BODY, O, { ...N, w: 12, tint: C.marigold, tp: 0.45, cover: 0.4 })
  part(k, [[32, -16], [54, -52], [74, -68], [92, -58], [88, -38], [60, -2]], O, { ...N, w: 9 })
  flame(k, [[58, -60], [32, -100], [56, -90], [48, -130], [74, -98], [94, -120], [88, -64]], [74, -66], 6)
  part(k, [[88, -57], [142, -42], [88, -40]], C.umber, { raw: true, w: 5, ...N })
  spot(k, 78, -53, 3.8, C.black)
  k.dot(77, -55, 1.5, { ink: 'white' })
  wing('near', () => k.at({ x: -18 }, () => {
    flame(k, [[-18, -8], [-46, -70], [-92, -130], [-50, -120], [-50, -182], [-14, -138], [2, -198], [24, -136], [60, -168], [46, -90], [36, -12]], [8, -26], 10)
  }))
}
