import { C } from '../kit/palette.js'
import { rng, TAU } from '../engine/rng.js'
import { ellipse, arc } from '../engine/geom.js'
import { bands, ridge, glow, streak } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim, stars, twinkles, NIGHT } from '../kit/space.js'
import { part, M } from '../kit/mon.js'
import { solgaleo, lunala, lunalaWing, A } from '../kit/mon-alola.js'

const AT = [0, -110]
const BR = 116
const hole = roundHole(AT, BR, 'alola')
const SEA = 150
const SAND = 236
const SOL = { x: -344, y: 270, s: 0.98 }
const LUN = { x: 358, y: -44, s: 0.6 }
const TW = [[150, -280, 12], [300, -250, 10], [470, -290, 12], [520, -160, 9], [180, 60, 9], [500, 90, 11], [250, -200, 8], [420, 110, 8]]

function palm(k, x, y, h, lean, dark) {
  const top = [x + lean * h, y - h]
  const trunk = [[x, y], [x + lean * h * 0.2, y - h * 0.4], [x + lean * h * 0.62, y - h * 0.78], top]
  k.wax(trunk, { color: dark ? '#2A2630' : C.bark, w: 15, p: 1.15, hand: 0.6 })
  k.wax(trunk.map(([px, py]) => [px - 3, py]), { color: dark ? '#4A4458' : C.umber, w: 6, p: 0.8, hand: 0.6 })
  for (let i = 1; i < 8; i++) {
    const u = i / 8
    const px = x + lean * h * u * u
    k.pen([[px - 8, y - h * u], [px + 8, y - h * u - 3]], { color: dark ? '#6A6480' : '#2A2630', body: 0.7, w: 2, p: 0.5 })
  }
  k.sway({ root: top, height: h * 0.5, amp: 5 }, () => {
    const R = rng('palm', x, y)
    for (let i = 0; i < 8; i++) {
      const a = Math.PI + 0.25 + (i / 7) * (Math.PI - 0.5) + (R() - 0.5) * 0.2
      const L = h * (0.4 + 0.12 * R())
      const pts = [top, [top[0] + Math.cos(a) * L * 0.5, top[1] + Math.sin(a) * L * 0.5 - 6], [top[0] + Math.cos(a) * L * 0.9, top[1] + Math.sin(a) * L * 0.6 + L * 0.2], [top[0] + Math.cos(a) * L, top[1] + Math.sin(a) * L * 0.4 + L * 0.5]]
      k.wax(pts, { color: dark ? (i % 2 ? '#1F4A4A' : C.pine) : i % 2 ? C.deep : C.pine, w: 13, p: 1.15, hand: 0.8 })
      k.wax(pts.slice(0, 3).map(([px, py]) => [px, py - 4]), { color: dark ? C.teal : C.leaf, w: 4.5, p: 0.9, hand: 0.8 })
    }
    for (const dx of [-8, 6, 0]) k.scribble(ellipse(top[0] + dx, top[1] + 10 + Math.abs(dx) * 0.4, 7, 7, 10), { color: dark ? '#2A2630' : C.bark, w: 5, p: 1.15, register: 0 })
  })
}

function tier(k, hw0, hw1, y0, y1) {
  part(k, [[-hw0, y0], [hw0, y0], [hw1, y1], [-hw1, y1]], C.stone, { raw: true, w: 12, tint: C.ivory, tp: 0.45, ink: 'night', lp: 0.6 })
  k.scribble([[0, y0], [hw0, y0], [hw1, y1], [0, y1]], { color: C.slate, w: 9, p: 0.6, angle: 4, register: 0.2 })
}

function pillar(k, x, y, h, dark) {
  part(k, [[x - 14, y], [x - 11, y - h], [x + 11, y - h], [x + 14, y]], dark ? C.slate : C.stone, { raw: true, w: 8, tint: dark ? C.dusk : C.ivory, tp: 0.5, ink: 'night', lp: 0.6 })
  part(k, [[x - 18, y - h], [x - 14, y - h - 14], [x + 14, y - h - 14], [x + 18, y - h]], M.gold, { raw: true, w: 5, ink: 'night', lp: 0.6 })
  for (const u of [0.3, 0.6]) k.pen([[x - 12, y - h * u], [x + 12, y - h * u]], { ink: 'night', w: 2, p: 0.45 })
}

function jelly(q, x, y, s, p, t, seed) {
  q.wax(arc(x, y, 13 * s, Math.PI, TAU, 8, 12 * s), { color: C.ivory, w: 7 * s, p: p * 1.1, hand: 0.3, seed })
  q.wax(arc(x, y - 2 * s, 7 * s, Math.PI, TAU, 6, 6 * s), { color: A.cyan, w: 4 * s, p, hand: 0.3, seed: seed + 1 })
  for (let j = 0; j < 4; j++) {
    const tx = x + (j - 1.5) * 7 * s
    const w = Math.sin(t * 3 + j + seed) * 4 * s
    q.wax([[tx, y + 2 * s], [tx + w, y + 13 * s], [tx - w, y + 24 * s]], { color: j % 2 ? C.mist : C.ivory, w: 2.6, p, hand: 0.2, seed: seed + 2 + j })
  }
}

export default {
  id: 'alola',
  name: 'The hole in the sky',
  when: 'Alola · Altar of the Sunne and Moone',
  mood: 'cosmic',
  ma: 0,
  ratio: 6,
  paper: NIGHT,
  center: [0, -20],
  alt: 'A stone altar on a tropical island with palm trees. The sky is split: a sunset on the left, where a white lion with a mane of sun rays stands, and a starry night on the right, where a dark blue bat with golden crescent wings hangs in the air. Between them a glowing hole has been torn in the sky and tiny jellyfish creatures drift out of it.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('isle', { rho: 1 })
    bands(k, -820, 10, [
      { y0: -800, y1: -400, color: '#5A3A7A', w: 54, p: 1, len: 380 },
      { y0: -430, y1: -220, color: M.magenta, w: 46, p: 1, len: 340 },
      { y0: -250, y1: -30, color: C.rose, w: 40, p: 1.05, len: 320 },
      { y0: -60, y1: SEA + 10, color: C.peach, w: 34, p: 1.05, len: 300 },
      { y0: 90, y1: SEA, color: C.butter, w: 20, p: 0.9, len: 260, n: 3 }
    ])
    bands(k, -10, 820, [
      { y0: -800, y1: -300, color: '#1B2444', w: 54, p: 0.9, len: 380 },
      { y0: -330, y1: -40, color: C.navy, w: 46, p: 0.95, len: 340 },
      { y0: -70, y1: SEA + 10, color: '#3A4A80', w: 34, p: 0.95, len: 300 }
    ])
    for (const [x, y, l] of [[-560, -300, 220], [-300, -220, 180], [-620, -90, 200], [-240, 40, 150]]) streak(k, x, y, l, { color: C.butter, under: M.magenta, n: 4, h: 7, p: 0.85 })
    k.scribble(arc(-560, SEA, 54, Math.PI, TAU, 14), { color: C.ivory, w: 12, p: 1.15, angle: 0, register: 0 })
    k.scribble(arc(-560, SEA, 54, Math.PI, TAU, 14), { color: C.butter, w: 10, p: 0.7, angle: 60, register: 0.2 })
    stars(k, 'alola', 150, { r: 3, skip: (x, y) => x < 40 || y > SEA - 16 || Math.hypot(x - AT[0], y - AT[1]) < 250 })
    glow(k, AT[0], AT[1], [{ r: 128, color: C.ivory, p: 1 }, { r: 152, color: A.cyan, p: 0.95 }, { r: 190, color: A.violet, p: 0.9 }, { r: 236, color: '#4A3A9A', p: 0.6 }], { r0: 122, r1: 236, w: 18, mix: 24, len: 120 })
    const R = rng('alola-rip')
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * TAU + R() * 0.3
      const r1 = 190 + R() * 90
      const P = (r, d) => [AT[0] + Math.cos(a + d) * r, AT[1] + Math.sin(a + d) * r]
      const pts = [P(122, 0), P(150, 0.06), P(170, -0.05), P(r1 * 0.9, 0.05), P(r1, 0)]
      k.wax(pts, { color: i % 2 ? A.cyan : C.ivory, w: 5, p: 0.9, hand: 0.4 })
      k.pen(pts, { ink: 'white', w: 2.2, p: 0.85, hand: 0.4 })
    }
    bands(k, -820, 10, [
      { y0: SEA, y1: SAND + 30, color: C.teal, w: 26, p: 1.05, len: 320 },
      { y0: SEA + 4, y1: SAND, color: C.peach, w: 7, p: 0.9, len: 130, n: 6 }
    ])
    bands(k, -10, 820, [
      { y0: SEA, y1: SAND + 30, color: '#24407A', w: 26, p: 1.05, len: 320 },
      { y0: SEA + 4, y1: SAND, color: C.mist, w: 5, p: 0.7, len: 110, n: 5 }
    ])
    ridge(k, [[-820, 170], [-740, 120], [-650, 150], [-590, 176]], SAND, { colors: [M.magenta, '#5A3A7A'], w: 20, p: 0.9, line: false })
    ridge(k, [[600, 178], [680, 130], [760, 110], [820, 150]], SAND, { colors: [C.navy, '#1B2444'], w: 20, p: 1, line: false })
    ridge(k, [[-820, SAND + 14], [-500, SAND - 6], [-200, SAND], [10, SAND - 2]], 900, { colors: [C.sand, C.peach, C.clay], w: 40, p: 1.05, ps: [1.1, 0.6, 0.3], line: false })
    ridge(k, [[-10, SAND - 2], [200, SAND], [500, SAND - 6], [820, SAND + 14]], 900, { colors: ['#8C8FA8', C.dusk, C.navy], w: 40, p: 1.05, ps: [1.1, 0.6, 0.4], line: false })
    palm(k, -500, SAND + 6, 250, 0.12, false)
    palm(k, -610, SAND + 20, 200, -0.16, false)
    palm(k, 520, SAND + 6, 210, -0.14, true)
    palm(k, 640, SAND + 20, 250, 0.1, true)
    for (const [x, d] of [[-196, false], [-128, false], [128, true], [196, true]]) pillar(k, x, SAND + 4, Math.abs(x) > 150 ? 96 : 132, d)
    tier(k, 236, 216, SAND + 34, SAND + 8)
    tier(k, 176, 158, SAND + 8, SAND - 18)
    tier(k, 112, 98, SAND - 18, SAND - 42)
    k.scribble(ellipse(0, SAND - 40, 60, 7, 14), { color: A.cyan, w: 5, p: 1, register: 0.2 })
    k.wax([[0, SAND - 44], [0, AT[1] + BR + 10]], { color: A.cyan, w: 26, p: 0.4, hand: 0.5 })
    k.wax([[0, SAND - 44], [0, AT[1] + BR + 10]], { color: C.ivory, w: 8, p: 0.6, hand: 0.5 })
    S.portal()
    ringVeil(S, 'hole', AT, BR, [A.violet, A.cyan, C.ivory])
    ringRim(S, 'holerim', AT, BR, C.ivory)
    const SP = S.puppet('solgaleo', { rho: 1.04, animate: (t, rig) => rig.set('root', { ty: 2.4 * Math.sin(t * 1.2), rot: 0.012 * Math.sin(t * 0.8) }) })
    SP.rig.bone('turn', { at: [SOL.x, SOL.y] })
    SP.rig.get('root').at = [SOL.x, SOL.y]
    SP.ink.hatch(ellipse(SOL.x, SOL.y + 2, 130, 12, 16), { angle: 8, gap: 5, p: 0.5, w: 2.2, ink: 'night' })
    SP.ink.at(SOL, () => solgaleo(SP.ink))
    const bob = (t) => 9 * Math.sin(t * 1.1 + 1)
    for (const s of [-1, 1]) {
      const W = S.puppet(s < 0 ? 'lwl' : 'lwr', { rho: 1.04, animate: (t, rig) => rig.set('root', { ty: bob(t), rot: s * 0.07 * Math.sin(t * 1.1 + 1.6) }) })
      const sh = [LUN.x + s * 18 * LUN.s, LUN.y - 40 * LUN.s]
      W.rig.bone('turn', { at: sh })
      W.rig.get('root').at = sh
      W.ink.at(LUN, () => lunalaWing(W.ink, s))
    }
    const LP = S.puppet('lunala', { rho: 1.04, animate: (t, rig) => rig.set('root', { ty: bob(t) }) })
    LP.rig.bone('turn', { at: [LUN.x, LUN.y] })
    LP.rig.get('root').at = [LUN.x, LUN.y]
    LP.ink.at(LUN, () => lunala(LP.ink))
    S.live('ultra', { rho: 1 }, (q, t) => {
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * TAU + t * (i % 2 ? 0.7 : -0.5)
        const r = BR + 18 + 12 * Math.sin(t * 2.2 + i * 1.7)
        q.dot(AT[0] + Math.cos(a) * r, AT[1] + Math.sin(a) * r, 3 + (i % 3), { tool: 'wax', color: [C.ivory, A.cyan, A.lilac][i % 3], p: 1, seed: i })
      }
      for (let i = 0; i < 3; i++) {
        const a = t * 0.9 + (i / 3) * TAU
        q.wax(arc(AT[0], AT[1], BR + 30 + i * 8, a, a + 1.1, 8), { color: i % 2 ? A.lilac : A.cyan, w: 6, p: 0.9, hand: 0.3, seed: 20 + i })
      }
      twinkles(q, t, TW, 30)
      for (let i = 0; i < 8; i++) {
        const F = rng('alola-wave', i)
        const x = -520 + F() * 1040 + Math.sin(t * 0.7 + i) * 26
        const y = SEA + 10 + F() * 66
        const u = 0.5 + 0.5 * Math.sin(t * 1.4 + i * 2)
        q.wax([[x - 24, y], [x - 8, y - 4 - 2 * u], [x + 8, y - 4 - 2 * u], [x + 24, y]], { color: C.ivory, w: 4, p: 0.4 + 0.6 * u, hand: 0.3, seed: 50 + i })
      }
      for (let i = 0; i < 5; i++) {
        const F = rng('alola-ub', i)
        const u = (t * 0.045 + i / 5) % 1
        const a = [-2.75, -0.4, 3.05, -1.2, -1.95][i]
        const r = BR + 10 + 330 * u
        jelly(q, AT[0] + Math.cos(a) * r + Math.sin(t * 0.8 + i) * 10, AT[1] + Math.sin(a) * r * 0.75 + Math.sin(t * 1.3 + i) * 5, 0.8 + 0.5 * F() + 0.4 * u, Math.min(1, u * 6) * (1 - u * u), t, 60 + i * 8)
      }
      for (let i = 0; i < 7; i++) {
        const u = (t * 0.3 + i / 7) % 1
        q.dot(Math.sin(t * 2 + i * 2.4) * 10, SAND - 46 - u * (SAND - 46 - AT[1] - BR), 3, { tool: 'wax', color: i % 2 ? C.ivory : A.cyan, p: 1 - u * 0.5, seed: 110 + i })
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 440], [-720, 400], [-560, 450], [-430, 600]], 900, { colors: [C.pine, C.deep], w: 34, p: 1.1, ps: [1.1, 0.5], line: false })
    ridge(fr, [[430, 600], [560, 450], [720, 400], [900, 440]], 900, { colors: ['#1F3A40', C.pine], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
  }
}
