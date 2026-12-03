import { C } from '../kit/palette.js'
import { rng, TAU, clamp } from '../engine/rng.js'
import { ellipse, arc } from '../engine/geom.js'
import { bands, ridge, glow } from '../kit/paint.js'
import { roundHole, ringRim, twinkles } from '../kit/space.js'
import { part } from '../kit/mon.js'
import { terapagos, domeFacets, GEMS, T } from '../kit/mon-terapagos.js'

const AT = [0, -70]
const BR = 116
const hole = roundHole(AT, BR, 'terapagos')
const CAVE = '#15162E'
const TOP = 100
const SRC = [0, 90]
const CROWN = [0, -247]
const BEAMS = [C.scarlet, C.tangerine, C.marigold, '#74C860', T.cyan, '#5A9BF0', T.violet, '#F06CA8']
const PAL = [[T.cyan, '#3FA6D8'], [T.lilac, T.violet], [T.pink, '#D0609A'], ['#7FE0B0', '#3FA890'], ['#8FB0F8', '#4A66D0']]
const ROCKS = [
  [-690, 290, 520, 150, 0.04, 4], [-560, 270, 360, 100, -0.06, 1], [-450, 256, 430, 104, 0.1, 0], [-362, 252, 280, 74, 0.2, 2], [-286, 250, 170, 50, 0.3, 3], [-236, 252, 96, 34, 0.42, 0],
  [700, 290, 500, 150, -0.05, 1], [570, 270, 380, 104, 0.05, 3], [452, 256, 410, 100, -0.12, 2], [366, 252, 260, 72, -0.22, 0], [290, 250, 180, 52, -0.3, 4], [238, 252, 100, 34, -0.4, 1],
  [-560, -660, -400, 130, 0.04, 2], [-430, -660, -330, 100, -0.06, 0], [-316, -660, -250, 76, -0.1, 4], [-200, -660, -170, 60, 0.05, 1],
  [566, -660, -390, 130, -0.04, 0], [436, -660, -340, 100, 0.06, 3], [320, -660, -240, 76, 0.1, 1], [204, -660, -180, 60, -0.05, 2],
  [-76, -660, -140, 70, -0.04, 3], [70, -660, -150, 74, 0.05, 0], [-700, -660, -470, 160, 0.06, 3], [706, -660, -460, 160, -0.06, 2],
  [-210, 500, 90, 40, -0.2, 0], [-160, 506, 56, 28, 0.3, 2], [224, 470, 100, 44, 0.2, 1], [272, 478, 60, 30, -0.3, 3], [-30, 610, 80, 40, 0.15, 4], [130, 700, 110, 50, -0.2, 0], [-330, 660, 120, 54, 0.2, 1]
]
const TW = [[-400, -160, 11], [-330, -18, 9], [-240, 84, 8], [400, -140, 11], [336, -2, 9], [250, 76, 8], [-316, -410, 9], [320, -420, 9]]

function prism(k, x, y, h, w, lean, col, o = {}) {
  const sh = h * 0.8
  const tip = [x + lean * h + w * 0.06, y - h]
  const a = [x - w / 2, y]
  const b = [x - w / 2 + lean * sh, y - sh]
  const d = [x + w / 2 + lean * sh, y - sh * 0.9]
  const e = [x + w / 2, y]
  const m0 = [x + w * 0.1, y]
  const m1 = [x + w * 0.1 + lean * sh, y - sh * 0.88]
  const poly = [a, b, tip, d, e]
  const fw = clamp(w * 0.17, 5, 13)
  const lp = o.lp ?? (o.dim ? 0.4 : 0.7)
  k.scribble(poly, { color: col[0], w: fw, p: o.dim ? 0.85 : 1.15, angle: 80 + lean * 30, register: 0 })
  if (!o.dim) k.scribble(poly, { color: col[0], w: fw, p: 1.15, angle: 12, register: 0 })
  k.scribble([m0, m1, tip, d, e], { color: col[1], w: fw * 0.8, p: o.dim ? 0.8 : 1.05, angle: 68, register: 0.1 })
  k.wax([[x - w * 0.3, y - h * 0.1], [x - w * 0.3 + lean * sh * 0.75, y - sh * 0.8]], { color: C.ivory, w: Math.max(2.6, w * 0.06), p: o.dim ? 0.45 : 0.9, hand: 0.2 })
  for (const [p0, p1] of [[a, b], [b, tip], [tip, d], [d, e], [e, a], [m0, m1], [m1, tip], [b, m1], [m1, d]]) k.pen([p0, p1], { ink: 'white', w: 2.2, p: lp, hand: 0.5 })
}

function pedestal(k) {
  const o = { raw: true, ink: 'white', lp: 0.65 }
  for (const [x, h, w, lean, c] of [[-150, 86, 36, -0.34, 1], [152, 96, 38, 0.32, 2], [-108, 56, 26, -0.5, 3], [112, 60, 28, 0.5, 0]]) prism(k, x, 262, h, w, lean, PAL[c])
  part(k, [[-112, TOP + 14], [112, TOP + 14], [86, 188], [132, 264], [-132, 264], [-86, 188]], '#4FB6E0', { ...o, w: 12 })
  k.scribble([[-112, TOP + 14], [-44, TOP + 14], [-34, 188], [-50, 264], [-132, 264], [-86, 188]], { color: '#2E7FC0', w: 10, p: 1, angle: 80, register: 0.2 })
  k.scribble([[40, TOP + 14], [112, TOP + 14], [86, 188], [132, 264], [50, 264], [32, 188]], { color: T.lilac, w: 10, p: 0.9, angle: 60, register: 0.2 })
  for (const pts of [[[-44, TOP + 14], [-34, 188], [-50, 264]], [[40, TOP + 14], [32, 188], [50, 264]], [[-86, 188], [86, 188]]]) k.pen(pts, { ink: 'white', w: 2.2, p: 0.6 })
  part(k, [[-156, TOP - 4], [156, TOP - 4], [134, TOP + 28], [-134, TOP + 28]], T.pale, { ...o, w: 9 })
  k.scribble(ellipse(0, TOP + 4, 120, 7, 16), { color: '#2E7FC0', w: 5, p: 0.9, angle: 2, register: 0.2 })
}

export default {
  id: 'terapagos',
  name: 'The sleeper under the crater',
  when: 'Paldea · the Area Zero Underdepths',
  mood: 'cosmic',
  ma: 0,
  ratio: 6,
  paper: CAVE,
  center: [0, -20],
  alt: 'Deep underground, in a dark cavern full of huge glowing prism crystals, a small blue turtle stands on a crystal pedestal. Its shell is a great round dome of nineteen gem facets in every color, a crown of tiny jewels turns above it, and rainbow light spills up from below.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('cave', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -380, color: '#1A1A44', w: 54, p: 1, len: 400 },
      { y0: -400, y1: -110, color: '#25246A', w: 48, p: 1, len: 360 },
      { y0: -130, y1: 150, color: '#342F88', w: 44, p: 1, len: 340 },
      { y0: 130, y1: 800, color: '#22215A', w: 50, p: 1, len: 360 }
    ])
    BEAMS.forEach((color, i) => {
      const a = -Math.PI + 0.22 + (i / (BEAMS.length - 1)) * (Math.PI - 0.44)
      const pt = (r, d = 0) => [SRC[0] + Math.cos(a + d) * r, SRC[1] + Math.sin(a + d) * r]
      k.wax([pt(170), pt(480, 0.02), pt(800)], { color, w: 50, p: 0.42, hand: 0.6, boil: 0.2 })
      k.wax([pt(190, 0.03), pt(520, 0.04), pt(780, 0.03)], { color, w: 16, p: 0.75, hand: 0.6, boil: 0.2 })
    })
    glow(k, AT[0], AT[1], [{ r: 124, color: C.ivory, p: 1 }, { r: 148, color: T.cyan, p: 0.9 }, { r: 168, color: T.lilac, p: 0.65 }, { r: 196, color: '#4A3A9A', p: 0.5 }], { r0: 122, r1: 196, w: 18, mix: 24, len: 120 })
    ridge(k, [[-820, 216], [-400, 206], [0, 214], [400, 204], [820, 216]], 900, { colors: ['#2E2C74', '#1C1B4C', '#4C48A8'], w: 40, p: 1.1, ps: [1.1, 0.6, 0.25], angle: 4, line: false })
    const R = rng('terapagos-floor')
    for (let i = 0; i < 16; i++) {
      const x = -330 + R() * 600
      const y = 276 + R() * 110
      k.wax([[x, y], [x + 30 + R() * 40, y + 3], [x + 70 + R() * 60, y + (R() - 0.5) * 8]], { color: BEAMS[i % BEAMS.length], w: 4 + R() * 3, p: 0.4 + 0.25 * R(), hand: 1.6 })
    }
    for (const [x, y, h, w, lean, c] of ROCKS) prism(k, x, y, h, w, lean, PAL[c], { dim: Math.abs(h) > 280 })
    pedestal(k)
    S.portal()
    const veil = S.layer('dome', { rho: 1, veil: true, undraw: [0.16, 0.56] })
    for (const f of domeFacets(AT, BR + 3)) {
      veil.scribble(f.poly, { color: f.color, w: 13, p: 1.15, angle: f.angle, register: 0 })
      veil.scribble(f.poly, { color: f.color, w: 11, p: 1.15, angle: f.angle + 78, register: 0 })
      veil.pen(f.poly, { closed: true, ink: 'white', w: 2.4, p: 0.75 })
    }
    veil.wax(arc(AT[0], AT[1], BR * 0.8, 3.5, 4.5, 8), { color: C.ivory, w: 8, p: 0.85 })
    ringRim(S, 'domerim', AT, BR, C.ivory)
    const B = S.puppet('terapagos', {
      rho: 1.02,
      animate: (t, rig) => {
        rig.set('head', { rot: 0.06 * Math.sin(t * 1.1), ty: 1.5 * Math.sin(t * 2.2) })
        rig.set('tail', { rot: 0.16 * Math.sin(t * 2.6) })
      }
    })
    B.rig.bone('turn', { at: [AT[0], AT[1] + 120] })
    B.rig.get('root').at = [AT[0], AT[1] + 120]
    B.rig.bone('head', { at: [AT[0] - 94, AT[1] + 96] })
    B.rig.bone('tail', { at: [AT[0] + 112, AT[1] + 102] })
    terapagos(B.ink, AT, BR, (name, fn) => B.ink.bind(B.rig.rigid(name), fn))
    S.live('stellar', { rho: 1 }, (q, t) => {
      const ring = (front) => {
        for (let i = 0; i < 18; i++) {
          const a = t * 0.5 + (i / 18) * TAU
          if (Math.sin(a) > 0 !== front) continue
          const x = CROWN[0] + Math.cos(a) * 88
          const y = CROWN[1] + Math.sin(a) * 17
          const s = front ? 1 : 0.72
          q.scribble([[x, y - 11 * s], [x + 7 * s, y], [x, y + 11 * s], [x - 7 * s, y]], { color: GEMS[i], w: 4.5, p: 1.15, register: 0, seed: i })
          q.dot(x - 1.5, y - 4 * s, 1.5, { ink: 'white', seed: 20 + i })
        }
      }
      ring(false)
      const g = 0.7 + 0.3 * Math.sin(t * 2.2)
      q.dot(CROWN[0], CROWN[1], 5 + 2 * g, { tool: 'wax', color: C.ivory, p: 1.15, seed: 40 })
      q.pen([[CROWN[0] - 20 * g, CROWN[1]], [CROWN[0] + 20 * g, CROWN[1]]], { ink: 'white', w: 2.4, p: 0.9, hand: 0, seed: 41 })
      q.pen([[CROWN[0], CROWN[1] - 20 * g], [CROWN[0], CROWN[1] + 20 * g]], { ink: 'white', w: 2.4, p: 0.9, hand: 0, seed: 42 })
      ring(true)
      for (let i = 0; i < 26; i++) {
        const F = rng('terapagos-mote', i)
        const u = (t * (0.07 + 0.08 * F()) + F()) % 1
        const a = -Math.PI + 0.2 + F() * (Math.PI - 0.4)
        const r = 180 + u * 380
        q.dot(SRC[0] + Math.cos(a) * r + Math.sin(t * 1.4 + i) * 8, SRC[1] + Math.sin(a) * r, 2.4 + 2.4 * F(), { tool: 'wax', color: i % 3 ? BEAMS[i % BEAMS.length] : C.ivory, p: 1.1 * (1 - u * u), seed: 50 + i })
      }
      twinkles(q, t, TW, 80)
    })
    const fr = S.layer('front', { rho: 1.35 })
    const dark = ['#23225A', '#15163A']
    for (const [x, y, h, w, lean] of [[-720, 700, 330, 170, 0.12], [-560, 720, 250, 120, 0.3], [724, 700, 340, 170, -0.12], [566, 720, 240, 120, -0.3], [-800, 560, 250, 130, -0.1], [800, 560, 250, 130, 0.1]]) prism(fr, x, y, h, w, lean, dark, { lp: 0.3 })
  }
}
