import { C } from '../kit/palette.js'
import { rng, lerp } from '../engine/rng.js'
import { ellipse } from '../engine/geom.js'
import { bands, ridge, cloud, glow, streak } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim } from '../kit/space.js'
import { cobalion, terrakion, virizion, keldeo, critter, W } from '../kit/mon-swords.js'

const AT = [0, -124]
const BR = 116
const hole = roundHole(AT, BR, 'swords')
const GROUND = 232
const SOOT = '#1C1215'
const SMOKE = '#4A3A44'
const SMOKED = '#2E2430'
const RED = '#B8382A'
const HEROES = [
  [terrakion, { x: -150, y: 236, s: 0.8 }, 0, 7, 0.03],
  [virizion, { x: -195, y: 92, s: 0.62, rot: -0.12 }, 1.1, 12, 0.06],
  [cobalion, { x: 95, y: 150, s: 0.7, rot: -0.08 }, 2.2, 11, 0.05],
  [keldeo, { x: 205, y: 238, s: 0.6 }, 3.3, 9, 0.06]
]
const TREES = [[-720, 30, 0.04], [-590, 22, -0.03], [-476, 28, 0.02], [-372, 18, -0.02], [-282, 14, 0.03], [286, 14, -0.03], [366, 20, 0.02], [468, 26, -0.02], [588, 22, 0.04], [716, 30, -0.03]]
const FIRES = [[-470, 214, 88], [-360, 226, 54], [-290, 60, 40], [-20, 222, 34], [330, 220, 56], [444, 208, 86], [-372, -150, 60], [366, -120, 56], [-590, 40, 70], [588, 10, 70], [52, 230, 26]]
const FLOCK = [[[10, 272, 0, 1], [60, 280, 2, 1.1], [150, 262, 1, 0.9]], [[20, 300, 1, 1.1], [112, 296, 0, 0.9], [200, 286, 2, 1.2], [280, 276, 0, 0.8]]]

export default {
  id: 'swords',
  name: 'The Swords of Justice',
  when: 'Unova · a burning forest',
  mood: 'clash',
  ma: 0,
  ratio: 6,
  paper: '#2A1A1C',
  center: [0, -20],
  alt: 'A forest on fire under a red sun veiled in smoke. Four sworn protectors leap through the flames: a blue stag with golden zigzag horns, a heavy gray-brown bull with dark horns, a slender green one with a pink collar, and a young cream pony with a red mane, a blue tail and one horn. Ahead of them small dark animals run toward safety.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('blaze', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -400, color: SMOKED, w: 54, p: 1, len: 400 },
      { y0: -430, y1: -250, color: '#5A2A30', w: 46, p: 1, len: 360 },
      { y0: -280, y1: -90, color: RED, w: 42, p: 1.05, len: 340 },
      { y0: -120, y1: 60, color: '#DC5A26', w: 40, p: 1.05, len: 320 },
      { y0: 40, y1: GROUND + 10, color: C.tangerine, w: 36, p: 1.05, len: 300 }
    ])
    glow(k, AT[0], AT[1], [{ r: 124, color: C.butter, p: 1 }, { r: 160, color: C.marigold, p: 0.9 }, { r: 210, color: C.tangerine, p: 0.6 }], { r0: 124, r1: 214, w: 18, mix: 30, len: 110 })
    const R = rng('swords-sky')
    for (let i = 0; i < 12; i++) cloud(k, -780 + (i % 6) * 300 + R() * 80, -330 - Math.floor(i / 6) * 180 - R() * 70, 120 + R() * 60, { color: i % 2 ? SMOKE : '#5A4650', shade: SOOT, p: 0.95, n: 5 })
    for (const [x, y, l] of [[-250, -250, 260], [270, -290, 240], [-330, -60, 200], [330, -40, 220], [0, -290, 200]]) streak(k, x, y, l, { color: SMOKE, under: SMOKED, n: 4, h: 9, p: 0.85 })
    ridge(k, [[-820, 120], [-640, 60], [-520, 110], [-400, 70], [-280, 130], [-140, 150], [0, 176], [140, 150], [280, 126], [400, 76], [520, 112], [640, 64], [820, 116]], GROUND + 20, { colors: ['#6A2A24', '#4A1E20'], w: 30, p: 1.05, ps: [1.1, 0.6], line: false })
    for (let i = 0; i < 22; i++) {
      const x = -800 + i * 76 + R() * 30
      if (Math.abs(x) < 150) continue
      const h = 90 + R() * 80
      k.wax([[x, GROUND], [x + (R() - 0.5) * 10, GROUND - h]], { color: '#34181A', w: 7 + R() * 4, p: 1.1, hand: 0.5 })
      k.scribble(ellipse(x, GROUND - h, 24 + R() * 12, 30 + R() * 14, 10), { color: i % 2 ? C.tangerine : RED, w: 12, p: 0.95, register: 0.3 })
    }
    for (const [x, w, lean] of TREES) {
      const top = [x + lean * 1000, -780]
      const trunk = [[x, GROUND + 20], [x + lean * 400, -200], top]
      k.wax(trunk, { color: SOOT, w: w * 1.5, p: 1.15, hand: 0.6 })
      k.wax(trunk, { color: SOOT, w: w, p: 1.15, hand: 0.6 })
      k.wax(trunk.map(([px, py]) => [px - Math.sign(x) * w * 0.7, py]), { color: C.tangerine, w: 4, p: 0.9, hand: 0.6 })
      for (let j = 0; j < 4; j++) {
        const y = 60 - j * 150 - R() * 60
        const bx = x + lean * (GROUND - y)
        const d = (j % 2 ? 1 : -1) * (60 + R() * 60)
        k.wax([[bx, y], [bx + d * 0.6, y - 30], [bx + d, y - 76]], { color: SOOT, w: w * 0.45, p: 1.15, hand: 0.6 })
      }
    }
    ridge(k, [[-820, GROUND + 6], [-500, GROUND - 4], [-200, GROUND + 4], [100, GROUND - 2], [400, GROUND + 4], [820, GROUND - 4]], 900, { colors: ['#D07A44', '#8A4A2C', '#3A2420'], w: 40, p: 1.1, ps: [1.1, 0.3, 0.12], angle: 4, line: false })
    bands(k, -820, 820, [{ y0: 400, y1: 820, color: '#2A1A1C', w: 50, p: 0.9, len: 380 }])
    for (let i = 0; i < 30; i++) {
      const x = -800 + R() * 1600
      const y = 330 + R() * 460
      k.wax([[x, y], [x + 50 + R() * 70, y + (R() - 0.5) * 12]], { color: i % 3 ? '#5A2E22' : C.tangerine, w: 6 + R() * 6, p: 0.7, hand: 1.2 })
    }
    for (const [, P] of HEROES) k.scribble(ellipse(P.x, GROUND + 16, 150 * P.s, 8, 14), { color: '#4A2620', w: 7, p: 1, angle: 2, register: 0.2 })
    S.portal()
    ringVeil(S, 'sun', AT, BR, [RED, C.tangerine, C.marigold])
    ringRim(S, 'sunrim', AT, BR, C.butter)
    HEROES.forEach(([draw, P, ph, hop, rot], i) => {
      const B = S.puppet(`hero${i}`, { rho: 1.03, animate: (t, rig) => rig.set('root', { ty: -hop * Math.abs(Math.sin(t * 2.6 + ph)), tx: 5 * Math.sin(t * 2.6 + ph), rot: rot * Math.sin(t * 2.6 + ph + 0.7) }) })
      B.rig.bone('turn', { at: [P.x, P.y - 70 * P.s] })
      B.rig.get('root').at = [P.x, P.y - 70 * P.s]
      B.ink.at(P, () => draw(B.ink))
    })
    FLOCK.forEach((list, i) => {
      const B = S.puppet(`flock${i}`, { rho: 1.05, animate: (t, rig) => rig.set('root', { ty: -8 * Math.abs(Math.sin(t * 5 + i * 1.5)), tx: 6 * Math.sin(t * 2.5 + i) }) })
      B.rig.bone('turn', { at: [100, 280] })
      B.rig.get('root').at = [100, 280]
      for (const [x, y, kind, s] of list) B.ink.at({ x, y, s }, () => critter(B.ink, kind))
    })
    S.live('fire', { rho: 1 }, (q, t) => {
      FIRES.forEach(([x, y, s], i) => {
        const a = Math.sin(t * 3.1 + i * 1.7)
        const b = Math.sin(t * 4.3 + i * 2.9)
        const h = s * (1 + 0.18 * Math.sin(t * 5 + i))
        const tongue = (dx, k1, color, w, seed) => q.wax([[x + dx, y], [x + dx + a * s * 0.22 - 6, y - h * 0.45 * k1], [x + dx * 0.4 + b * s * 0.3 + 8, y - h * 0.8 * k1], [x + a * s * 0.2 - 10, y - h * 1.15 * k1]], { color, w, p: 1.1, hand: 0.8, seed })
        tongue(-s * 0.2, 0.8, C.scarlet, s * 0.42, i * 5)
        tongue(s * 0.2, 1, C.scarlet, s * 0.4, i * 5 + 1)
        tongue(0, 0.8, C.tangerine, s * 0.34, i * 5 + 2)
        tongue(s * 0.05, 0.55, C.marigold, s * 0.22, i * 5 + 3)
        tongue(0, 0.32, C.butter, s * 0.12, i * 5 + 4)
      })
      for (let i = 0; i < 34; i++) {
        const F = rng('swords-ember', i)
        const u = (t * (0.1 + 0.14 * F()) + F()) % 1
        q.dot(-560 + F() * 1120 + u * 70 + Math.sin(t * 2 + i) * 12, lerp(GROUND - F() * 120, -380, u), 2.4 + F() * 2.6, { tool: 'wax', color: i % 3 ? C.marigold : C.butter, p: 1.1 - u, seed: 70 + i })
      }
      for (let i = 0; i < 5; i++) {
        const F = rng('swords-bird', i)
        const x = ((t * (50 + 30 * F()) + F() * 1200) % 1200) - 600
        const y = -40 + F() * 90 + Math.sin(t + i) * 10 - Math.abs(x) * 0.05
        if (Math.hypot(x - AT[0], y - AT[1]) < BR + 26) continue
        const f = Math.sin(t * 9 + i * 2) * 7
        q.wax([[x - 12, y - 4 + f], [x, y], [x + 12, y - 4 + f]], { color: SOOT, w: 4, p: 1.15, hand: 0.2, seed: 110 + i })
      }
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + 0.2
        const s = 0.55 + 0.45 * Math.sin(t * 2.4 + i * 1.9)
        const P = (r) => [AT[0] + Math.cos(a) * r, AT[1] + Math.sin(a) * r]
        q.wax([P(BR + 14), P(BR + 22 + 26 * s)], { color: i % 2 ? C.butter : C.marigold, w: 5, p: 0.5 + 0.5 * s, hand: 0.2, seed: 120 + i })
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    for (const [x, lean] of [[-640, 0.05], [650, -0.05]]) {
      fr.wax([[x, 900], [x + lean * 500, 0], [x + lean * 1500, -900]], { color: SOOT, w: 80, p: 1.15, hand: 0.6 })
      fr.wax([[x - Math.sign(x) * 36, 900], [x - Math.sign(x) * 36 + lean * 500, 0], [x - Math.sign(x) * 36 + lean * 1500, -900]], { color: RED, w: 7, p: 0.9, hand: 0.6 })
    }
    ridge(fr, [[-900, 440], [-720, 400], [-560, 450], [-430, 600]], 900, { colors: [SOOT, '#3A2420'], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
    ridge(fr, [[430, 600], [560, 450], [720, 400], [900, 440]], 900, { colors: [SOOT, '#3A2420'], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
  }
}
