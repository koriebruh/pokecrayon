import { C } from '../kit/palette.js'
import { rng, TAU, clamp } from '../engine/rng.js'
import { ellipse, arc, dense } from '../engine/geom.js'
import { bands, ridge, glow, cloud, grassLine } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim, twinkles } from '../kit/space.js'
import { fern } from '../kit/plants.js'
import { part, M } from '../kit/mon.js'
import { celebi, CE } from '../kit/mon-celebi.js'

const AT = [-10, -90]
const BR = 116
const hole = roundHole(AT, BR, 'celebi')
const GY = 212
const SX = -190
const SY = 232
const CEL = { x: 200, y: 22, s: 1.2, flip: true }
const DARK = '#1C3A2C'
const FAR = '#4F7F5C'
const LIME = '#CFE38A'
const PETALS = ['#F3A8C4', C.ivory, C.marigold, '#E9948B', '#C9A8F0']
const TW = [[150, -150, 9], [120, 70, 8], [300, -70, 9], [-150, -220, 8], [60, 120, 7], [330, 110, 8]]

function trunk(k, x, w, base, color, hi, o = {}) {
  const f = o.flare ?? 0.5
  const poly = [[x - w * 0.42, -830], [x + w * 0.42, -830], [x + w * 0.46, base - w * 1.2], [x + w * 0.56, base - w * 0.4], [x + w * (0.6 + f), base + 10], [x - w * (0.6 + f), base + 10], [x - w * 0.56, base - w * 0.4], [x - w * 0.46, base - w * 1.2]]
  part(k, poly, color, { raw: true, w: Math.max(10, w * 0.16), line: false, angle: 80 })
  const R = rng('celebi-bark', x, w)
  const n = Math.max(3, Math.round(w / 16))
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n - 0.5
    const bx = x + u * w * 0.8
    let y = -820 + R() * 120
    while (y < base - 30) {
      const l = 110 + R() * 200
      const e = Math.min(base - 10, y + l)
      k.wax([[bx + (R() - 0.5) * 8, y], [bx + (R() - 0.5) * 10 + u * 4, (y + e) / 2], [bx + (R() - 0.5) * 8 + (e > base - 80 ? u * w * 0.5 : 0), e]], { color: u < -0.1 ? hi : o.low ?? color, w: 4 + R() * 5, p: u < -0.1 ? 0.7 : 0.9, hand: 0.9 })
      y = e + 30 + R() * 90
    }
  }
  if (o.moss) for (let i = 0; i < 9; i++) k.scribble(ellipse(x - w * 0.5 + R() * w, base - 10 - R() * R() * w * 2.4, 16 + R() * 22, 8 + R() * 8, 12), { color: i % 2 ? '#5E7A3A' : '#3F6A3A', w: 7, p: 0.7, angle: R() * 40, register: 0.5 })
  if (o.ink) {
    k.pen([[x - w * 0.42, -600], [x - w * 0.46, base - w * 1.2], [x - w * 0.56, base - w * 0.4], [x - w * (0.6 + f), base + 8]], { ink: o.ink, w: 2.6, p: 0.5 })
    k.pen([[x + w * 0.42, -600], [x + w * 0.46, base - w * 1.2], [x + w * 0.56, base - w * 0.4], [x + w * (0.6 + f), base + 8]], { ink: o.ink, w: 2.6, p: 0.5 })
  }
}

function shrine(k, x0, y0) {
  const o = { ink: 'night', lp: 0.75, raw: true }
  const W = '#A06E44'
  const x = 0
  const y = 0
  k.hatch(ellipse(x0 + 10, y0 + 4, 120, 12, 16), { angle: 6, gap: 5, p: 0.55, w: 2.2, ink: 'night' })
  k.at({ x: x0, y: y0, s: 1.2 }, () => {
    part(k, [[x - 62, y], [x - 56, y - 16], [x + 56, y - 16], [x + 62, y]], C.stone, { ...o, w: 7, tint: C.slate, tp: 0.5 })
    part(k, [[x - 48, y - 16], [x - 44, y - 28], [x + 44, y - 28], [x + 48, y - 16]], C.ash, { ...o, w: 6 })
    for (const dx of [-36, 36]) part(k, [[x + dx - 6, y - 28], [x + dx - 6, y - 44], [x + dx + 6, y - 44], [x + dx + 6, y - 28]], C.bark, { ...o, w: 5 })
    part(k, [[x - 46, y - 42], [x - 46, y - 100], [x + 46, y - 100], [x + 46, y - 42]], W, { ...o, w: 9, tint: C.umber, tp: 0.45 })
    part(k, [[x - 26, y - 46], [x - 26, y - 90], [x + 26, y - 90], [x + 26, y - 46]], '#4A3020', { ...o, w: 7 })
    k.pen([[x, y - 46], [x, y - 90]], { color: C.sand, body: 0.8, w: 2.4, p: 0.8 })
    for (const dy of [-57, -68, -79]) k.pen([[x - 24, y + dy], [x + 24, y + dy]], { color: C.sand, body: 0.8, w: 2, p: 0.55 })
    for (const dx of [-13, 13]) k.pen([[x + dx, y - 48], [x + dx, y - 88]], { color: C.sand, body: 0.8, w: 2, p: 0.55 })
    part(k, dense([[x - 92, y - 92], [x - 10, y - 160], [x + 10, y - 160], [x + 92, y - 92], [x + 82, y - 82], [x - 82, y - 82]], true, 10), '#3E302C', { ...o, w: 9, line: false })
    for (const seg of [[[x - 92, y - 92], [x - 10, y - 160]], [[x + 10, y - 160], [x + 92, y - 92]], [[x + 92, y - 92], [x + 82, y - 82], [x - 82, y - 82], [x - 92, y - 92]]]) k.pen(dense(seg, false, 10), { ink: 'night', w: 2.6, p: 0.75, hand: 0.4 })
    for (const u of [0.25, 0.5, 0.75]) {
      k.pen([[x - 8 - 78 * u, y - 158 + 66 * u], [x - 4 - 74 * u, y - 86]], { color: '#7A6A60', body: 0.8, w: 2, p: 0.5 })
      k.pen([[x + 8 + 78 * u, y - 158 + 66 * u], [x + 4 + 74 * u, y - 86]], { color: '#7A6A60', body: 0.8, w: 2, p: 0.5 })
    }
    k.scribble(ellipse(x - 40, y - 124, 24, 9, 12, -0.7), { color: C.moss, w: 6, p: 1, register: 0.3 })
    k.scribble(ellipse(x + 50, y - 110, 18, 7, 12, 0.7), { color: C.leaf, w: 5, p: 0.95, register: 0.3 })
    part(k, [[x - 12, y - 156], [x - 12, y - 170], [x + 12, y - 170], [x + 12, y - 156]], C.bark, { ...o, w: 4 })
    k.wax([[x - 46, y - 92], [x - 20, y - 86], [x + 20, y - 86], [x + 46, y - 92]], { color: C.ivory, w: 5, p: 1.15, hand: 0.4 })
    for (const dx of [-26, 0, 26]) k.wax([[x + dx, y - 86], [x + dx - 4, y - 78], [x + dx + 4, y - 72], [x + dx - 2, y - 64]], { color: C.ivory, w: 3.6, p: 1.15, hand: 0 })
  })
}

function bloom(q, x, y, h, open, color, p, seed) {
  q.wax([[x, y], [x + 2, y - h * 0.5], [x - 1, y - h]], { color: C.leaf, w: 3.4, p, hand: 0.3, seed })
  if (open <= 0) return
  const r = 10 * open
  for (let j = 0; j < 5; j++) {
    const a = -Math.PI / 2 + (j / 5) * TAU
    q.wax([[x - 1 + Math.cos(a) * r * 0.3, y - h + Math.sin(a) * r * 0.3], [x - 1 + Math.cos(a) * r, y - h + Math.sin(a) * r]], { color, w: 7, p: p * 1.15, hand: 0.2, seed: seed + 1 + j })
  }
  q.dot(x - 1, y - h, 3.2, { tool: 'wax', color: C.marigold, p: p * 1.15, seed: seed + 6 })
}

export default {
  id: 'celebi',
  name: 'The voice of the forest',
  when: 'Johto · Ilex Forest',
  mood: 'jungle',
  ma: 0,
  ratio: 6,
  center: [0, -20],
  alt: 'Deep in a green forest of huge old trunks, sun shafts fall on a small mossy wooden shrine. Beside it a shimmering green and gold ring hangs in the air, a ripple in time, and a little pale green fairy with a pointed head, big blue eyes and clear wings flutters next to it while flowers sprout from the ground it has passed over.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('forest', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -330, color: DARK, w: 56, p: 1.05, len: 400 },
      { y0: -360, y1: -120, color: C.pine, w: 50, p: 1.05, len: 380 },
      { y0: -150, y1: 70, color: C.deep, w: 46, p: 1, len: 340 },
      { y0: 40, y1: 230, color: '#5C9448', w: 40, p: 1, len: 320 }
    ])
    const R = rng('celebi-wood')
    for (const [x, w] of [[-640, 46], [-350, 54], [-268, 30], [118, 36], [300, 50], [560, 40], [690, 52], [-90, 28]]) trunk(k, x, w, GY - 26, FAR, '#6C9A6E', { flare: 0.2 })
    for (let i = 0; i < 9; i++) cloud(k, -760 + i * 190 + R() * 60, -40 - R() * 110, 90 + R() * 50, { color: i % 2 ? '#3C7448' : C.deep, p: 0.85, n: 4 })
    glow(k, AT[0], AT[1], [{ r: 124, color: C.butter, p: 1 }, { r: 156, color: LIME, p: 0.95 }, { r: 200, color: C.leaf, p: 0.8 }, { r: 236, color: C.deep, p: 0.5 }], { r0: 122, r1: 236, w: 18, mix: 26, len: 120 })
    for (const [r, c] of [[134, M.gold], [150, C.leaf], [166, M.gold], [186, LIME]]) k.ellipse(AT[0], AT[1], r, r, { tool: 'wax', color: c, w: r < 140 ? 8 : 5, p: r < 170 ? 1.05 : 0.7, n: 44 })
    ridge(k, [[-820, GY - 16], [-560, GY - 4], [-300, GY - 12], [-60, GY], [200, GY - 8], [460, GY + 2], [820, GY - 14]], 900, { colors: ['#4E8A44', C.pine, DARK], w: 40, p: 1.1, ps: [1.1, 0.6, 0.35], angle: 4, line: false })
    for (const [x0, x1, y0, y1] of [[-150, 60, GY + 10, GY + 60], [-40, 220, GY + 40, GY + 110], [-200, -60, GY + 16, GY + 44]]) k.scribble(ellipse((x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2, 16), { color: C.leaf, w: 16, p: 0.75, angle: 3, register: 0.5 })
    trunk(k, -540, 150, GY + 60, '#4A3428', '#7A5A40', { low: '#33241C', moss: true, ink: 'night' })
    trunk(k, 500, 170, GY + 70, '#4A3428', '#7A5A40', { low: '#33241C', moss: true, ink: 'night' })
    trunk(k, -760, 120, GY + 110, '#3A2A22', '#5C4636', { low: '#2A1E18' })
    trunk(k, 770, 130, GY + 120, '#3A2A22', '#5C4636', { low: '#2A1E18' })
    for (let i = 0; i < 16; i++) cloud(k, -800 + i * 107 + R() * 40, -330 - (i % 3) * 110 - R() * 60, 120 + R() * 60, { color: [DARK, C.pine, '#24503A'][i % 3], shade: '#12261C', p: 1, n: 5 })
    for (let i = 0; i < 9; i++) cloud(k, -780 + i * 195 + R() * 60, -250 - R() * 40, 70 + R() * 40, { color: i % 2 ? C.deep : '#3C7448', p: 0.9, n: 4 })
    for (const [x, w] of [[300, 64], [-70, 46], [-330, 70]]) {
      const top = [x + 330, -820]
      const bot = [x - 80, GY + 6]
      k.scribble([[top[0] - w * 0.5, top[1]], [top[0] + w * 0.5, top[1]], [bot[0] + w, bot[1]], [bot[0] - w, bot[1]]], { color: C.butter, w: 22, p: 0.2, angle: 110, register: 0.5 })
    }
    for (const [x, y, s] of [[-400, GY + 70, 0.8], [-330, GY + 150, 1], [350, GY + 60, 0.75], [400, GY + 150, 1], [-120, GY + 190, 0.9], [130, GY + 220, 0.9], [-640, GY + 150, 1.1], [640, GY + 170, 1.1]]) fern(k, x, y, s, { colors: [C.deep, C.leaf, '#4E8A44'] })
    grassLine(k, [[-340, GY + 6], [-100, GY + 10], [120, GY + 4], [380, GY + 12]], { colors: [C.leaf, LIME, C.deep], h: 14, density: 0.6 })
    for (let i = 0; i < 16; i++) {
      const x = -330 + R() * 400
      const y = GY + 16 + R() * 60
      if (Math.abs(x - SX) < 110 && y < SY + 16) continue
      const c = PETALS[i % 5]
      for (let j = 0; j < 5; j++) {
        const a = (j / 5) * TAU
        k.dot(x + Math.cos(a) * 4, y + Math.sin(a) * 3, 2.6, { tool: 'wax', color: c, p: 1.1 })
      }
    }
    shrine(k, SX, SY)
    S.portal()
    ringVeil(S, 'ripple', AT, BR, [C.deep, C.leaf, M.gold])
    ringRim(S, 'ripplerim', AT, BR, C.butter)
    const bob = (t) => [12 * Math.sin(t * 0.7), 9 * Math.sin(t * 2.1)]
    const P = S.puppet('celebi', {
      rho: 1.03,
      animate: (t, rig) => {
        const [bx, by] = bob(t)
        const f = Math.sin(t * 9)
        rig.set('root', { tx: bx, ty: by, rot: 0.06 * Math.sin(t * 1.05) })
        rig.set('near', { rot: 0.4 * f, sy: 1 - 0.25 * (f + 1) })
        rig.set('far', { rot: -0.36 * f, sy: 1 - 0.2 * (1 - f) })
      }
    })
    const wr = [CEL.x + 15 * CEL.s, CEL.y + 12 * CEL.s]
    P.rig.get('root').at = [CEL.x, CEL.y]
    P.rig.bone('near', { at: wr })
    P.rig.bone('far', { at: wr })
    P.ink.at(CEL, () => celebi(P.ink, (name, fn) => P.ink.bind(P.rig.rigid(name), fn)))
    S.live('time', { rho: 1 }, (q, t) => {
      for (let i = 0; i < 3; i++) {
        const u = (t * 0.22 + i / 3) % 1
        const r = BR + 14 + 86 * u
        const a = t * (i % 2 ? 0.5 : -0.4) + i * 2
        q.wax(arc(AT[0], AT[1], r, a, a + TAU * 0.8, 30), { color: i % 2 ? LIME : M.gold, w: 6 - 3 * u, p: 1.05 * (1 - u), hand: 0.3, seed: i })
      }
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * TAU + t * (i % 2 ? 0.8 : -0.6)
        const r = BR + 20 + 14 * Math.sin(t * 2 + i * 1.9)
        q.dot(AT[0] + Math.cos(a) * r, AT[1] + Math.sin(a) * r, 2.6 + (i % 3), { tool: 'wax', color: [C.ivory, M.gold, LIME][i % 3], p: 1.1, seed: 10 + i })
      }
      twinkles(q, t, TW, 30)
      const [bx, by] = bob(t)
      for (let i = 0; i < 10; i++) {
        const F = rng('celebi-dust', i)
        const u = (t * (0.2 + 0.12 * F()) + F()) % 1
        q.dot(CEL.x + bx + 20 + F() * 70 + u * 30, CEL.y + by + 40 + u * (GY - CEL.y - 20) + Math.sin(t * 2 + i) * 4, 2.2 + 2 * F(), { tool: 'wax', color: i % 2 ? CE.green : C.butter, p: 1.1 * (1 - u), seed: 50 + i })
      }
      for (let i = 0; i < 9; i++) {
        const F = rng('celebi-bloom', i)
        const u = (t * 0.075 + (8 - i) / 9) % 1
        const g = clamp(u * 6)
        const p = clamp((1 - u) * 6)
        const x = 60 + i * 32 + (F() - 0.5) * 16
        const y = GY + 14 + F() * 50
        bloom(q, x, y, (26 + 18 * F()) * g, clamp(u * 6 - 0.8), PETALS[i % 5], p, 70 + i * 8)
      }
      for (let i = 0; i < 14; i++) {
        const F = rng('celebi-mote', i)
        const u = (t * (0.03 + 0.03 * F()) + F()) % 1
        q.dot(-460 + F() * 920 + Math.sin(t * 0.6 + i) * 14 - u * 60, -300 + u * 480, 2 + 1.6 * F(), { tool: 'wax', color: C.butter, p: 0.9 * Math.sin(u * Math.PI), seed: 150 + i })
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 430], [-720, 380], [-560, 440], [-430, 600]], 900, { colors: [DARK, '#12261C'], w: 34, p: 1.1, ps: [1.15, 0.5], line: false })
    ridge(fr, [[430, 600], [560, 440], [720, 380], [900, 430]], 900, { colors: [DARK, '#12261C'], w: 34, p: 1.1, ps: [1.15, 0.5], line: false })
    fern(fr, -640, 470, 1.5, { colors: [DARK, C.pine] })
    fern(fr, 650, 480, 1.5, { colors: [DARK, C.pine] })
  }
}
