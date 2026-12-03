import { C } from './palette.js'
import { TAU } from '../engine/rng.js'
import { ellipse, arc } from '../engine/geom.js'
import { part, M } from './mon.js'

export const A = {
  white: '#F7F2E6',
  shade: '#CFD6DE',
  face: '#232C66',
  deep: '#2B2F7A',
  violet: '#6A4FC0',
  lilac: '#9A7FE0',
  pink: '#F06CA8',
  cyan: '#6FE0F0'
}

const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.7), p: 1.15, register: 0 })
const mxs = (pts, s) => pts.map(([x, y]) => [x * s, y])

export function solgaleo(k) {
  const W = A.white
  const o = { ink: 'night', lp: 0.7 }
  const leg = (x, w, color) => {
    part(k, [[x - w / 2, -110], [x + w / 2, -110], [x + w / 2 - 2, -46], [x + w / 2 + 6, 0], [x - w / 2 - 2, 0], [x - w / 2 + 2, -46]], color, { raw: true, w: 8, ...o })
    part(k, [[x - w / 2 - 4, -30], [x - w / 4, -46], [x, -32], [x + w / 4, -46], [x + w / 2 + 6, -30], [x + w / 2 + 6, -16], [x - w / 2 - 4, -16]], M.gold, { raw: true, w: 5, ...o })
    k.wax([[x - w / 2 - 2, -12], [x + w / 2 + 6, -12]], { color: C.tangerine, w: 4, p: 1.1, hand: 0.3 })
  }
  k.wax([[-108, -128], [-150, -150], [-176, -196]], { color: W, w: 9, p: 1.15 })
  k.pen([[-108, -122], [-150, -143], [-170, -190]], { ink: 'night', w: 2.2, p: 0.6 })
  for (let i = 0; i < 4; i++) {
    const a = -2.2 + i * 0.62
    part(k, [[-176 + Math.cos(a + 1.5) * 9, -200 + Math.sin(a + 1.5) * 9], [-176 + Math.cos(a) * 34, -200 + Math.sin(a) * 34], [-176 + Math.cos(a - 1.5) * 9, -200 + Math.sin(a - 1.5) * 9]], i % 2 ? C.tangerine : M.gold, { raw: true, w: 5, ...o })
  }
  leg(-64, 34, A.shade)
  leg(82, 32, A.shade)
  part(k, [[-116, -132], [-50, -156], [40, -152], [84, -132], [86, -92], [30, -72], [-70, -74], [-120, -94]], W, { w: 13, ...o })
  k.wax([[-90, -90], [-30, -82], [40, -86]], { color: A.shade, w: 7, p: 0.8 })
  leg(-94, 38, W)
  leg(54, 36, W)
  const cx = 96
  const cy = -196
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i / 10) * TAU
    const up = Math.sin(a) < -0.3
    const r1 = up ? 112 : 88
    const hw = 0.26
    part(k, [[cx + Math.cos(a - hw) * 50, cy + Math.sin(a - hw) * 50], [cx + Math.cos(a) * r1, cy + Math.sin(a) * r1], [cx + Math.cos(a + hw) * 50, cy + Math.sin(a + hw) * 50]], i % 2 ? C.tangerine : M.gold, { raw: true, w: 7, ...o })
    k.wax([[cx + Math.cos(a) * (r1 - 22), cy + Math.sin(a) * (r1 - 22)], [cx + Math.cos(a) * (r1 - 6), cy + Math.sin(a) * (r1 - 6)]], { color: C.scarlet, w: 4, p: 1, hand: 0.3 })
  }
  part(k, ellipse(cx, cy, 58, 56, 22), W, { raw: true, w: 12, ...o })
  part(k, [[cx + 20, cy + 6], [cx + 58, cy + 2], [cx + 70, cy + 20], [cx + 56, cy + 38], [cx + 22, cy + 36]], W, { w: 7, ...o })
  part(k, [[cx - 24, cy - 30], [cx + 10, cy - 42], [cx + 42, cy - 26], [cx + 62, cy + 2], [cx + 66, cy + 16], [cx + 50, cy + 14], [cx + 24, cy + 6], [cx - 14, cy + 6]], A.face, { w: 8, line: false })
  for (const [x, y] of [[-10, -24], [14, -32], [36, -18], [-14, -4], [48, 2], [26, -26]]) k.dot(cx + x, cy + y, 1.8, { ink: 'white' })
  spot(k, cx + 6, cy - 12, 8, 6, C.sky)
  spot(k, cx + 36, cy - 6, 6, 5, C.sky)
  k.dot(cx + 8, cy - 12, 2.4, { ink: 'night' })
  k.dot(cx + 37, cy - 6, 2, { ink: 'night' })
  part(k, [[cx + 4, cy - 44], [cx + 16, cy - 72], [cx + 30, cy - 38]], C.scarlet, { raw: true, w: 4, ...o })
  k.pen([[cx + 66, cy + 24], [cx + 48, cy + 28], [cx + 34, cy + 24]], { ink: 'night', w: 2.4, p: 0.8 })
}

export function lunalaWing(k, s) {
  const outer = [[28, -44], [80, -122], [150, -164], [224, -122], [262, -30], [246, 70], [198, 156]]
  const poly = [...outer, [214, 70], [196, 0], [156, -36], [124, 4], [116, 70], [88, 16], [40, -6]]
  part(k, mxs(poly, s), A.deep, { w: 12, ink: 'white', lp: 0.45 })
  k.scribble(mxs([[60, -100], [150, -140], [214, -100], [238, -20], [200, -30], [150, -62], [90, -40]], s), { color: A.violet, w: 10, p: 1.1, angle: 20, register: 0.2 })
  k.scribble(mxs([[204, -20], [240, -10], [232, 70], [206, 130], [216, 60]], s), { color: A.pink, w: 7, p: 0.8, angle: -30, register: 0.2 })
  k.scribble(mxs([[50, -30], [100, -50], [118, 0], [112, 50], [86, 6]], s), { color: A.lilac, w: 7, p: 0.7, angle: 40, register: 0.2 })
  k.wax(mxs(outer, s), { color: M.gold, w: 10, p: 1.15, hand: 0.5 })
  k.pen(mxs(outer.map(([x, y]) => [x * 1.035, y * 1.04 - 2]), s), { ink: 'sepia', w: 2, p: 0.6 })
  k.wax(mxs(arc(150, -168, 22, 3.4, 6, 6), s), { color: M.gold, w: 7, p: 1.15 })
  for (const [x, y, r] of [[96, -96, 3], [150, -112, 4], [196, -84, 3], [128, -76, 2.4], [224, -46, 3], [170, -90, 2.4], [74, -20, 2.4], [226, 40, 2.6], [100, 20, 2.4]]) k.dot(x * s, y, r, { tool: 'wax', color: C.ivory, p: 1.15 })
}

export function lunala(k) {
  const o = { ink: 'white', lp: 0.5 }
  k.wax([[0, 60], [4, 110], [-4, 150]], { color: A.deep, w: 8, p: 1.15 })
  k.pen([[5, 60], [9, 110], [1, 150]], { ink: 'white', w: 2, p: 0.5 })
  k.wax(arc(-4, 168, 20, 0.2, Math.PI - 0.2, 8), { color: M.gold, w: 7, p: 1.15 })
  part(k, [[-24, -58], [24, -58], [18, 30], [0, 76], [-18, 30]], A.deep, { w: 9, ...o })
  for (const y of [-34, -16, 2, 20]) k.wax([[-14, y + 5], [0, y], [14, y + 5]], { color: A.shade, w: 3.4, p: 1, hand: 0.3 })
  k.wax(arc(0, -160, 56, 0.2, Math.PI - 0.2, 12), { color: M.gold, w: 14, p: 1.15, hand: 0.4 })
  k.pen(arc(0, -160, 64, 0.2, Math.PI - 0.2, 12), { ink: 'sepia', w: 2, p: 0.6 })
  part(k, ellipse(0, -92, 29, 30, 16), A.deep, { raw: true, w: 9, ...o })
  part(k, [[-8, -114], [0, -134], [8, -114], [0, -104]], A.pink, { raw: true, w: 4, line: false })
  for (const x of [-13, 13]) {
    spot(k, x, -90, 8, 6.5, A.pink)
    k.dot(x, -90, 2.2, { ink: 'white' })
  }
}
