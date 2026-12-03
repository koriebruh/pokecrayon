import { C } from '../kit/palette.js'
import { rng, TAU } from '../engine/rng.js'
import { ellipse, arc } from '../engine/geom.js'
import { bands, ridge, glow, streak, grassLine } from '../kit/paint.js'
import { conifer } from '../kit/plants.js'
import { roundHole, ringVeil, ringRim } from '../kit/space.js'
import { part } from '../kit/mon.js'
import { uxie, mesprit, azelf, L } from '../kit/mon-lakes.js'

const AT = [0, -80]
const BR = 116
const hole = roundHole(AT, BR, 'lakes')
const LAKE = 110
const SHORE = 262
const S1 = 1
const IX = 216
const IY = 230
const TRIO = [[uxie, -186, -164, 0, L.uxie], [azelf, 186, -164, 2.1, L.azelf], [mesprit, 0, 146, 4.2, L.mesprit]]
const bob = (t, ph) => 6 * Math.sin(t * 1.6 + ph)

function pine(k, x, y, h, color = C.pine) {
  k.scribble([[x - h * 0.34, y], [x, y - h], [x + h * 0.34, y]], { color, w: Math.max(3, h * 0.16), p: 1.15, angle: 70, register: 0 })
  k.wax([[x, y - h * 0.9], [x, y + 2]], { color, w: Math.max(3, h * 0.14), p: 1.1, hand: 0.4 })
}

function island(k) {
  k.scribble(ellipse(IX, IY + 12, 100, 11, 14), { color: C.slate, w: 7, p: 0.8, angle: 2, register: 0.2 })
  part(k, [[IX - 90, IY], [IX - 72, IY - 42], [IX - 30, IY - 80], [IX + 20, IY - 72], [IX + 66, IY - 38], [IX + 92, IY]], C.stone, { w: 12, tint: C.slate, tp: 0.5, ink: 'night', lp: 0.6 })
  k.wax([[IX - 66, IY - 46], [IX - 28, IY - 80], [IX + 22, IY - 72], [IX + 60, IY - 42]], { color: C.moss, w: 9, p: 1, hand: 0.8 })
  part(k, [[IX - 24, IY], [IX - 22, IY - 30], [IX - 2, IY - 46], [IX + 18, IY - 30], [IX + 20, IY]], '#2A2630', { raw: true, w: 6, ink: 'night', lp: 0.7 })
  k.dot(IX - 2, IY - 14, 4, { tool: 'wax', color: C.butter, p: 1 })
  pine(k, IX - 46, IY - 60, 40)
  pine(k, IX + 40, IY - 54, 32, C.deep)
  for (const dx of [-70, -30, 34, 76]) k.pen([[IX + dx - 8, IY + 2], [IX + dx + 8, IY + 3]], { ink: 'white', w: 2, p: 0.8 })
}

export default {
  id: 'lakes',
  name: 'The three who gave us a mind',
  when: 'Sinnoh · the three lakes',
  mood: 'holy',
  ma: 0,
  ratio: 6,
  center: [0, -20],
  alt: 'Dawn over a misty mountain lake with a small cave island. Three little gray-blue fairies with two gem-tipped tails each float in a triangle: one with a yellow helmet-like head and closed eyes, one with a blue cone head, one with a pink head with drooping lobes. Threads of light run from the red gems on their foreheads to a great glowing red gem in the middle.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('dawn', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -420, color: '#7F86BE', w: 54, p: 1, len: 400 },
      { y0: -450, y1: -280, color: '#B79AC8', w: 46, p: 1, len: 360 },
      { y0: -310, y1: -150, color: C.rose, w: 40, p: 1, len: 340 },
      { y0: -180, y1: -40, color: C.peach, w: 38, p: 1, len: 320 },
      { y0: -70, y1: LAKE, color: C.butter, w: 34, p: 0.95, len: 300 }
    ])
    for (const [x, y, l] of [[-520, -330, 240], [-330, -250, 160], [440, -300, 220], [600, -200, 180], [-600, -150, 180], [380, -60, 150]]) streak(k, x, y, l, { color: C.ivory, under: C.rose, n: 4, h: 8, p: 0.85 })
    const peaks = [[-820, 40], [-700, -50], [-600, 20], [-480, -100], [-380, 0], [-270, -60], [-150, 30], [0, -10], [150, 30], [270, -74], [380, 10], [500, -110], [620, -10], [720, -56], [820, 30]]
    ridge(k, peaks, LAKE + 10, { colors: ['#9AA9CC', '#B79AC8'], w: 26, p: 1.05, ps: [1.1, 0.45], line: false })
    for (const [x, y] of peaks) {
      if (y > -40) continue
      k.scribble([[x - 36, y + 46], [x - 4, y + 6], [x + 4, y + 6], [x + 36, y + 46], [x + 14, y + 34], [x, y + 48], [x - 16, y + 32]], { color: C.ivory, w: 8, p: 1.15, angle: 60, register: 0 })
      k.pen([[x - 34, y + 44], [x, y + 4], [x + 34, y + 44]], { ink: 'night', w: 2, p: 0.35 })
    }
    ridge(k, [[-820, 92], [-600, 72], [-400, 100], [-200, 84], [0, 104], [200, 80], [420, 100], [640, 72], [820, 92]], LAKE + 6, { colors: [C.dusk, '#4A6A8A'], w: 22, p: 1.05, ps: [1.1, 0.5], line: false })
    const R = rng('lakes-pines')
    for (let i = 0; i < 22; i++) {
      const x = -800 + i * 76 + R() * 30
      if (Math.abs(x) < 150) continue
      pine(k, x, LAKE + 2, 30 + R() * 34, i % 3 ? C.pine : '#3A6A6A')
    }
    glow(k, AT[0], AT[1], [{ r: 126, color: C.ivory, p: 1 }, { r: 150, color: C.butter, p: 0.95 }, { r: 184, color: C.peach, p: 0.55 }], { r0: 122, r1: 188, w: 16, mix: 22, len: 110 })
    bands(k, -820, 820, [
      { y0: LAKE, y1: SHORE + 20, color: C.mist, w: 30, p: 1.05, len: 340 },
      { y0: LAKE + 10, y1: SHORE, color: C.lagoon, w: 13, p: 0.7, len: 200, n: 7 },
      { y0: LAKE + 4, y1: LAKE + 50, color: C.peach, w: 8, p: 0.7, len: 160, n: 2 }
    ])
    for (let i = 0; i < 5; i++) streak(k, (i % 2 ? 14 : -12), LAKE + 96 + i * 11, 150 - i * 16, { color: i % 2 ? C.rose : L.gem, n: 2, h: 6, p: 0.7 })
    for (const [x, y, l] of [[-520, LAKE + 4, 300], [-180, LAKE - 4, 220], [300, LAKE + 6, 320], [640, LAKE - 2, 240], [-380, LAKE + 50, 200], [470, LAKE + 40, 180]]) streak(k, x, y, l, { color: C.ivory, n: 4, h: 9, p: 0.8 })
    island(k)
    for (const [x, y, r] of [[-250, 250, 24], [-210, 256, 14]]) {
      part(k, [[x - r, y], [x - r * 0.6, y - r * 0.8], [x + r * 0.5, y - r * 0.9], [x + r, y]], C.stone, { w: 6, tint: C.slate, ink: 'night', lp: 0.6 })
      k.pen([[x - r - 6, y + 3], [x + r + 6, y + 4]], { ink: 'white', w: 2, p: 0.8 })
    }
    k.scribble(ellipse(0, 236, 60, 6, 14), { color: L.mesprit, w: 5, p: 0.6, angle: 2, register: 0.3 })
    ridge(k, [[-820, SHORE + 6], [-500, SHORE - 8], [-200, SHORE + 4], [100, SHORE - 4], [400, SHORE + 6], [820, SHORE - 6]], 900, { colors: [C.deep, C.pine, C.leaf], w: 38, p: 1.05, ps: [1.1, 0.55, 0.35], line: false })
    grassLine(k, [[-820, SHORE + 6], [-500, SHORE - 8], [-200, SHORE + 4], [100, SHORE - 4], [400, SHORE + 6], [820, SHORE - 6]], { h: 18, colors: [C.leaf, C.deep, C.moss] })
    for (const dy of [70, 150, 250, 370, 500]) grassLine(k, [[-820, SHORE + dy], [-400, SHORE + dy - 10], [0, SHORE + dy + 6], [400, SHORE + dy - 8], [820, SHORE + dy]], { h: 22, density: 0.5, colors: [C.leaf, C.moss, C.pine] })
    for (let i = 0; i < 60; i++) {
      const x = -780 + R() * 1560
      const y = SHORE + 24 + R() * R() * 520
      const r = 4 + R() * 3
      const color = [C.ivory, C.butter, L.mesprit, L.azelf][i % 4]
      for (let j = 0; j < 5; j++) k.dot(x + Math.cos(j * 1.26) * r, y + Math.sin(j * 1.26) * r, r * 0.7, { tool: 'wax', color, p: 1.15 })
      k.dot(x, y, r * 0.5, { tool: 'wax', color: i % 4 === 1 ? C.tangerine : C.marigold, p: 1.15 })
    }
    S.portal()
    const v = ringVeil(S, 'gem', AT, BR, [C.scarlet, '#B81E30', '#E0445A'])
    const hex = (r, a0) => [0, 1, 2, 3, 4, 5].map((i) => [AT[0] + Math.cos(a0 + (i * TAU) / 6) * r, AT[1] + Math.sin(a0 + (i * TAU) / 6) * r])
    const h0 = hex(BR - 4, 0.52)
    const h1 = hex(BR * 0.52, 0.52)
    v.pen([...h1, h1[0]], { ink: 'white', w: 2.6, p: 0.8, hand: 0.5 })
    h0.forEach((p, i) => v.pen([p, h1[i]], { ink: 'white', w: 2.4, p: 0.7, hand: 0.5 }))
    v.scribble([h1[3], h1[4], h1[5]], { color: C.rose, w: 9, p: 0.8, angle: 30, register: 0.2 })
    v.wax(arc(AT[0], AT[1], BR * 0.78, -2.7, -2.0, 8), { color: C.ivory, w: 11, p: 0.95, hand: 0.6 })
    ringRim(S, 'gemrim', AT, BR, C.butter, { ink: 'red' })
    S.live('mist', { rho: 1 }, (q, t) => {
      for (let i = 0; i < 9; i++) {
        const F = rng('lakes-mist', i)
        const x = ((F() * 1700 + t * 14 * (0.4 + F())) % 1700) - 850
        const y = LAKE - 10 + F() * 110
        q.wax([[x - 80, y], [x - 24, y - 6], [x + 30, y - 3], [x + 84, y]], { color: C.ivory, w: 9 + 6 * F(), p: 0.5 + 0.2 * F(), hand: 0.4, seed: 40 + i })
      }
    })
    TRIO.forEach(([draw, x, y, ph], i) => {
      const P = S.puppet(`imp${i}`, {
        rho: 1.03,
        animate: (t, rig) => {
          rig.set('root', { ty: bob(t, ph), rot: 0.05 * Math.sin(t * 1.1 + ph) })
          rig.set('tail', { rot: 0.13 * Math.sin(t * 2.2 + ph) })
        }
      })
      P.rig.bone('turn', { at: [x, y] })
      P.rig.get('root').at = [x, y]
      P.rig.bone('tail', { at: [x, y + 22 * S1] })
      P.ink.at({ x, y, s: S1 }, () => draw(P.ink, (name, fn) => P.ink.bind(P.rig.rigid(name), fn)))
    })
    S.live('light', { rho: 1 }, (q, t) => {
      TRIO.forEach(([, x, y, ph, color], i) => {
        const g = [x, y - 62 * S1 + bob(t, ph)]
        const d = Math.hypot(AT[0] - g[0], AT[1] - g[1])
        const u = [(AT[0] - g[0]) / d, (AT[1] - g[1]) / d]
        const e = [AT[0] - u[0] * (BR + 8), AT[1] - u[1] * (BR + 8)]
        const s = 0.5 + 0.5 * Math.sin(t * 2.4 + ph)
        const w = Math.sin(t * 3 + i) * 5
        const pts = [g, [(g[0] + e[0]) / 2 - u[1] * w, (g[1] + e[1]) / 2 + u[0] * w], e]
        q.wax(pts, { color, w: 5 + 2 * s, p: 0.6 + 0.4 * s, hand: 0.3, seed: i * 3 })
        q.pen(pts, { ink: 'white', w: 2.2, p: 0.6 + 0.4 * s, hand: 0.3, seed: i * 3 + 1 })
        const a = t * 0.7 + (i / 3) * TAU
        q.wax(arc(AT[0], AT[1], BR + 22 + i * 7, a, a + 1.3, 8), { color, w: 6, p: 0.95, hand: 0.3, seed: 10 + i })
      })
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * TAU - t * 0.5
        const r = BR + 30 + 14 * Math.sin(t * 2 + i * 1.9)
        q.dot(AT[0] + Math.cos(a) * r, AT[1] + Math.sin(a) * r, 2.6 + (i % 3), { tool: 'wax', color: [C.ivory, L.gem, C.butter][i % 3], p: 1, seed: 20 + i })
      }
      for (let i = 0; i < 9; i++) {
        const F = rng('lakes-wave', i)
        const x = -480 + F() * 960 + Math.sin(t * 0.6 + i) * 20
        const y = LAKE + 30 + F() * 110
        const s = 0.5 + 0.5 * Math.sin(t * 1.4 + i * 2)
        q.wax([[x - 20, y], [x - 6, y - 3 - 2 * s], [x + 8, y - 3 - 2 * s], [x + 22, y]], { color: C.ivory, w: 3.4, p: 0.4 + 0.6 * s, hand: 0.3, seed: 60 + i })
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 440], [-720, 396], [-560, 450], [-430, 600]], 900, { colors: [C.pine, '#1F3A40'], w: 34, p: 1.1, ps: [1.15, 0.5], line: false })
    ridge(fr, [[430, 600], [560, 450], [720, 396], [900, 440]], 900, { colors: [C.pine, '#1F3A40'], w: 34, p: 1.1, ps: [1.15, 0.5], line: false })
    conifer(fr, -700, 420, 230, { needles: false, line: false })
    conifer(fr, 706, 424, 250, { needles: false, line: false })
  }
}
