import { C } from '../kit/palette.js'
import { rng, TAU } from '../engine/rng.js'
import { arc, ellipse } from '../engine/geom.js'
import { bands, ridge, cloud, glow, streak, spiral } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim, twinkles } from '../kit/space.js'
import { part, M } from '../kit/mon.js'
import { lugia, L } from '../kit/mon-lugia.js'

const AT = [0, -146]
const BR = 116
const hole = roundHole(AT, BR, 'lugia')
const HZ = 112
const W = [0, 226]
const WR = 250
const SQ = 52 / WR
const LS = 0.9
const STORM = '#2B3350'
const GLOOM = '#45506E'
const HAZE = '#9FB0BE'
const ROCK = '#3A3644'
const TX = -284
const TY = HZ - 26
const GL = [[-150, 150, 9], [150, 144, 9], [-60, 132, 8], [70, 128, 8], [-250, 190, 8], [262, 196, 8], [0, 290, 9], [-180, 262, 7], [190, 268, 7]]

function tower(k) {
  for (let i = 0; i < 4; i++) {
    const hw = 17 - 3 * i
    const y = TY - 26 * i
    part(k, [[TX - hw, y], [TX - hw, y - 18], [TX + hw, y - 18], [TX + hw, y]], '#D5DCE2', { raw: true, w: 5, line: false })
    k.pen([[TX - hw, y], [TX - hw, y - 18]], { ink: 'night', w: 2, p: 0.5, hand: 0.3 })
    k.pen([[TX + hw, y], [TX + hw, y - 18]], { ink: 'night', w: 2, p: 0.5, hand: 0.3 })
    part(k, [[TX - hw - 12, y - 16], [TX - hw - 4, y - 19], [TX - hw + 4, y - 27], [TX + hw - 4, y - 27], [TX + hw + 4, y - 19], [TX + hw + 12, y - 16], [TX + hw + 10, y - 21], [TX - hw - 10, y - 21]], '#3E4A66', { raw: true, w: 4, line: false })
    k.wax([[TX - hw + 4, y - 8], [TX + hw - 4, y - 8]], { color: C.sky, w: 3, p: 1, hand: 0.3 })
  }
  k.wax([[TX, TY - 104], [TX, TY - 128]], { color: '#3E4A66', w: 3.4, p: 1.15, hand: 0.3 })
  k.dot(TX, TY - 116, 4, { tool: 'wax', color: M.gold, p: 1.15 })
}

function island(k, pts, floor) {
  const { top } = ridge(k, pts, floor, { colors: [ROCK, '#4E4A5C', '#26242E'], w: 22, p: 1.1, ps: [1.15, 0.6, 0.5], line: false })
  k.pen(top, { ink: 'white', w: 2.2, p: 0.35 })
  const R = rng('lugia-rock', pts[0][0])
  for (let i = 2; i < top.length - 2; i += 5) k.wax([[top[i][0], top[i][1] + 6], [top[i][0] + (R() - 0.5) * 20, top[i][1] + 40 + R() * 40]], { color: C.slate, w: 6, p: 0.6, hand: 0.8 })
  const a = pts[0][0]
  const b = pts[pts.length - 1][0]
  for (let i = 0; i < 6; i++) k.wax([[a + ((b - a) * i) / 6 - 8, floor + R() * 6], [a + ((b - a) * (i + 0.8)) / 6, floor - 3 + R() * 6]], { color: C.ivory, w: 5, p: 0.9, hand: 0.8 })
}

export default {
  id: 'lugia',
  name: 'The guardian of the sea',
  when: 'Johto · the Whirl Islands',
  mood: 'storm',
  ma: 0,
  ratio: 6,
  center: [0, -20],
  alt: 'A storm is breaking up over a dark sea between rocky islands. Under a round opening in the clouds a great white bird-like dragon with a blue belly and wings like huge hands rises out of a whirlpool. A small silver tower stands on the far shore.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('storm', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -330, color: STORM, w: 54, p: 1, len: 400 },
      { y0: -360, y1: -160, color: GLOOM, w: 46, p: 1, len: 360 },
      { y0: -190, y1: -20, color: '#6A7892', w: 40, p: 1, len: 340 },
      { y0: -40, y1: HZ + 10, color: HAZE, w: 34, p: 1, len: 320 }
    ])
    glow(k, AT[0], AT[1], [{ r: 124, color: C.ivory, p: 1 }, { r: 150, color: C.butter, p: 0.95 }, { r: 184, color: C.sky, p: 0.9 }, { r: 226, color: HAZE, p: 0.6 }], { r0: 122, r1: 228, w: 18, mix: 24, len: 120 })
    const R = rng('lugia-sky')
    for (const dx of [-150, -75, 0, 75, 150]) k.wax([[AT[0] + dx * 0.5, AT[1] + BR + 16], [dx * 1.6, HZ + 60]], { color: C.butter, w: 30, p: 0.32, hand: 0.4 })
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * TAU + 0.1
      if (Math.sin(a) > 0.55) continue
      const r = 236 + R() * 26
      cloud(k, AT[0] + Math.cos(a) * r, AT[1] + Math.sin(a) * r + 14, 66 + R() * 26, { color: i % 2 ? GLOOM : '#5A6682', shade: C.navy, p: 0.95, n: 4 })
    }
    for (let i = 0; i < 12; i++) cloud(k, -790 + (i % 6) * 300 + R() * 80, -330 - Math.floor(i / 6) * 200 - R() * 70, 120 + R() * 60, { color: i % 2 ? STORM : '#3A4460', shade: '#1C2238', p: 0.95, n: 5 })
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) cloud(k, s * (470 + i * 130 + R() * 40), -150 + i * 40 + R() * 40, 100 + R() * 40, { color: i % 2 ? STORM : GLOOM, shade: C.navy, p: 0.95, n: 4 })
    bands(k, -820, 820, [
      { y0: HZ, y1: HZ + 60, color: '#3C7A96', w: 24, p: 1.05, len: 320 },
      { y0: HZ + 50, y1: 340, color: '#1F5676', w: 34, p: 1.05, len: 340 },
      { y0: 310, y1: 800, color: '#173F5E', w: 48, p: 1.05, len: 400 }
    ])
    streak(k, 0, HZ + 22, 260, { color: C.butter, n: 4, h: 6, p: 0.85 })
    for (let i = 0; i < 60; i++) {
      const x = -800 + R() * 1600
      const y = HZ + 14 + R() * R() * 660
      if (Math.hypot((x - W[0]) / WR, (y - W[1]) / 60) < 1.1) continue
      const l = 18 + R() * 30
      k.wax([[x - l, y], [x - l * 0.3, y - 4], [x + l * 0.3, y - 4], [x + l, y]], { color: i % 3 ? C.lagoon : C.ivory, w: 3.4 + R() * 2, p: 0.6 + 0.3 * R(), hand: 0.5 })
    }
    ridge(k, [[-820, HZ - 46], [-640, HZ - 70], [-480, HZ - 40], [-330, HZ - 28], [-240, HZ - 8], [-196, HZ + 2]], HZ + 4, { colors: ['#55688A', '#44567A'], w: 18, p: 1.05, line: false })
    ridge(k, [[214, HZ + 2], [330, HZ - 22], [520, HZ - 60], [820, HZ - 40]], HZ + 4, { colors: ['#55688A', '#44567A'], w: 18, p: 1.05, line: false })
    tower(k)
    island(k, [[-570, 176], [-540, 70], [-500, 24], [-462, 56], [-430, 14], [-392, 74], [-362, 150], [-340, 176]], 180)
    island(k, [[326, 182], [348, 120], [388, 40], [428, -18], [466, 22], [498, -8], [540, 62], [580, 150], [604, 182]], 186)
    island(k, [[-316, 250], [-300, 216], [-280, 200], [-262, 224], [-250, 250]], 252)
    island(k, [[262, 262], [276, 226], [296, 214], [312, 238], [322, 262]], 264)
    k.scribble(ellipse(W[0], W[1], WR, WR * SQ, 34), { color: '#14344E', w: 14, p: 1.1, angle: 0, register: 0.2 })
    k.wax(spiral(W[0], W[1], WR, 3, { inward: true, core: 0.16, squash: SQ }), { color: C.lagoon, w: 7, p: 0.9, hand: 0.8 })
    k.wax(spiral(W[0], W[1], WR - 14, 2.5, { inward: true, core: 0.2, squash: SQ, start: 2.4 }), { color: C.ivory, w: 4, p: 0.9, hand: 0.8 })
    S.portal()
    ringVeil(S, 'gap', AT, BR, [C.sky, C.butter, C.ivory])
    ringRim(S, 'gaprim', AT, BR, C.ivory)
    S.live('whirl', { rho: 1 }, (q, t) => {
      for (let j = 0; j < 4; j++) {
        const r = WR - j * 54
        for (let i = 0; i < 4; i++) {
          const a = t * (0.5 + 0.22 * j) + (i * TAU) / 4 + j * 0.9
          q.wax(arc(W[0], W[1], r, a, a + 0.9, 8, r * SQ), { color: (i + j) % 2 ? C.ivory : C.lagoon, w: 5 - j * 0.5, p: 0.95, hand: 0.3, seed: j * 4 + i })
        }
      }
    })
    const P = (x, y) => [W[0] + x * LS, W[1] + y * LS]
    const B = S.puppet('lugia', {
      rho: 1.02,
      animate: (t, rig) => {
        const f = Math.sin(t * 1.5)
        rig.set('root', { ty: 6 * Math.sin(t * 1.5 - 1.2), rot: 0.015 * Math.sin(t * 0.8) })
        rig.set('wr', { rot: -0.16 * f - 0.04 })
        rig.set('wl', { rot: 0.16 * f + 0.04 })
      }
    })
    B.rig.bone('turn', { at: P(0, -90) })
    B.rig.get('root').at = P(0, -90)
    B.rig.bone('wr', { at: P(36, -104) })
    B.rig.bone('wl', { at: P(-36, -104) })
    B.ink.at({ x: W[0], y: W[1], s: LS }, () => lugia(B.ink, (name, fn) => B.ink.bind(B.rig.rigid(name), fn)))
    S.live('foam', { rho: 1 }, (q, t) => {
      for (let i = 0; i < 9; i++) {
        const x = W[0] - 72 + i * 18
        const u = Math.sin(t * 3 + i * 1.9)
        q.wax([[x - 12, W[1] + 4 + 2 * u], [x, W[1] - 4 - 3 * u], [x + 12, W[1] + 4 - 2 * u]], { color: C.ivory, w: 7, p: 1.1, hand: 0.5, seed: 20 + i })
      }
      for (let i = 0; i < 16; i++) {
        const F = rng('lugia-spray', i)
        const u = (t * (0.35 + 0.3 * F()) + F()) % 1
        const dx = (F() - 0.5) * 190
        q.dot(W[0] + dx * (0.6 + u), W[1] - 90 * Math.sin(u * Math.PI) * (0.5 + F()), 2.2 + F() * 2, { tool: 'wax', color: i % 3 ? C.ivory : C.mist, p: 1.1 - u * 0.6, seed: 40 + i })
      }
      twinkles(q, t, GL, 60)
    })
    S.live('rain', { rho: 1.08 }, (q, t) => {
      const frame = Math.floor(t * 12)
      for (let i = 0; i < 44; i++) {
        const F = rng('lugia-line', i)
        const D = rng('lugia-drop', i, frame)
        const x = (i % 2 ? 1 : -1) * (330 + F() * 450) + (D() - 0.5) * 40
        const y = -560 + D() * 1000
        const len = 24 + 30 * F()
        q.wax([[x + len * 0.3, y - len], [x, y]], { color: F() < 0.6 ? C.mist : C.ivory, w: 2 + F(), p: 0.4 + 0.3 * F(), hand: 0, seed: i, boil: 0 })
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 430], [-740, 372], [-640, 400], [-560, 450], [-430, 620]], 900, { colors: ['#26242E', ROCK], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
    ridge(fr, [[430, 620], [560, 450], [650, 396], [730, 380], [900, 430]], 900, { colors: ['#26242E', ROCK], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
  }
}
