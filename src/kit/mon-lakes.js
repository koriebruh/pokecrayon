import { ellipse, arc } from '../engine/geom.js'
import { part } from './mon.js'

export const L = {
  body: '#A9BCD6',
  shade: '#7F95B8',
  gem: '#D8263A',
  uxie: '#F3C93A',
  mesprit: '#EE7FA6',
  azelf: '#3F8FD8',
  eye: '#F6D45A'
}

const N = { ink: 'night', lp: 0.75 }
const mx = (pts, s) => pts.map(([x, y]) => [x * s, y])
const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.7), p: 1.15, register: 0 })

function gem(k, x, y, r) {
  spot(k, x, y, r, r * 1.15, L.gem)
  k.pen(ellipse(x, y, r + 1, r * 1.15 + 1, 10), { closed: true, ink: 'night', w: 1.8, p: 0.6 })
}

function body(k, bind) {
  bind('tail', () => {
    for (const s of [-1, 1]) {
      const pts = mx([[5, 22], [34, 46], [62, 34], [74, 6]], s)
      k.wax(pts, { color: L.body, w: 9, p: 1.15, hand: 0.5 })
      k.wax(pts, { color: L.body, w: 6, p: 1.15, hand: 0.5 })
      k.pen(pts.map(([x, y]) => [x + s * 2, y + 6]), { ink: 'night', w: 2.2, p: 0.6 })
      part(k, mx([[66, 10], [60, -14], [76, -36], [92, -14], [84, 10]], s), L.body, { ...N, w: 5 })
      gem(k, s * 76, -13, 6)
    }
  })
  for (const s of [-1, 1]) {
    const arm = mx([[13, -12], [26, -2], [30, 10]], s)
    k.wax(arm, { color: L.body, w: 8, p: 1.15, hand: 0.4 })
    k.wax(arm, { color: L.body, w: 5, p: 1.15, hand: 0.4 })
    k.pen(arm.map(([x, y]) => [x + s * 4, y - 3]), { ink: 'night', w: 2, p: 0.6 })
    part(k, mx([[3, 24], [16, 24], [13, 44], [5, 40]], s), L.body, { raw: true, w: 4, ...N })
  }
  part(k, [[-14, -20], [14, -20], [19, 6], [11, 30], [-11, 30], [-19, 6]], L.body, { ...N, w: 7 })
  k.wax([[-8, 20], [0, 24], [8, 20]], { color: L.shade, w: 4, p: 0.8 })
}

const face = (k) => part(k, ellipse(0, -44, 25, 23, 16), L.body, { raw: true, w: 8, ...N })

function eyes(k, open) {
  for (const x of [-10, 10]) {
    if (open) {
      spot(k, x, -42, 6, 7, L.eye)
      k.pen([[x, -45.5], [x, -39]], { ink: 'night', w: 3.6, p: 1, hand: 0 })
    } else k.pen(arc(x, -45, 5.5, 0.3, Math.PI - 0.3, 5), { ink: 'night', w: 2.6, p: 0.9 })
  }
  k.pen([[-4, -30], [0, -28], [4, -30]], { ink: 'night', w: 2, p: 0.6 })
}

export function uxie(k, bind = (name, fn) => fn()) {
  body(k, bind)
  face(k)
  part(k, [[-24, -50], [-34, -26], [-45, -48], [-38, -74], [-16, -88], [16, -88], [38, -74], [45, -48], [34, -26], [24, -50], [0, -56]], L.uxie, { ...N, w: 8 })
  k.pen([[0, -88], [0, -68]], { ink: 'night', w: 2, p: 0.5 })
  k.pen([[-30, -70], [-22, -60]], { ink: 'night', w: 2, p: 0.4 })
  k.pen([[30, -70], [22, -60]], { ink: 'night', w: 2, p: 0.4 })
  eyes(k, false)
  gem(k, 0, -60, 5.5)
}

export function mesprit(k, bind = (name, fn) => fn()) {
  body(k, bind)
  for (const s of [-1, 1]) {
    part(k, mx([[16, -74], [44, -82], [66, -60], [68, -32], [58, -28], [50, -52], [22, -58]], s), L.mesprit, { ...N, w: 6 })
    part(k, mx([[22, -62], [40, -52], [47, -28], [41, -8], [32, -12], [32, -36], [18, -48]], s), L.mesprit, { ...N, w: 5 })
  }
  face(k)
  part(k, [[-27, -48], [-30, -70], [-12, -84], [12, -84], [30, -70], [27, -48], [0, -56]], L.mesprit, { ...N, w: 8 })
  eyes(k, true)
  gem(k, 0, -62, 5.5)
}

export function azelf(k, bind = (name, fn) => fn()) {
  body(k, bind)
  for (const s of [-1, 1]) part(k, mx([[18, -70], [44, -72], [38, -52], [24, -52]], s), L.azelf, { raw: true, w: 5, ...N })
  face(k)
  part(k, [[-27, -48], [-27, -68], [-13, -88], [0, -106], [13, -88], [27, -68], [27, -48], [0, -56]], L.azelf, { raw: true, w: 8, ...N })
  eyes(k, true)
  gem(k, 0, -62, 5.5)
}
