import { C } from './palette.js'
import { rng } from '../engine/rng.js'
import { ellipse, arc } from '../engine/geom.js'
import { bands, spiral } from './paint.js'

export const NIGHT = '#1F2A44'
export const VOID = '#211D1C'
export const EMBER = '#8E2B24'

export function roundHole(at, r, seed, ry = r, n = 44) {
  const R = rng(seed, 'hole')
  return ellipse(at[0], at[1], r, ry, n).map((p, i) => {
    const k = 1 + 0.012 * Math.sin(i * 1.7) + 0.008 * (R() - 0.5)
    return [at[0] + (p[0] - at[0]) * k, at[1] + (p[1] - at[1]) * k]
  })
}

export function wash(k, rows) {
  bands(k, -820, 820, rows.map((r) => ({ y0: r.y0 ?? -800, y1: r.y1 ?? 800, color: r.color, w: r.w ?? 60, p: r.p ?? 0.5, len: r.len ?? 520, boil: 0.06 })))
}

export function stars(k, seed, n, o = {}) {
  const R = rng(seed, 'stars')
  const colors = o.colors ?? [C.ivory, C.butter, C.mist]
  for (let i = 0; i < n; i++) {
    const x = (R() - 0.5) * 1560
    const y = (R() - 0.5) * 1560
    const r = 2.2 + R() * R() * (o.r ?? 4) * 1.6
    const color = R.pick(colors)
    const p = 0.7 + 0.4 * R()
    const big = R() < 0.6
    if (o.skip && o.skip(x, y)) continue
    if (r > 3.4 && big) {
      const l = r * 2.6
      k.pen([[x - l, y], [x + l, y]], { ink: 'white', w: 2, p: 0.8, hand: 0.3 })
      k.pen([[x, y - l], [x, y + l]], { ink: 'white', w: 2, p: 0.8, hand: 0.3 })
    }
    k.dot(x, y, r, { tool: 'wax', color, p })
  }
}

export function twinkles(k, t, pts, seed = 0) {
  pts.forEach(([x, y, s], i) => {
    const a = 0.5 + 0.5 * Math.sin(t * (1.3 + (i % 5) * 0.37) + i * 2.1)
    if (a < 0.4) return
    const l = s * a
    k.pen([[x - l, y], [x + l, y]], { ink: 'white', w: 2.2, p: a, hand: 0, seed: seed + i * 2 })
    k.pen([[x, y - l], [x, y + l]], { ink: 'white', w: 2.2, p: a, hand: 0, seed: seed + i * 2 + 1 })
  })
}

export function disc(k, x, y, r, colors, o = {}) {
  const poly = ellipse(x, y, r, r, Math.max(14, Math.round(r / 4)))
  k.scribble(poly, { color: colors[0], w: Math.max(4, r * 0.34), p: 1.15, angle: o.angle ?? 20, register: 0 })
  if (colors[1]) k.scribble(ellipse(x - r * 0.12, y + r * 0.14, r * 0.84, r * 0.78, 20), { color: colors[1], w: Math.max(4, r * 0.26), p: 0.6, angle: -30, register: 0.3 })
  if (colors[2]) k.wax(arc(x, y, r * 0.66, -2.3, -0.8, 6), { color: colors[2], w: Math.max(3, r * 0.22), p: 0.85 })
  if (o.line !== false) k.ellipse(x, y, r, r, { ink: o.ink ?? 'white', w: 2.4, p: 0.6 })
}

export function ringVeil(S, name, at, r, colors, o = {}) {
  const k = S.layer(name, { rho: 1, veil: true, undraw: o.undraw ?? [0.16, 0.56] })
  const R = rng(name, 'veil')
  const sq = o.squash ?? 1
  const turns = [5.4, 4.4, 3.6]
  const ws = [34, 30, 24]
  const ps = [1.05, 0.9, 0.7]
  colors.forEach((c, i) => {
    k.wax(spiral(at[0], at[1], r + 3 - i * 8, turns[i], { inward: true, core: 0.04 + 0.04 * i, start: R() * 6, dir: i % 2 ? -1 : 1, squash: sq }), { color: c, w: ws[i], p: ps[i], hand: 1.4, boil: 0.2 })
  })
  return k
}

export function ringRim(S, name, at, r, color, o = {}) {
  const k = S.layer(name, { rho: 1 })
  const sq = o.squash ?? 1
  k.ellipse(at[0], at[1], r + 5, (r + 5) * sq, { tool: 'wax', color, w: 8, p: 0.9, n: 40 })
  k.ellipse(at[0], at[1], r + 4, (r + 4) * sq, { ink: o.ink ?? 'white', p: 0.6, n: 40 })
  return k
}
