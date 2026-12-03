import { C } from './palette.js'
import { ellipse } from '../engine/geom.js'
import { part } from './mon.js'

export const U = {
  cream: '#F8E6B4',
  orange: '#F08A2A',
  blue: '#3E7FD0',
  hair: '#7ED08C',
  ink: '#2A2630',
  pale: '#F4F1E4',
  purple: '#7B4FA0',
  lilac: '#B79AD6',
  plum: '#4A2E6A'
}

const N = { ink: 'night', lp: 0.75 }
const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.6), p: 1.15, register: 0 })
const mx = (pts) => pts.map(([x, y]) => [-x, y])

export function victini(k) {
  const tail = [[-8, -22], [-40, -44], [-34, -12]]
  part(k, tail, U.cream, { raw: true, w: 5, ...N })
  part(k, mx(tail), U.cream, { raw: true, w: 5, ...N })
  spot(k, -13, -3, 13, 6, U.orange)
  spot(k, 13, -3, 13, 6, U.orange)
  k.ellipse(-13, -3, 13, 6, { ink: 'night', w: 2, p: 0.6 })
  k.ellipse(13, -3, 13, 6, { ink: 'night', w: 2, p: 0.6 })
  part(k, ellipse(0, -24, 19, 21, 14), U.cream, { raw: true, w: 8, ...N })
  for (const pts of [[[-14, -34], [-30, -24], [-36, -14]], [[14, -36], [30, -50], [38, -62]]]) {
    k.wax(pts, { color: U.cream, w: 9, p: 1.15, hand: 0.4 })
    k.wax(pts, { color: U.cream, w: 6, p: 1.15, hand: 0.4 })
    spot(k, pts[2][0], pts[2][1], 6, 6, U.orange)
  }
  const ear = [[-26, -70], [-64, -128], [-56, -158], [-30, -150], [-4, -84]]
  part(k, ear, U.orange, { ...N, w: 9 })
  part(k, mx(ear), U.orange, { ...N, w: 9 })
  part(k, ellipse(0, -66, 34, 28, 18), U.cream, { raw: true, w: 11, ...N })
  part(k, [[-28, -84], [0, -66], [28, -84], [12, -92], [0, -80], [-12, -92]], U.orange, { raw: true, w: 5, line: false })
  for (const x of [-14, 14]) {
    spot(k, x, -62, 8, 10, U.blue)
    k.dot(x, -62, 3, { ink: 'night' })
    k.dot(x - 2, -66, 2, { ink: 'white' })
  }
  k.pen([[-7, -48], [0, -44], [7, -48]], { ink: 'night', w: 2.4, p: 0.85 })
}

export function meloetta(k) {
  for (let i = 0; i < 4; i++) {
    const pts = []
    for (let j = 0; j <= 8; j++) {
      const u = j / 8
      pts.push([8 + u * 86, -130 - u * 30 + i * 9 * (1 + 0.8 * u) + Math.sin(u * 7 + i * 0.3) * 8])
    }
    k.wax(pts, { color: U.hair, w: 9, p: 1.15, hand: 0.5 })
    k.wax(pts, { color: U.hair, w: 5, p: 1.15, hand: 0.5 })
    k.pen(pts.map(([x, y]) => [x, y - 4]), { ink: 'night', w: 1.8, p: 0.45 })
    const d = pts[3 + i]
    spot(k, d[0], d[1], 5, 4.4, C.teal)
  }
  for (const [a, b] of [[[-7, -42], [-10, -8]], [[7, -42], [12, -8]]]) {
    k.wax([a, b], { color: U.ink, w: 6.5, p: 1.15, hand: 0.2 })
    spot(k, b[0] + 2, b[1] + 5, 8, 5, U.pale)
    k.ellipse(b[0] + 2, b[1] + 5, 8, 5, { ink: 'night', w: 2, p: 0.6 })
  }
  part(k, [[-9, -94], [9, -94], [17, -66], [36, -40], [0, -32], [-36, -40], [-17, -66]], U.ink, { raw: true, w: 7, ink: 'white', lp: 0.5 })
  k.wax([[-31, -42], [0, -35], [31, -42]], { color: U.pale, w: 5, p: 1.15, hand: 0.4 })
  for (const pts of [[[-9, -84], [-28, -74], [-34, -56]], [[9, -86], [-12, -98], [-38, -112]]]) {
    k.wax(pts, { color: U.ink, w: 6.5, p: 1.15, hand: 0.3 })
    spot(k, pts[2][0], pts[2][1], 6, 5, U.pale)
  }
  part(k, ellipse(0, -114, 25, 23, 16), U.pale, { raw: true, w: 8, ...N })
  part(k, [[-25, -120], [-14, -138], [10, -142], [28, -124], [22, -106], [12, -124], [-8, -126]], U.hair, { raw: true, w: 6, ...N })
  spot(k, -4, -132, 4, 4, C.teal)
  for (const x of [-12, 4]) {
    spot(k, x, -110, 5, 6.5, C.teal)
    k.dot(x, -110, 2, { ink: 'night' })
  }
  k.scribble(ellipse(-6, -98, 3.4, 3.4, 8), { color: U.ink, w: 2.5, p: 1.15, register: 0 })
}

export function genesect(k) {
  const P = U.purple
  const o = { ...N, raw: true }
  for (const pts of [[[-6, 4], [-4, 34], [12, 50]], [[-22, 4], [-34, 32], [-22, 50]]]) {
    k.wax(pts, { color: U.plum, w: 7, p: 1.15, hand: 0.2 })
    k.wax(pts, { color: P, w: 4, p: 1.15, hand: 0.2 })
    part(k, [[pts[2][0] - 4, pts[2][1] - 4], [pts[2][0] + 16, pts[2][1] + 4], [pts[2][0] - 2, pts[2][1] + 6]], U.lilac, { ...o, w: 3 })
  }
  part(k, [[-24, -12], [-62, -8], [-84, 14], [-56, 24], [-24, 10]], U.lilac, { ...N, w: 7 })
  for (const x of [-40, -56, -70]) k.pen([[x, -8 - (x + 40) * 0.1], [x - 4, 20]], { ink: 'night', w: 2, p: 0.6 })
  part(k, [[-56, -52], [-46, -80], [54, -92], [62, -64], [-30, -40]], C.stone, { ...o, w: 8, tint: U.lilac, tp: 0.6 })
  part(k, [[50, -96], [70, -96], [74, -60], [56, -58]], U.plum, { ...o, w: 5 })
  k.scribble(ellipse(64, -78, 5, 11, 10), { color: C.black, w: 4, p: 1.15, register: 0 })
  part(k, [[-30, -46], [-6, -52], [-2, -34], [-26, -30]], U.plum, { ...o, w: 5 })
  part(k, [[-24, -36], [16, -42], [32, -16], [12, 10], [-22, 8], [-36, -12]], P, { ...N, w: 9 })
  k.wax([[-20, -14], [0, -4], [20, -16]], { color: U.lilac, w: 5, p: 1 })
  part(k, [[12, -48], [60, -44], [84, -24], [62, -6], [22, -8]], P, { ...N, w: 8 })
  k.wax([[24, -40], [56, -38], [74, -26]], { color: U.lilac, w: 4, p: 1 })
  spot(k, 60, -24, 8, 6, C.scarlet)
  k.dot(58, -26, 2, { ink: 'white' })
  k.pen([[84, -22], [66, -12], [40, -10]], { ink: 'night', w: 2.2, p: 0.7 })
  const arm = [[14, -6], [34, 20], [54, 12]]
  k.wax(arm, { color: U.plum, w: 7, p: 1.15, hand: 0.2 })
  k.wax(arm, { color: P, w: 4, p: 1.15, hand: 0.2 })
  part(k, [[50, 6], [72, 4], [58, 12], [70, 22], [50, 18]], U.lilac, { ...o, w: 3 })
}
