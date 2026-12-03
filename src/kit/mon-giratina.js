import { spline, ellipse } from '../engine/geom.js'
import { part, M } from './mon.js'

export const G = { body: '#A9A9B6', shade: '#70708A', red: '#D0262C', black: '#17141A' }

export function giratina(k, at, r, xmax = Infinity) {
  const s = r / 160
  const o = { ink: 'white', lp: 0.55 }
  const ctrl = [[-200, -172], [-165, -190], [-120, -192], [-75, -178]].map(([x, y]) => [at[0] + x * s, at[1] + y * s])
  for (let a = -1.75; a <= 2.31; a += 0.25) ctrl.push([at[0] + Math.cos(a) * r, at[1] + Math.sin(a) * r])
  for (const [x, y] of [[-170, 166], [-236, 180], [-292, 160], [-322, 118]]) ctrl.push([at[0] + x * s, at[1] + y * s])
  const pts = spline(ctrl, false, 7)
  const n = pts.length
  const fr = pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)]
    const b = pts[Math.min(n - 1, i + 1)]
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    const t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
    const u = i / (n - 1)
    const h = 30 * s * Math.min(1, 0.62 + u * 4) * (u > 0.7 ? Math.max(0.1, 1 - (u - 0.7) / 0.3) : 1)
    return { p, t, n: [-t[1], t[0]], h, u }
  })
  const P = (f, d, e = 0) => [f.p[0] + f.n[0] * d + f.t[0] * e, f.p[1] + f.n[1] * d + f.t[1] * e]
  const at01 = (u) => fr[Math.round(u * (n - 1))]

  for (let j = 0; j < 6; j++) {
    const f = at01(0.15 + j * 0.068)
    const dir = [-f.n[0] * 0.9 + f.t[0] * 0.45, -f.n[1] * 0.9 + f.t[1] * 0.45]
    // keep streamer tips left of xmax (phone-safe)
    const L = Math.min((j % 2 ? 96 : 128) * s, dir[0] > 0.15 ? (xmax - f.p[0] - Math.max(0, f.t[0]) * 34 * s) / dir[0] : Infinity)
    const side = [-dir[1], dir[0]]
    const Q = (v, w) => {
      const b = 34 * s * v * v
      return [f.p[0] + dir[0] * L * v + f.t[0] * b + side[0] * w, f.p[1] + dir[1] * L * v + f.t[1] * b + side[1] * w]
    }
    part(k, [Q(0, -15 * s), Q(0.3, -17 * s), Q(0.5, -8 * s), Q(0.68, -15 * s), Q(1, 0), Q(0.76, 11 * s), Q(0.52, 7 * s), Q(0.3, 16 * s), Q(0, 15 * s)], G.black, { raw: true, w: 7, ink: 'white', lp: 0.5 })
    k.wax([Q(0.72, 0), Q(0.97, 0)], { color: G.red, w: 10 * s, p: 1.15 })
  }

  const back = fr.map((f) => P(f, -f.h))
  const belly = fr.map((f) => P(f, f.h))
  part(k, [...back, ...belly.reverse()], G.body, { raw: true, w: 11, ...o })
  const strip = fr.filter((f) => f.u > 0.02 && f.u < 0.8)
  k.wax(strip.map((f) => P(f, f.h * 0.56)), { color: G.red, w: 19 * s, p: 1.15, hand: 0.4 })
  k.wax(fr.filter((f) => f.u > 0.05 && f.u < 0.9).map((f) => P(f, -f.h * 0.55)), { color: G.shade, w: 6 * s, p: 0.6, hand: 0.8 })
  strip.forEach((f, i) => {
    if (i % 4 === 1) k.wax([P(f, f.h * 0.2), P(f, f.h * 0.92)], { color: G.black, w: 8 * s, p: 1.15, hand: 0.3 })
  })
  for (let j = 0; j < 6; j++) {
    const f = at01(0.14 + j * 0.095)
    const V = [-1.4, -1.15, -0.8, -0.4, 0, 0.4, 0.8, 1.15, 1.4]
    const rib = (side) => V.map((v) => {
      const q = 1 - (v / 1.4) ** 2
      return P(f, v * f.h, (13 * q + side * (1.5 + 8 * q)) * s)
    })
    part(k, [...rib(1), ...rib(-1).reverse()], M.gold, { raw: true, w: 5, ink: 'night', lp: 0.8 })
    k.pen(rib(-1).slice(2, 7).map(([x, y]) => [x - f.t[0] * 4 * s, y - f.t[1] * 4 * s]), { ink: 'night', w: 2, p: 0.45 })
  }

  const f0 = fr[0]
  k.at({ x: f0.p[0], y: f0.p[1], rot: Math.atan2(f0.t[1], f0.t[0]), s: s * 1.5 }, () => {
    const g = { raw: true, w: 6, ink: 'white', lp: 0.5 }
    part(k, [[-30, -22], [-4, -34], [34, -54], [78, -56], [46, -40], [70, -30], [30, -24], [-6, -14]], M.gold, g)
    part(k, [[-28, 12], [2, 16], [40, 32], [74, 30], [42, 44], [4, 34], [-22, 24]], M.gold, g)
    part(k, [[18, -18], [-18, -24], [-56, -18], [-84, -6], [-82, 8], [-58, 16], [-20, 20], [18, 18]], G.body, { w: 8, ...o })
    part(k, [[-78, -10], [-54, -24], [-20, -32], [10, -30], [-6, -19], [-30, -17], [-56, -15]], M.gold, g)
    k.pen([[-22, -24], [6, -30], [40, -44], [72, -52]], { ink: 'sepia', w: 2.2, p: 0.7 })
    k.scribble(ellipse(-44, -5, 15, 8.5, 12, -0.2), { color: G.black, w: 4, p: 1.15, register: 0 })
    k.scribble(ellipse(-44, -5, 9.5, 5, 10, -0.2), { color: G.red, w: 3.5, p: 1.15, register: 0 })
    k.pen([[-82, 4], [-60, 8], [-36, 7], [-14, 10]], { ink: 'night', w: 2.8, p: 0.95 })
    k.pen([[-80, -2], [-78, 1]], { ink: 'night', w: 2.2, p: 0.8 })
  })
}
