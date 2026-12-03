import { C } from './palette.js'
import { spline, ellipse } from '../engine/geom.js'
import { part } from './mon.js'

export const Z = { green: '#86DC4A', pale: '#CDF58A', dark: '#1A1D1C', mid: '#3B4A44', red: '#E23A3A', deep: '#2E8A4A', wall: '#14302A' }

export const hex = (x, y, r, rot = 0, sq = 1) => Array.from({ length: 6 }, (_, i) => {
  const a = rot + Math.PI / 6 + (i * Math.PI) / 3
  return [x + Math.cos(a) * r, y + Math.sin(a) * r * sq]
})

export const hexLine = (x, y, r, rot = 0, sq = 1) => {
  const h = hex(x, y, r, rot, sq)
  return h.flatMap((a, i) => {
    const b = h[(i + 1) % 6]
    return [0, 0.08, 0.5, 0.92].map((t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])
  })
}

const CTRL = [[-204, -150], [-218, -100], [-236, -30], [-238, 30], [-236, 100], [-216, 178], [-158, 230], [-46, 250], [84, 246], [198, 220], [258, 164], [244, 112], [178, 102], [98, 126], [20, 150], [-58, 160]]

function frames() {
  const pts = spline(CTRL, false, 7)
  const n = pts.length
  return pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)]
    const b = pts[Math.min(n - 1, i + 1)]
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    const t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
    const u = i / (n - 1)
    const h = 27 * Math.min(1, 0.78 + u * 4) * (u > 0.7 ? Math.max(0.4, 1 - ((u - 0.7) / 0.3) * 0.6) : 1)
    return { p, t, n: [-t[1], t[0]], h, u }
  })
}

const FR = frames()
export const ZPATH = FR.map((f) => f.p)
export const ZHEAD = FR[0].p
export const ZTAIL = FR[FR.length - 1].p

const P = (f, d, e = 0) => [f.p[0] + f.n[0] * d + f.t[0] * e, f.p[1] + f.n[1] * d + f.t[1] * e]

function frill(k, bx, by, a, L, w) {
  const d = [Math.cos(a), Math.sin(a)]
  const s = [-d[1], d[0]]
  const Q = (v, e) => [bx + d[0] * L * v + s[0] * e, by + d[1] * L * v + s[1] * e]
  part(k, [Q(0, -w * 0.45), Q(0.62, -w), Q(0.86, -w * 0.7), Q(1, 0), Q(0.86, w * 0.7), Q(0.62, w), Q(0, w * 0.45)], Z.green, { raw: true, w: 5, ink: 'white', lp: 0.75 })
  k.pen([Q(0.45, 0), Q(0.9, 0)], { ink: 'night', w: 2, p: 0.6 })
}

export function zygarde(k, bind = (name, fn) => fn()) {
  const o = { ink: 'white', lp: 0.6 }
  const n = FR.length
  const last = FR[n - 1]
  bind('tail', () => {
    const base = Math.atan2(last.t[1], last.t[0])
    for (const a of [-1, 1, -0.5, 0.5, 0]) {
      const d = [Math.cos(base + a), Math.sin(base + a)]
      const s = [-d[1], d[0]]
      const L = a === 0 ? 74 : Math.abs(a) < 0.7 ? 64 : 52
      const Q = (v, e) => [last.p[0] + d[0] * L * v + s[0] * e, last.p[1] + d[1] * L * v + s[1] * e]
      part(k, [Q(-0.1, -5), Q(0.6, -11), Q(1, 0), Q(0.6, 11), Q(-0.1, 5)], Z.green, { raw: true, w: 5, ...o })
      k.pen([Q(0.1, 0), Q(0.8, 0)], { ink: 'night', w: 2, p: 0.5 })
    }
  })
  const back = FR.map((f) => P(f, -f.h))
  const belly = FR.map((f) => P(f, f.h))
  part(k, [...back, ...belly.reverse()], Z.dark, { raw: true, w: 11, ...o })
  k.wax(FR.filter((f) => f.u > 0.02 && f.u < 0.97).map((f) => P(f, f.h * 0.6)), { color: Z.green, w: 11, p: 1.15, hand: 0.4 })
  k.wax(FR.filter((f) => f.u > 0.02 && f.u < 0.97).map((f) => P(f, f.h * 0.62)), { color: Z.green, w: 6, p: 1.15, hand: 0.4 })
  k.wax(FR.filter((f) => f.u > 0.05 && f.u < 0.9).map((f) => P(f, -f.h * 0.66)), { color: Z.mid, w: 4, p: 0.8, hand: 0.8 })
  FR.forEach((f, i) => {
    if (i % 8 !== 4 || f.u < 0.07 || f.u > 0.95) return
    const c = P(f, -f.h * 0.2)
    const a = Math.atan2(f.t[1], f.t[0])
    k.scribble(hex(c[0], c[1], f.h * 0.46, a), { color: Z.green, w: 3.4, p: 1.15, register: 0 })
    k.pen(hexLine(c[0], c[1], f.h * 0.54, a), { closed: true, ink: 'white', w: 1.8, p: 0.6, hand: 0.3 })
  })
  const f0 = FR[0]
  bind('head', () => {
    k.at({ x: f0.p[0], y: f0.p[1], rot: Math.atan2(f0.t[1], f0.t[0]), s: 1.3 }, () => {
      // front view of the reared head: local -x is up the neck, the hood spreads along y
      for (const [a, L] of [[-1.2, 64], [1.2, 64], [-0.6, 72], [0.6, 72], [0, 76]]) frill(k, 0, 0, Math.PI + a, L, 12)
      part(k, [[34, -13], [12, -20], [-8, -30], [-28, -25], [-40, -11], [-43, 0], [-40, 11], [-28, 25], [-8, 30], [12, 20], [34, 13]], Z.dark, { w: 8, ...o })
      part(k, [[34, -6], [16, -7], [8, 0], [16, 7], [34, 6]], Z.green, { raw: true, w: 5, line: false })
      for (const s of [-1, 1]) {
        k.scribble(hex(-24, s * 11, 7.5, 0.5), { color: Z.green, w: 4, p: 1.15, register: 0 })
        k.pen(hexLine(-24, s * 11, 9, 0.5), { closed: true, ink: 'white', w: 2, p: 0.8, hand: 0.3 })
        k.scribble(hex(-24, s * 11, 2.6, 0.5), { color: C.ivory, w: 2.5, p: 1.15, register: 0 })
        k.scribble(hex(-8, s * 17, 4, 0.5), { color: Z.green, w: 3, p: 1.15, register: 0 })
      }
    })
  })
}

export function zcell(q, x, y, r, sq, seed, core = false, p = 1) {
  const rx = r * (1.2 + 0.35 * sq)
  const ry = r * (0.8 - 0.22 * sq)
  q.scribble(ellipse(x, y - ry, rx, ry, 12), { color: Z.green, w: Math.max(3, ry * 0.8), p: 1.15 * p, register: 0, seed })
  q.wax([[x - rx * 0.5, y - ry * 1.5], [x, y - ry * 1.72], [x + rx * 0.4, y - ry * 1.5]], { color: Z.pale, w: 2.6, p: 0.9 * p, hand: 0.2, seed: seed + 1 })
  if (core) {
    q.scribble(hex(x, y - ry, r * 0.5), { color: Z.red, w: 3, p: 1.15 * p, register: 0, seed: seed + 2 })
    q.pen(hexLine(x, y - ry, r * 0.58), { closed: true, hand: 0.3, ink: 'white', w: 1.8, p: 0.8 * p, seed: seed + 3 })
  } else q.pen(ellipse(x, y - ry, rx + 1, ry + 1, 12), { closed: true, ink: 'white', w: 1.6, p: 0.45 * p, seed: seed + 2 })
}

export function complete(k, ax, ay) {
  const m = (pts, s = 1) => pts.map(([x, y]) => [ax + x * s, ay + y])
  const fill = (poly) => {
    k.scribble(poly, { color: '#0F2620', w: 18, p: 1, angle: 30, register: 0.2 })
    k.scribble(poly, { color: Z.wall, w: 14, p: 0.7, angle: -40, register: 0.3 })
    k.pen(poly, { closed: true, color: '#7CCB90', body: 0.8, w: 2.4, p: 0.3, hand: 0.5 })
  }
  for (const s of [-1, 1]) {
    fill(m([[150, -130], [250, -205], [420, -232], [380, -176], [470, -150], [400, -104], [450, -60], [300, -64], [170, -70]], s))
    fill(m([[170, -20], [320, -30], [460, 30], [380, 44], [420, 86], [300, 70], [180, 40]], s))
  }
  fill(m([[-44, -140], [-66, -176], [-40, -212], [-16, -192], [0, -228], [16, -192], [40, -212], [66, -176], [44, -140]]))
  for (const x of [-26, 26]) k.scribble(hex(ax + x, ay - 176, 11), { color: '#4FB56A', w: 4, p: 1, register: 0 })
}
