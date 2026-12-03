import { C } from '../kit/palette.js'
import { rng, TAU } from '../engine/rng.js'
import { ellipse, arc } from '../engine/geom.js'
import { bands, ridge, glow, cloud, sunRays } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim, twinkles } from '../kit/space.js'
import { koko, lele, bulu, fini, cosmoem, T } from '../kit/mon-tapu.js'

const AT = [0, -100]
const BR = 116
const hole = roundHole(AT, BR, 'tapu')
const SEA = 24
const TAPUS = [[koko, -220, -196, 0], [lele, 220, -196, 1.6], [bulu, -198, 150, 3.1], [fini, 198, 150, 4.6]]
const COSMOEM = [0, 160]
const TW = [[-420, 90, 10], [-90, 70, 9], [120, 120, 10], [430, 80, 10], [-330, 210, 9], [-70, 250, 11], [350, 230, 9], [-480, -260, 9], [470, -280, 9]]

function isle(k, x, y, w, h, colors, cap) {
  k.scribble(ellipse(x, y + 2, w * 1.08, Math.max(5, h * 0.09), 16), { color: C.sand, w: 7, p: 1.15, angle: 2, register: 0 })
  ridge(k, [[x - w, y], [x - w * 0.62, y - h * 0.4], [x - w * 0.12, y - h], [x + w * 0.3, y - h * 0.55], [x + w * 0.7, y - h * 0.3], [x + w, y]], y + 2, { colors, w: Math.max(9, h * 0.3), p: 1.1, ps: [1.15, 0.6], line: false })
  k.wax([[x - w * 0.3, y - h * 0.8], [x - w * 0.12, y - h * 1.02], [x + w * 0.1, y - h * 0.78]], { color: cap, w: Math.max(4, h * 0.1), p: 1, hand: 0.5 })
  k.wax([[x - w * 1.1, y + 8], [x, y + 11], [x + w * 1.1, y + 8]], { color: C.ivory, w: 4, p: 0.9, hand: 0.6 })
}

export default {
  id: 'tapu',
  name: 'The four guardians',
  when: 'Alola · the four islands',
  mood: 'holy',
  ma: 0,
  ratio: 6,
  center: [0, -20],
  alt: 'Four island guardians hover over a bright sea with four green islands, each a small black figure inside an open totem shell: a yellow bird mask with an orange crest, a pink butterfly, a red bull with a gold bell, and a purple swordfish. In the middle floats a little round cloud of blue and purple star gas, glowing, with two pale cloud puffs on its head. Below it hangs a small dark-blue starry sphere locked inside golden rings.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('sea', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -400, color: C.sky, w: 54, p: 0.95, len: 400 },
      { y0: -430, y1: -200, color: '#A9D3E6', w: 46, p: 0.95, len: 360 },
      { y0: -230, y1: -70, color: C.mist, w: 40, p: 0.9, len: 340 },
      { y0: -100, y1: SEA + 10, color: C.butter, w: 34, p: 0.8, len: 320 }
    ])
    sunRays(k, AT[0], AT[1], 150, 420, 18, { color: C.ivory, w: 16, p: 0.55 })
    glow(k, AT[0], AT[1], [{ r: 128, color: C.ivory, p: 1 }, { r: 160, color: C.butter, p: 0.9 }, { r: 200, color: '#F9E9B0', p: 0.6 }], { r0: 124, r1: 204, w: 18, mix: 26, len: 110 })
    const R = rng('tapu-sky')
    for (let i = 0; i < 8; i++) cloud(k, -760 + i * 210 + R() * 60, -330 - (i % 2) * 190 - R() * 60, 80 + R() * 50, { color: C.ivory, shade: C.mist, p: 0.95, n: 4 })
    for (const s of [-1, 1]) cloud(k, s * 560, -90 - R() * 40, 90, { color: C.ivory, shade: C.mist, p: 0.95, n: 4 })
    bands(k, -820, 820, [
      { y0: SEA, y1: 140, color: C.lagoon, w: 26, p: 1.05, len: 320 },
      { y0: 120, y1: 330, color: C.teal, w: 34, p: 1.05, len: 340 },
      { y0: 310, y1: 820, color: '#2B6FA8', w: 46, p: 1.05, len: 380 },
      { y0: SEA + 6, y1: 300, color: C.mist, w: 5, p: 0.8, len: 120, n: 9 }
    ])
    for (let i = 0; i < 7; i++) k.wax([[-70 + R() * 40, SEA + 14 + i * 22], [70 - R() * 40, SEA + 16 + i * 22]], { color: i % 2 ? T.gasC : C.butter, w: 7, p: 0.85 - i * 0.07, hand: 0.8 })
    isle(k, -330, SEA + 2, 100, 76, [C.leaf, C.deep], C.butter)
    isle(k, 330, SEA + 2, 100, 88, [C.moss, C.deep], T.pink)
    for (const s of [-1, 1]) for (const [x, y, w, h] of [[640, SEA + 2, 120, 50], [560, 480, 190, 110]]) isle(k, s * x, y, w, h, [C.leaf, C.pine], C.deep)
    isle(k, -214, 300, 150, 52, [C.deep, C.pine], C.ivory)
    isle(k, 214, 300, 150, 48, [C.leaf, C.deep], T.purple)
    for (const [, x, y] of TAPUS) k.scribble(ellipse(x, y > 0 ? 272 : SEA + 44, 60, 6, 12), { color: y > 0 ? C.pine : C.teal, w: 6, p: 0.9, angle: 2, register: 0.2 })
    for (const s of [-1, 1]) {
      for (const [x, y, r] of [[s * 80, -238, 46], [s * 152, -52, 32]]) {
        k.scribble(ellipse(AT[0] + x, y, r, r * 0.86, 16), { color: T.gasC, w: r * 0.4, p: 1.15, angle: 30 * s, register: 0 })
        k.scribble(ellipse(AT[0] + x - 4, y - r * 0.2, r * 0.56, r * 0.46, 14), { color: C.mist, w: r * 0.24, p: 1, angle: -30, register: 0.2 })
        k.wax(arc(AT[0] + x, y, r * 0.98, 0.3, 2.9, 10), { color: T.gasB, w: 6, p: 1.1, hand: 0.5 })
        k.ellipse(AT[0] + x, y, r + 3, r * 0.86 + 3, { ink: 'night', w: 2.2, p: 0.5, n: 24 })
        for (const [dx, dy] of [[-0.3, -0.3], [0.35, 0.1], [-0.1, 0.4]]) k.dot(AT[0] + x + dx * r, y + dy * r, 3, { tool: 'wax', color: C.butter, p: 1.15 })
      }
    }
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU + 0.2
      k.scribble(ellipse(AT[0] + Math.cos(a) * (BR + 10), AT[1] + Math.sin(a) * (BR + 10), 22, 20, 10), { color: i % 2 ? T.gasB : T.gasA, w: 10, p: 1.1, angle: i * 40, register: 0 })
    }
    S.portal()
    const veil = ringVeil(S, 'cosmog', AT, BR, [T.gasC, T.gasA, T.gasB])
    for (const s of [-1, 1]) {
      veil.scribble(ellipse(AT[0] + s * 46, AT[1] + 22, 16, 13, 12), { color: T.gasC, w: 7, p: 1.15, register: 0 })
      veil.wax(arc(AT[0] + s * 34, AT[1] - 12, 12, Math.PI, TAU, 8), { color: C.ivory, w: 6, p: 1.15, hand: 0.3 })
    }
    veil.wax(arc(AT[0], AT[1] + 20, 9, 0.2, Math.PI - 0.2, 6), { color: C.ivory, w: 4.5, p: 1.15, hand: 0.3 })
    for (const [x, y, r] of [[-60, -60, 4], [50, -70, 3.4], [0, -84, 3], [-76, 30, 3], [74, 44, 3.6], [-20, 76, 3.4], [30, 84, 3]]) veil.dot(AT[0] + x, AT[1] + y, r, { tool: 'wax', color: C.butter, p: 1.15 })
    ringRim(S, 'cosmogrim', AT, BR, '#B9A8F0', { ink: 'night' })
    TAPUS.forEach(([draw, x, y, ph], i) => {
      const P = S.puppet(`tapu${i}`, { rho: 1.03, animate: (t, rig) => rig.set('root', { ty: 7 * Math.sin(t * 1.4 + ph), rot: 0.045 * Math.sin(t * 0.9 + ph) }) })
      P.rig.bone('turn', { at: [x, y] })
      P.rig.get('root').at = [x, y]
      P.ink.at({ x, y, s: 0.84 }, () => draw(P.ink))
    })
    const E = S.layer('cosmoem', { rho: 1.03 })
    E.at({ x: COSMOEM[0], y: COSMOEM[1], s: 0.95 }, () => cosmoem(E))
    S.live('light', { rho: 1 }, (q, t) => {
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * TAU + t * (i % 2 ? 0.5 : -0.35)
        const r = BR + 30 + 10 * Math.sin(t * 2 + i * 1.7)
        q.dot(AT[0] + Math.cos(a) * r, AT[1] + Math.sin(a) * r, 2.6 + (i % 3), { tool: 'wax', color: [C.butter, T.gasC, T.gasB][i % 3], p: 1, seed: i })
      }
      for (let i = 0; i < 3; i++) {
        const a = t * 0.7 + (i / 3) * TAU
        q.wax(arc(AT[0], AT[1], BR + 22 + i * 7, a, a + 1, 8), { color: i % 2 ? T.gasC : T.gasB, w: 6, p: 0.9, hand: 0.3, seed: 20 + i })
      }
      TAPUS.forEach(([, x, y, ph], j) => {
        for (let i = 0; i < 4; i++) {
          const u = (t * 0.22 + i / 4 + ph) % 1
          const px = x + (AT[0] - x) * u * 0.62
          const py = y + (AT[1] - y) * u * 0.62 + Math.sin(u * Math.PI) * -18
          q.dot(px, py, 2.4 + 2 * Math.sin(u * Math.PI), { tool: 'wax', color: [T.yellow, T.pink, T.red, T.purple][j], p: Math.sin(u * Math.PI), seed: 30 + j * 4 + i })
        }
      })
      twinkles(q, t, TW, 60)
      for (let i = 0; i < 12; i++) {
        const F = rng('tapu-wave', i)
        const x = -520 + F() * 1040 + Math.sin(t * 0.7 + i) * 26
        const y = SEA + 22 + F() * 250
        const u = 0.5 + 0.5 * Math.sin(t * 1.4 + i * 2)
        q.wax([[x - 24, y], [x - 8, y - 4 - 2 * u], [x + 8, y - 4 - 2 * u], [x + 24, y]], { color: C.ivory, w: 4, p: 0.4 + 0.6 * u, hand: 0.3, seed: 90 + i })
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 440], [-720, 396], [-560, 450], [-430, 620]], 900, { colors: [C.pine, C.deep], w: 34, p: 1.1, ps: [1.1, 0.5], line: false })
    ridge(fr, [[430, 620], [560, 450], [720, 396], [900, 440]], 900, { colors: [C.pine, C.deep], w: 34, p: 1.1, ps: [1.1, 0.5], line: false })
  }
}
