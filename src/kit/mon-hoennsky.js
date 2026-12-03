import { C } from './palette.js'
import { ellipse, dense } from '../engine/geom.js'
import { part, M } from './mon.js'

export const H = {
  latios: '#3F7BE0',
  latiosDark: '#2A4FA0',
  latias: '#E0453C',
  latiasDark: '#A82C2C',
  white: '#F7F2E6',
  shade: '#C9D2DE',
  teal: '#35B5AC',
  orange: '#EE6A2C',
  rust: '#B8441E',
  crystal: '#9A5AE0',
  cyan: '#8FE4F2',
  tail: '#4A6AC8'
}

const W = { ink: 'white', lp: 0.55 }
const N = { ink: 'night', lp: 0.7 }
const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.6), p: 1.15, register: 0 })
const tri = (k, pts, color, o) => part(k, dense(pts, true, 8), color, { raw: true, w: 6, ...o })

export function lati(k, girl) {
  const col = girl ? H.latias : H.latios
  const dark = girl ? H.latiasDark : H.latiosDark
  const mark = girl ? H.latios : H.latias
  // far wing, tail fins, fuselage, near wing: short swept deltas so the outline is a jet, not ears
  tri(k, [[16, -22], [-46, -76], [-60, -70], [-34, -20]], dark, W)
  tri(k, [[-78, -10], [-132, -30], [-112, -2]], col, W)
  tri(k, [[-78, 6], [-130, 24], [-100, 16]], dark, W)
  part(k, [[-96, 0], [-70, -18], [-20, -27], [28, -23], [42, 0], [22, 21], [-40, 21], [-80, 11]], col, { ...W, w: 10 })
  part(k, [[6, -25], [50, -35], [84, -50], [110, -55], [132, -47], [140, -37], [122, -27], [92, -17], [62, 2], [36, 19], [6, 18], [16, -4]], H.white, { ...N, w: 9 })
  k.wax([[14, 12], [40, 10], [70, -10]], { color: H.shade, w: 5, p: 0.8 })
  tri(k, [[30, 8], [58, 22], [50, 30], [28, 22]], col, W)
  part(k, [[84, -51], [110, -57], [134, -47], [124, -38], [102, -38], [88, -42]], col, { w: 6, line: false })
  tri(k, [[102, -55], [58, -72], [88, -42]], col, W)
  tri(k, [[26, -15], [58, -2], [28, 13]], mark, { line: false, w: 4 })
  spot(k, 114, -44, 6.5, 5, girl ? M.pika : C.scarlet)
  k.dot(115, -44, 2.2, { ink: 'night' })
  tri(k, [[12, 2], [-56, 58], [-72, 52], [-42, 6]], col, W)
  k.pen([[-8, 12], [-56, 50]], { ink: 'white', w: 2, p: 0.5 })
}

export function jirachi(k) {
  const Y = M.pika
  for (const s of [-1, 1]) {
    const pts = [[s * 10, 8], [s * 46, 22], [s * 74, 8], [s * 100, 26]]
    k.wax(pts, { color: Y, w: 15, p: 1.15, hand: 0.7 })
    k.wax(pts, { color: Y, w: 11, p: 1.15, hand: 0.7 })
    k.wax(pts.map(([x, y]) => [x, y - 3]), { color: C.butter, w: 4, p: 0.9, hand: 0.7 })
    k.pen(pts.map(([x, y]) => [x, y + 8]), { ink: 'sepia', w: 2, p: 0.6 })
  }
  for (const s of [-1, 1]) part(k, [[s * 4, 40], [s * 6, 54], [s * 20, 54], [s * 16, 38]], H.white, { ...N, w: 5 })
  part(k, [[-17, -4], [17, -4], [21, 28], [11, 46], [-11, 46], [-21, 28]], H.white, { ...N, w: 8 })
  for (const s of [-1, 1]) part(k, [[s * 14, 2], [s * 38, 18], [s * 36, 36], [s * 16, 22]], H.white, { ...N, w: 6 })
  k.pen([[-7, 22], [0, 25], [7, 22]], { ink: 'night', w: 2, p: 0.6 })
  part(k, dense([[-70, -34], [-36, -58], [-17, -102], [0, -116], [17, -102], [36, -58], [70, -34], [42, -10], [-42, -10]], true, 9), Y, { raw: true, w: 10, ink: 'sepia', lp: 0.7 })
  part(k, [[-34, -42], [0, -52], [34, -42], [37, -20], [21, -3], [-21, -3], [-37, -20]], H.white, { ...N, w: 9 })
  for (const [x0, y0, x1, y1] of [[-8, -112, 8, -82], [-66, -34, -50, -6], [50, -34, 66, -6]]) part(k, dense([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], true, 8), H.teal, { raw: true, w: 6, ink: 'white', lp: 0.6 })
  for (const s of [-1, 1]) {
    k.pen([[s * 22, -28], [s * 15, -24], [s * 8, -28]], { ink: 'night', w: 2.6, p: 0.9 })
    tri(k, [[s * 20, -20], [s * 10, -20], [s * 15, -9]], H.latios, { line: false, w: 4 })
  }
  k.pen([[-4, -12], [0, -10], [4, -12]], { ink: 'night', w: 2, p: 0.7 })
}

export const DEO_SH = [[-22, -22], [22, -22]]

export function deoxys(k) {
  const O = H.orange
  for (const s of [-1, 1]) {
    part(k, dense([[s * 3, 40], [s * 16, 40], [s * 24, 82], [s * 17, 126], [s * 12, 84]], true, 8), O, { raw: true, w: 6, ...W })
    spot(k, s * 17, 80, 6, 5, H.teal)
  }
  part(k, [[-24, -32], [24, -32], [17, 8], [14, 44], [-14, 44], [-17, 8]], O, { ...W, w: 9 })
  k.wax([[0, 10], [0, 40]], { color: H.teal, w: 7, p: 1.15, hand: 0.2 })
  for (const y of [14, 26, 38]) k.dot(0, y, 1.8, { ink: 'white' })
  for (const s of [-1, 1]) tri(k, [[s * 14, -52], [s * 50, -88], [s * 18, -80]], O, W)
  part(k, [[-16, -34], [-24, -60], [-18, -86], [0, -98], [18, -86], [24, -60], [16, -34]], O, { ...W, w: 8 })
  part(k, [[-10, -88], [10, -88], [12, -40], [-12, -40]], H.teal, { raw: true, w: 6, line: false })
  for (const s of [-1, 1]) {
    spot(k, s * 20, -64, 6.5, 5, H.white)
    k.dot(s * 19, -64, 2, { ink: 'night' })
  }
  spot(k, 0, -10, 11, 11, H.crystal)
  k.ellipse(0, -10, 11, 11, { ink: 'white', w: 2, p: 0.7 })
  k.dot(-3, -14, 2.4, { ink: 'white' })
}
