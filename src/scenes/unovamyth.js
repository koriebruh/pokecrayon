import { C } from '../kit/palette.js'
import { rng, TAU } from '../engine/rng.js'
import { arc, ellipse } from '../engine/geom.js'
import { bands, ridge, glow, streak, grassLine } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim, twinkles } from '../kit/space.js'
import { part, M } from '../kit/mon.js'
import { bush } from '../kit/plants.js'
import { victini, meloetta, genesect, U } from '../kit/mon-unovamyth.js'

const AT = [0, -120]
const BR = 116
const hole = roundHole(AT, BR, 'unovamyth')
const SEA = 150
const LAWN = 226
const TILT = 0.42
const VIC = { x: -200, y: 266, s: 1.05 }
const MEL = { x: 182, y: 266, s: 1.15 }
const GEN = { x: -212, y: -206, s: 0.92 }
const MOUTH = [MEL.x - 8, MEL.y - 112]
const TW = [[-380, -60, 10], [330, -250, 9], [420, 60, 9], [-430, 90, 8], [120, -290, 8], [-330, -300, 9]]
const beam = (a, r0, r1, half) => [[AT[0] + Math.cos(a) * r0, AT[1] + Math.sin(a) * r0 - 30], [AT[0] + Math.cos(a - half) * r1, AT[1] + Math.sin(a - half) * r1], [AT[0] + Math.cos(a + half) * r1, AT[1] + Math.sin(a + half) * r1], [AT[0] + Math.cos(a) * r0, AT[1] + Math.sin(a) * r0 + 30]]

const edge = (a, b, n = 8) => Array.from({ length: n }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n])

function note(q, x, y, s, color, p, seed, two) {
  q.wax([[x - 5 * s, y + 2.5 * s], [x + 5 * s, y - 2.5 * s]], { color, w: 8 * s, p, hand: 0, seed })
  q.wax([[x + 5 * s, y - 2 * s], [x + 5 * s, y - 28 * s]], { color, w: 2.8, p, hand: 0, seed: seed + 1 })
  if (two) {
    q.wax([[x + 19 * s, y - 2.5 * s], [x + 29 * s, y - 7.5 * s]], { color, w: 8 * s, p, hand: 0, seed: seed + 2 })
    q.wax([[x + 29 * s, y - 7 * s], [x + 29 * s, y - 34 * s]], { color, w: 2.8, p, hand: 0, seed: seed + 3 })
    q.wax([[x + 5 * s, y - 28 * s], [x + 29 * s, y - 34 * s]], { color, w: 5 * s, p, hand: 0, seed: seed + 4 })
  } else q.wax([[x + 5 * s, y - 28 * s], [x + 15 * s, y - 21 * s], [x + 13 * s, y - 12 * s]], { color, w: 3.4, p, hand: 0, seed: seed + 2 })
}

export default {
  id: 'unovamyth',
  name: 'Victory, song and a hunter',
  when: 'Unova · Liberty Garden',
  mood: 'lab',
  ma: 0,
  ratio: 6,
  center: [0, -20],
  alt: 'A red and white lighthouse on a small green island at dusk, its great round lamp lit. On the lawn to the left a small cream rabbit with big orange V-shaped ears waves; on the right a slim singer with wavy green hair sends shining musical shapes into the air. A purple metal insect with a cannon on its back hovers in the lamp beam.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('garden', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -380, color: '#4A6A9C', w: 54, p: 1, len: 400 },
      { y0: -410, y1: -180, color: C.dusk, w: 46, p: 0.95, len: 360 },
      { y0: -210, y1: 0, color: C.sky, w: 40, p: 0.95, len: 340 },
      { y0: -30, y1: 90, color: C.mist, w: 34, p: 0.9, len: 320 },
      { y0: 70, y1: SEA + 10, color: C.peach, w: 26, p: 0.95, len: 300 }
    ])
    for (const [x, y, l] of [[-520, -330, 240], [460, -380, 220], [-420, 50, 200], [480, 20, 220], [520, -160, 160]]) streak(k, x, y, l, { color: C.ivory, under: C.rose, n: 4, h: 8, p: 0.85 })
    for (const a of [Math.PI + TILT, TILT]) {
      k.scribble(beam(a, 120, 760, 0.17), { color: C.butter, w: 26, p: 0.8, angle: (a * 180) / Math.PI, register: 0.2 })
      k.scribble(beam(a, 120, 700, 0.07), { color: C.ivory, w: 16, p: 0.75, angle: (a * 180) / Math.PI + 4, register: 0.2 })
    }
    glow(k, AT[0], AT[1], [{ r: 132, color: C.ivory, p: 1 }, { r: 160, color: C.butter, p: 0.95 }, { r: 200, color: C.marigold, p: 0.5 }], { r0: 126, r1: 200, w: 16, mix: 22, len: 110 })
    bands(k, -820, 820, [
      { y0: SEA, y1: 300, color: C.teal, w: 26, p: 1.05, len: 320 },
      { y0: SEA + 6, y1: 280, color: C.lagoon, w: 9, p: 0.8, len: 160, n: 7 },
      { y0: SEA + 4, y1: SEA + 40, color: C.peach, w: 6, p: 0.8, len: 130, n: 3 }
    ])
    const R = rng('unovamyth-city')
    for (let i = 0; i < 22; i++) {
      const x = 250 + i * 26 + R() * 10
      const h = 18 + R() * 46 * (1 - Math.abs(i - 9) / 16)
      k.scribble([[x, SEA + 2], [x, SEA - h], [x + 18, SEA - h], [x + 18, SEA + 2]], { color: i % 3 ? '#6E7FA8' : C.dusk, w: 8, p: 1, angle: 88, register: 0.1 })
    }
    for (let i = 0; i < 9; i++) k.scribble([[-800 + i * 44, SEA + 2], [-800 + i * 44, SEA - 12 - R() * 22], [-770 + i * 44, SEA - 12 - R() * 22], [-770 + i * 44, SEA + 2]], { color: '#6E7FA8', w: 8, p: 0.9, angle: 88, register: 0.1 })
    const o = { ink: 'night', lp: 0.65, raw: true }
    part(k, [...edge([-100, 30], [100, 30]), ...edge([100, 30], [136, 480]), ...edge([136, 480], [-136, 480]), ...edge([-136, 480], [-100, 30])], C.ivory, { ...o, w: 14, tint: C.mist, tp: 0.45, cover: 0.5 })
    for (const [y0, y1] of [[76, 122], [172, 218]]) {
      const hw = (y) => 100 + (y - 30) * 0.08
      k.scribble([[-hw(y0), y0], [hw(y0), y0], [hw(y1), y1], [-hw(y1), y1]], { color: C.scarlet, w: 11, p: 1.15, angle: 3, register: 0 })
      k.scribble([[-hw(y0), y0], [hw(y0), y0], [hw(y1), y1], [-hw(y1), y1]], { color: C.scarlet, w: 11, p: 1.1, angle: 70, register: 0 })
    }
    k.hatch([[60, 40], [98, 40], [116, 230], [78, 230]], { angle: 60, gap: 7, p: 0.4, w: 2.2, ink: 'night' })
    part(k, [[-12, 166], [-12, 144], [0, 136], [12, 144], [12, 166]], C.navy, { ...o, w: 5 })
    part(k, [[-18, 262], [-18, 228], [0, 214], [18, 228], [18, 262]], C.bark, { ...o, w: 6 })
    part(k, [[-150, 6], [150, 6], [136, 34], [-136, 34]], C.slate, { ...o, w: 8, tint: C.navy, tp: 0.4 })
    for (let i = 0; i <= 12; i++) {
      const x = -150 + i * 25
      if (Math.abs(x) < 112) continue
      k.pen([[x, 6], [x, -28]], { ink: 'night', w: 2.6, p: 0.8, hand: 0.2 })
    }
    for (const s of [-1, 1]) k.wax([[s * 154, -28], [s * 112, -28]], { color: C.navy, w: 5, p: 1.1, hand: 0.2 })
    part(k, [[-112, 8], [-124, -28], [124, -28], [112, 8]], C.navy, { ...o, w: 8 })
    k.ellipse(AT[0], AT[1], BR + 15, BR + 15, { tool: 'wax', color: M.gold, w: 15, p: 1.15, n: 44 })
    k.ellipse(AT[0], AT[1], BR + 15, BR + 15, { tool: 'wax', color: M.gold, w: 11, p: 1.15, n: 44 })
    k.ellipse(AT[0], AT[1], BR + 24, BR + 24, { ink: 'night', w: 2.6, p: 0.7, n: 44 })
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU + 0.26
      k.dot(AT[0] + Math.cos(a) * (BR + 15), AT[1] + Math.sin(a) * (BR + 15), 3.2, { ink: 'sepia' })
    }
    part(k, [[-96, -238], [-40, -292], [40, -292], [96, -238], [60, -232], [0, -244], [-60, -232]], C.scarlet, { ...o, w: 9, tint: '#8E2B24', tp: 0.5, cover: 0.4 })
    k.wax([[0, -292], [0, -312]], { color: C.navy, w: 6, p: 1.15, hand: 0.2 })
    k.scribble(ellipse(0, -318, 8, 8, 10), { color: M.gold, w: 5, p: 1.15, register: 0 })
    ridge(k, [[-820, LAWN + 40], [-520, LAWN + 12], [-240, LAWN], [0, LAWN + 6], [240, LAWN], [520, LAWN + 12], [820, LAWN + 40]], 900, { colors: [C.leaf, C.deep, C.moss], w: 34, p: 1.1, ps: [1.15, 0.5, 0.4], line: false })
    k.scribble([[-22, 258], [22, 258], [60, 420], [140, 800], [-140, 800], [-60, 420]], { color: C.sand, w: 16, p: 1.1, angle: 6, register: 0.3 })
    grassLine(k, [[-800, LAWN + 44], [-520, LAWN + 16], [-240, LAWN + 4], [-130, LAWN + 8]], { colors: [C.leaf, C.deep], h: 14, density: 0.7 })
    grassLine(k, [[130, LAWN + 8], [240, LAWN + 4], [520, LAWN + 16], [800, LAWN + 44]], { colors: [C.leaf, C.deep], h: 14, density: 0.7 })
    const G = rng('unovamyth-flowers')
    for (let i = 0; i < 46; i++) {
      const x = -780 + G() * 1560
      const y = LAWN + 16 + G() * G() * 520
      if (Math.abs(x) < 70 + (y - 258) * 0.2) continue
      k.dot(x, y, 3 + G() * 2.4, { tool: 'wax', color: [C.ivory, C.butter, C.rose][i % 3], p: 1.15 })
    }
    for (const [x, r] of [[-420, 34], [-350, 22], [400, 36], [330, 20]]) bush(k, x, LAWN + 22, r, { colors: [C.deep, C.pine, C.leaf], p: 1.05 })
    for (const c of [VIC, MEL]) k.hatch(ellipse(c.x, c.y + 4, 44, 7, 12), { angle: 6, gap: 5, p: 0.55, w: 2.2, ink: 'night' })
    S.portal()
    ringVeil(S, 'lamp', AT, BR, [C.marigold, C.butter, C.ivory])
    ringRim(S, 'lamprim', AT, BR, C.ivory, { ink: 'sepia' })
    S.live('light', { rho: 1 }, (q, t) => {
      for (const [a0, sd] of [[Math.PI + TILT, 0], [TILT, 10]]) {
        for (let i = 0; i < 5; i++) {
          const a = a0 + (i - 2) * 0.06 + 0.035 * Math.sin(t * 0.8 + i * 1.3)
          const r1 = 420 + 120 * Math.sin(t * 1.1 + i * 2 + sd)
          q.wax([[AT[0] + Math.cos(a) * (BR + 34), AT[1] + Math.sin(a) * (BR + 34)], [AT[0] + Math.cos(a) * r1, AT[1] + Math.sin(a) * r1]], { color: i % 2 ? C.ivory : C.butter, w: 7, p: 0.45 + 0.25 * Math.sin(t * 1.7 + i + sd), hand: 0.2, seed: sd + i })
        }
      }
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * TAU + t * 0.25
        const s = 0.5 + 0.5 * Math.sin(t * 2.4 + i * 2.2)
        q.wax([[AT[0] + Math.cos(a) * (BR + 30), AT[1] + Math.sin(a) * (BR + 30)], [AT[0] + Math.cos(a) * (BR + 38 + 14 * s), AT[1] + Math.sin(a) * (BR + 38 + 14 * s)]], { color: C.butter, w: 5, p: 0.5 + 0.5 * s, hand: 0, seed: 30 + i })
      }
      twinkles(q, t, TW, 50)
      for (let i = 0; i < 8; i++) {
        const W = rng('unovamyth-wave', i)
        const x = (i < 4 ? -700 : 160) + W() * 540 + Math.sin(t * 0.7 + i) * 22
        const y = SEA + 14 + W() * 50
        const u = 0.5 + 0.5 * Math.sin(t * 1.4 + i * 2)
        q.wax([[x - 22, y], [x - 7, y - 4 - 2 * u], [x + 7, y - 4 - 2 * u], [x + 22, y]], { color: C.ivory, w: 4, p: 0.4 + 0.6 * u, hand: 0.3, seed: 70 + i })
      }
    })
    const V = S.puppet('victini', { rho: 1.03, animate: (t, rig) => rig.set('root', { ty: -12 * Math.abs(Math.sin(t * 2.6)), rot: 0.07 * Math.sin(t * 2.6) }) })
    V.rig.bone('turn', { at: [VIC.x, VIC.y] })
    V.rig.get('root').at = [VIC.x, VIC.y]
    V.ink.at(VIC, () => victini(V.ink))
    const P = S.puppet('meloetta', { rho: 1.03, animate: (t, rig) => rig.set('root', { rot: 0.09 * Math.sin(t * 1.6), ty: -3 * Math.abs(Math.sin(t * 1.6)) }) })
    P.rig.bone('turn', { at: [MEL.x, MEL.y] })
    P.rig.get('root').at = [MEL.x, MEL.y]
    P.ink.at(MEL, () => meloetta(P.ink))
    const Q = S.puppet('genesect', { rho: 1.03, animate: (t, rig) => rig.set('root', { ty: 7 * Math.sin(t * 1.9), tx: 5 * Math.sin(t * 0.8), rot: 0.04 * Math.sin(t * 1.9 + 1) }) })
    Q.rig.bone('turn', { at: [GEN.x, GEN.y] })
    Q.rig.get('root').at = [GEN.x, GEN.y]
    Q.ink.at(GEN, () => genesect(Q.ink))
    S.live('song', { rho: 1.03 }, (q, t) => {
      for (let i = 0; i < 7; i++) {
        const A = rng('unovamyth-note', i)
        const u = (t * 0.16 + i / 7) % 1
        const x = MOUTH[0] - 34 + A() * 110 * u + Math.sin(t * 1.6 + i * 2) * 8
        const y = MOUTH[1] - 16 - u * 190
        note(q, x, y, 0.75 + 0.5 * u, [C.teal, C.scarlet, M.gold, U.purple][i % 4], Math.min(1, u * 8) * (1.15 - u * u), 100 + i * 6, i % 3 === 0)
      }
      for (let i = 0; i < 3; i++) {
        const u = (t * 1.2 + i / 3) % 1
        q.wax(arc(MOUTH[0], MOUTH[1], 14 + 22 * u, Math.PI * 0.85, Math.PI * 1.45, 5), { color: C.ivory, w: 3.4, p: 1.1 * (1 - u), hand: 0, seed: 150 + i })
      }
      for (let i = 0; i < 3; i++) {
        const f = 0.5 + 0.5 * Math.sin(t * 11 + i * 2)
        const x = GEN.x + (-22 + i * 16) * GEN.s
        const y = GEN.y + 52 * GEN.s + 7 * Math.sin(t * 1.9)
        q.wax([[x, y], [x - 2, y + 12 + 14 * f]], { color: i % 2 ? C.butter : C.tangerine, w: 5, p: 1.1, hand: 0, seed: 160 + i })
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 440], [-720, 396], [-560, 450], [-430, 620]], 900, { colors: [C.pine, C.deep], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
    ridge(fr, [[430, 620], [560, 450], [720, 396], [900, 440]], 900, { colors: [C.pine, C.deep], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
  }
}
