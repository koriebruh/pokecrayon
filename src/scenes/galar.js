import { C } from '../kit/palette.js'
import { rng, TAU } from '../engine/rng.js'
import { arc } from '../engine/geom.js'
import { glow, cloud } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim } from '../kit/space.js'
import { M } from '../kit/mon.js'
import { eternatus, zacian, zamazenta, G } from '../kit/mon-galar.js'

const AT = [0, -56]
const BR = 116
const hole = roundHole(AT, BR, 'galar')
const TOP = 236
const WY = TOP + 52
const WS = 0.78
const STONE = '#4A4658'
const DARK = '#2B2838'

function bolt(q, a, b, F, o) {
  const pts = [a]
  for (let i = 1; i < 6; i++) {
    const u = i / 6
    pts.push([a[0] + (b[0] - a[0]) * u + (F() - 0.5) * 44, a[1] + (b[1] - a[1]) * u + (F() - 0.5) * 44])
  }
  pts.push(b)
  q.wax(pts, { color: o.color, w: 7, p: 0.85, hand: 0, seed: o.seed })
  q.pen(pts, { ink: 'white', w: 2.4, p: 0.9, hand: 0, seed: o.seed + 1 })
}

export default {
  id: 'galar',
  name: 'The Darkest Day',
  when: 'Galar · Hammerlocke',
  mood: 'storm',
  ma: 0,
  ratio: 6,
  paper: '#231624',
  alt: 'Over a stadium tower, under swirling dark red clouds, a huge skeletal dragon coils around a glowing red core. On the tower top a cyan wolf with a golden sword and a red wolf with a golden shield mane face it.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('storm', { rho: 1 })
    glow(k, AT[0], AT[1], [{ r: 130, color: C.tangerine, p: 0.9 }, { r: 175, color: C.scarlet, p: 0.9 }, { r: 260, color: '#A3262C', p: 0.85 }, { r: 380, color: '#7A2030', p: 0.8 }, { r: 560, color: '#4E1B30', p: 0.7 }, { r: 850, color: '#3A1A30', p: 0.6 }, { r: 1150, color: '#2A1428', p: 0.5 }], { r0: 124, r1: 1150, w: 32, mix: 54, len: 200 })
    const R = rng('galar-sky')
    for (let i = 0; i < 26; i++) {
      const r = 260 + R() * 520
      const a = R() * TAU
      const span = 0.5 + R() * 0.7
      k.wax(arc(AT[0], AT[1], r, a, a + span, 10, r * 0.86), { color: i % 3 ? '#2A1428' : '#5A1F2E', w: 22 + R() * 22, p: 0.8, hand: 1.6 })
      if (i % 2) k.wax(arc(AT[0], AT[1], r - 20, a + 0.1, a + span * 0.7, 8, (r - 20) * 0.86), { color: C.tangerine, w: 5, p: 0.6, hand: 1.6 })
    }
    for (const [x, y, sz] of [[-470, -250, 90], [-250, -330, 70], [300, -320, 80], [500, -230, 90], [-560, -60, 70], [560, 40, 70], [-700, -400, 120], [720, -420, 120], [0, -480, 140]]) cloud(k, x, y, sz, { color: '#3A1A30', shade: C.scarlet, p: 0.95, n: 5 })
    const deck = [[-620, TOP + 10], [-560, TOP - 14], [560, TOP - 14], [620, TOP + 10], [620, 900], [-620, 900]]
    k.scribble(deck, { color: STONE, w: 30, p: 1.15, angle: 2, register: 0 })
    k.scribble(deck, { color: DARK, w: 26, p: 0.7, angle: 84, register: 0.3, coverage: 0.7 })
    k.wax([[-570, TOP - 12], [570, TOP - 12]], { color: C.stone, w: 9, p: 0.9, hand: 0.6 })
    for (let i = 0; i < 15; i++) {
      const x = -560 + i * 80
      k.scribble([[x, TOP - 40], [x + 44, TOP - 40], [x + 44, TOP - 10], [x, TOP - 10]], { color: STONE, w: 12, p: 1.15, register: 0 })
      k.pen([[x, TOP - 10], [x, TOP - 40], [x + 44, TOP - 40], [x + 44, TOP - 10]], { ink: 'white', w: 2.2, p: 0.35 })
    }
    for (let i = 0; i < 9; i++) {
      const x = -520 + i * 130
      k.wax([[x, TOP + 130], [x, TOP + 470]], { color: DARK, w: 16, p: 0.9, hand: 0.5 })
      k.scribble([[x + 30, TOP + 108], [x + 80, TOP + 108], [x + 80, TOP + 178], [x + 30, TOP + 178]], { color: C.marigold, w: 10, p: 0.8, register: 0.3 })
    }
    // the tower top is a floor the wolves stand on, its front edge at TOP + 84
    k.scribble([[-620, TOP - 8], [620, TOP - 8], [620, TOP + 82], [-620, TOP + 82]], { color: '#6A6578', w: 22, p: 0.95, angle: 3, register: 0.2 })
    for (let i = -6; i <= 6; i++) k.wax([[i * 96, TOP - 4], [i * 118, TOP + 82]], { color: DARK, w: 3.4, p: 0.7, hand: 0.5 })
    k.wax([[-620, TOP + 84], [0, TOP + 86], [620, TOP + 84]], { color: C.stone, w: 7, p: 0.9, hand: 0.6 })
    k.wax([[-620, TOP + 94], [620, TOP + 94]], { color: DARK, w: 8, p: 0.9, hand: 0.6 })
    k.scribble([[-60, TOP - 12], [-36, TOP - 70], [36, TOP - 70], [60, TOP - 12]], { color: STONE, w: 12, p: 1.15, register: 0 })
    k.pen([[-60, TOP - 12], [-36, TOP - 70], [36, TOP - 70], [60, TOP - 12]], { ink: 'white', w: 2.4, p: 0.5 })
    k.wax([[-30, TOP - 74], [30, TOP - 74]], { color: M.gold, w: 8, p: 1.1, hand: 0.4 })
    k.wax([[0, TOP - 78], [0, AT[1] + BR + 30]], { color: G.core, w: 9, p: 0.9, hand: 1.2 })
    k.wax([[0, TOP - 78], [0, AT[1] + BR + 30]], { color: C.ivory, w: 3, p: 0.9, hand: 1.2 })
    for (const x of [-700, 700]) {
      k.scribble([[x - 50, 900], [x - 50, 40], [x, -40], [x + 50, 40], [x + 50, 900]], { color: DARK, w: 26, p: 1.1, angle: 80, register: 0.2 })
      k.wax([[x - 20, 100], [x - 20, 180]], { color: C.marigold, w: 8, p: 0.8 })
    }
    S.portal()
    ringVeil(S, 'core', AT, BR, ['#5A1F2E', C.scarlet, G.hot])
    ringRim(S, 'corerim', AT, BR, G.hot)
    const E = S.puppet('eternatus', { rho: 1, animate: (t, rig) => rig.set('root', { ty: 5 * Math.sin(t * 0.8), rot: 0.02 * Math.sin(t * 0.5) }) })
    E.rig.bone('turn', { at: AT })
    E.rig.get('root').at = AT
    E.ink.at({ x: AT[0], y: AT[1] }, () => eternatus(E.ink, BR))
    const Z = S.puppet('zacian', { rho: 1.04, animate: (t, rig) => rig.set('root', { ty: 3 * Math.sin(t * 1.3), rot: 0.015 * Math.sin(t * 0.9) }) })
    Z.rig.bone('turn', { at: [-168, WY] })
    Z.rig.get('root').at = [-168, WY]
    Z.ink.at({ x: -168, y: WY, s: WS }, () => zacian(Z.ink))
    const A = S.puppet('zamazenta', { rho: 1.04, animate: (t, rig) => rig.set('root', { ty: 3 * Math.sin(t * 1.3 + 2), rot: 0.015 * Math.sin(t * 0.9 + 1) }) })
    A.rig.bone('turn', { at: [168, WY] })
    A.rig.get('root').at = [168, WY]
    A.ink.at({ x: 168, y: WY, s: WS, flip: true }, () => zamazenta(A.ink))
    S.live('darkest', { rho: 1 }, (q, t) => {
      const n = Math.floor(t * 5)
      for (let j = 0; j < 2; j++) {
        if ((n + j * 2) % 4 === 3) continue
        const F = rng('galar-bolt', n, j)
        const a = F() * TAU
        const r = 420 + F() * 200
        bolt(q, [AT[0] + Math.cos(a) * (BR + 70), AT[1] + Math.sin(a) * (BR + 70)], [AT[0] + Math.cos(a + 0.3) * r, AT[1] + Math.sin(a + 0.3) * r * 0.8], F, { color: j ? G.hot : C.scarlet, seed: j * 10 })
      }
      for (let i = 0; i < 14; i++) {
        const F = rng('galar-arc', i)
        const r = 300 + F() * 420
        const a = F() * TAU + t * (0.12 + 0.1 * F()) * (i % 2 ? 1 : -1)
        q.wax(arc(AT[0], AT[1], r, a, a + 0.35 + 0.3 * F(), 8, r * 0.86), { color: i % 3 ? C.scarlet : G.hot, w: 6 + 6 * F(), p: 0.55, hand: 0.8, seed: 40 + i })
      }
      const u = 0.5 + 0.5 * Math.sin(t * 2.4)
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * TAU + t * 0.6
        const r = BR + 14 + 10 * u + 4 * Math.sin(i * 2.3)
        q.dot(AT[0] + Math.cos(a) * r, AT[1] + Math.sin(a) * r, 3 + (i % 3), { tool: 'wax', color: i % 2 ? G.hot : C.ivory, p: 0.5 + 0.5 * u, seed: 80 + i })
      }
      for (let i = 0; i < 16; i++) {
        const F = rng('galar-ember', i)
        const v = (t * (0.15 + 0.15 * F()) + F()) % 1
        q.dot(-520 + F() * 1040 + Math.sin(t + i) * 12, TOP - 20 - v * 380, 2.4 + F() * 2, { tool: 'wax', color: i % 2 ? G.hot : C.tangerine, p: 1 - v, seed: 120 + i })
      }
    })
  }
}
