import { C } from '../kit/palette.js'
import { rng, TAU } from '../engine/rng.js'
import { ellipse, arc } from '../engine/geom.js'
import { bands, ridge, glow } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim, twinkles } from '../kit/space.js'
import { part, M } from '../kit/mon.js'
import { diancie, hoopa, volcanion, gem, K } from '../kit/mon-kalosmyth.js'

const AT = [0, -110]
const BR = 116
const hole = roundHole(AT, BR, 'kalosmyth')
const PAPER = '#221C30'
const WALL = '#17121F'
const FLOOR = 240
const DI = { x: -224, y: 220, s: 0.95 }
const HO = { x: 0, y: 150, s: 0.95 }
const VO = { x: 210, y: 260, s: 0.72 }
const VENT = [VO.x, VO.y - 312 * VO.s]
const TW = [[-470, 60, 12], [-400, -40, 9], [-150, 160, 8], [130, 60, 8], [480, 40, 12], [-250, -260, 10], [250, -250, 10], [430, -230, 9], [-224, -50, 9], [-520, 190, 8]]

function crystal(k, x, y, h, w, lean, dim) {
  const sx = lean * h * 0.78
  const tip = [x + lean * h, y - h]
  part(k, [[x - w / 2, y], [x - w / 2 + sx, y - h * 0.78], tip, [x + w / 2 + sx, y - h * 0.78], [x + w / 2, y]], dim ? K.dim : K.pink, { raw: true, w: Math.max(5, w * 0.3), ink: 'white', lp: dim ? 0.3 : 0.6 })
  k.scribble([[x, y], [x + sx, y - h * 0.78], tip, [x + w / 2 + sx, y - h * 0.78], [x + w / 2, y]], { color: dim ? '#5E3466' : K.hot, w: Math.max(4, w * 0.22), p: 0.85, angle: 70, register: 0.2 })
  k.wax([[x - w * 0.25, y - h * 0.08], [x - w * 0.25 + lean * h * 0.7, y - h * 0.72]], { color: K.pale, w: Math.max(3, w * 0.14), p: dim ? 0.4 : 0.95, hand: 0.3 })
  k.pen([[x, y], [x + sx, y - h * 0.78], tip], { ink: 'white', w: 2, p: dim ? 0.25 : 0.5 })
}

function cluster(k, x, y, s, dim, n = 5) {
  const R = rng('kalosmyth-cl', x, y)
  const order = [0, n - 1, 1, n - 2, 2, 3, 4].filter((i) => i < n).slice(0, n)
  for (const i of order) {
    const u = n > 1 ? i / (n - 1) - 0.5 : 0
    const h = s * (1 - Math.abs(u) * 1.1) * (0.8 + 0.3 * R())
    crystal(k, x + u * Math.abs(s) * 0.7, y, h, Math.abs(s) * (0.2 + 0.08 * R()), u * 0.9 * Math.sign(s) * Math.sign(s), dim)
  }
}

export default {
  id: 'kalosmyth',
  name: 'A princess, a thief and steam',
  when: 'Kalos · a crystal cavern',
  mood: 'cosmic',
  ma: 0,
  ratio: 6,
  paper: PAPER,
  center: [0, -20],
  alt: 'A dark cavern full of glowing pink diamonds. A small pink imp with horns and gold bangles floats under a huge gold ring that opens like a doorway. On the left a princess with a pink diamond crown and a white gown hovers on a gray rock, and on the right a red-brown beast with a blue and yellow cannon ring on its back puffs steam.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('cave', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -330, color: '#2A2140', w: 56, p: 1, len: 400 },
      { y0: -360, y1: -60, color: '#3B2E5C', w: 48, p: 1, len: 360 },
      { y0: -90, y1: FLOOR + 20, color: '#4C3A70', w: 42, p: 1, len: 340 },
      { y0: -300, y1: FLOOR, color: '#6A4A86', w: 14, p: 0.5, len: 200, n: 8 }
    ])
    glow(k, AT[0], AT[1], [{ r: 136, color: K.pale, p: 0.9 }, { r: 170, color: K.pink, p: 0.8 }, { r: 196, color: K.hot, p: 0.5 }, { r: 222, color: '#6A4A86', p: 0.5 }], { r0: 140, r1: 222, w: 18, mix: 28, len: 120 })
    for (const s of [-1, 1]) {
      k.scribble([[s * 560, -820], [s * 840, -820], [s * 840, 820], [s * 600, 820], [s * 640, 300], [s * 590, 60], [s * 650, -200], [s * 600, -420]], { color: WALL, w: 30, p: 1.1, angle: 80, register: 0.3 })
      k.scribble([[s * 560, -820], [s * 840, -820], [s * 840, 820], [s * 600, 820], [s * 640, 300], [s * 590, 60], [s * 650, -200], [s * 600, -420]], { color: '#2A2140', w: 22, p: 0.6, angle: 20, register: 0.4, coverage: 0.6 })
    }
    k.scribble([[-840, -820], [840, -820], [840, -470], [520, -400], [300, -450], [80, -400], [-160, -440], [-400, -390], [-620, -450], [-840, -420]], { color: WALL, w: 30, p: 1.1, angle: 6, register: 0.3 })
    for (const [x, y, s] of [[-700, -400, -260], [660, -410, -280], [0, -420, -90], [-700, 330, 300], [700, 340, 320]]) cluster(k, x, y, s, true)
    for (const [x, y, s] of [[-420, -400, -190], [-200, -430, -150], [230, -430, -160], [440, -400, -200]]) cluster(k, x, y, s, false)
    for (const [x, y, s, d] of [[-560, FLOOR + 6, 260, true], [560, FLOOR + 6, 280, true], [-150, FLOOR + 4, 100, true], [150, FLOOR + 4, 90, true]]) cluster(k, x, y, s, d)
    cluster(k, -452, FLOOR + 14, 230, false)
    cluster(k, 486, FLOOR + 14, 210, false, 4)
    ridge(k, [[-820, FLOOR + 6], [-500, FLOOR + 12], [-200, FLOOR], [100, FLOOR + 8], [400, FLOOR], [820, FLOOR + 12]], 900, { colors: ['#4A3F5E', '#352B48', PAPER], w: 40, p: 1.05, ps: [1.1, 0.6, 0.4], angle: 4, line: false })
    const R = rng('kalosmyth-floor')
    for (let i = 0; i < 26; i++) {
      const x = -780 + R() * 1560
      const y = FLOOR + 40 + R() * 520
      if (i % 3) k.wax([[x, y], [x + 50 + R() * 70, y + (R() - 0.5) * 10]], { color: i % 2 ? '#5E4A78' : WALL, w: 9 + R() * 8, p: 0.7, hand: 1.1 })
      else gem(k, x, y, 7 + R() * 9)
    }
    for (const [x, s] of [[-130, 40], [-84, 26], [96, 28]]) cluster(k, x, FLOOR + 30, s, false, 3)
    for (const [x, y, s] of [[-210, 430, 80], [150, 520, 96], [-60, 640, 70], [300, 400, 60]]) cluster(k, x, y, s, false, 4)
    k.scribble(ellipse(DI.x, FLOOR + 22, 60, 7, 14), { color: WALL, w: 6, p: 1, angle: 2, register: 0.2 })
    k.scribble(ellipse(HO.x, FLOOR + 18, 34, 5, 12), { color: WALL, w: 5, p: 0.9, angle: 2, register: 0.2 })
    k.scribble(ellipse(VO.x - 28, VO.y + 4, 110, 8, 16), { color: WALL, w: 7, p: 1, angle: 2, register: 0.2 })
    S.portal()
    ringVeil(S, 'ring', AT, BR, ['#4A3A9A', K.hot, K.pale])
    const rim = ringRim(S, 'ringrim', AT, BR, M.gold)
    rim.ellipse(AT[0], AT[1], BR + 14, BR + 14, { tool: 'wax', color: M.gold, w: 17, p: 1.15, n: 44 })
    rim.wax(arc(AT[0], AT[1], BR + 17, 3.5, 5, 14), { color: C.butter, w: 6, p: 1, hand: 0.4 })
    rim.wax(arc(AT[0], AT[1], BR + 10, 0.4, 2, 14), { color: C.tangerine, w: 5, p: 0.7, hand: 0.4 })
    rim.ellipse(AT[0], AT[1], BR + 24, BR + 24, { ink: 'sepia', w: 2.4, p: 0.7, n: 44 })
    const D = S.puppet('diancie', { rho: 1.03, animate: (t, rig) => rig.set('root', { ty: 6 * Math.sin(t * 1.3), rot: 0.02 * Math.sin(t * 0.9) }) })
    D.rig.bone('turn', { at: [DI.x, DI.y - 100] })
    D.rig.get('root').at = [DI.x, DI.y - 100]
    D.ink.at(DI, () => diancie(D.ink))
    const V = S.puppet('volcanion', { rho: 1.03, animate: (t, rig) => rig.set('root', { ty: 1.6 * Math.sin(t * 1.6), rot: 0.008 * Math.sin(t * 1.6 + 1) }) })
    V.rig.bone('turn', { at: [VO.x, VO.y] })
    V.rig.get('root').at = [VO.x, VO.y]
    V.ink.at(VO, () => volcanion(V.ink))
    const H = S.puppet('hoopa', {
      rho: 1.03,
      animate: (t, rig) => {
        rig.set('root', { ty: 8 * Math.sin(t * 1.7), rot: 0.06 * Math.sin(t * 1.1) })
        rig.set('hl', { ty: 7 * Math.sin(t * 2.6), rot: 0.2 * Math.sin(t * 2.6) })
        rig.set('hr', { ty: 7 * Math.sin(t * 2.6 + 2), rot: -0.2 * Math.sin(t * 2.6 + 2) })
      }
    })
    H.rig.get('root').at = [HO.x, HO.y]
    H.rig.bone('hl', { at: [HO.x - 56 * HO.s, HO.y - 12 * HO.s] })
    H.rig.bone('hr', { at: [HO.x + 56 * HO.s, HO.y - 12 * HO.s] })
    H.ink.at(HO, () => hoopa(H.ink, (name, fn) => H.ink.bind(H.rig.rigid(name), fn)))
    S.live('steam', { rho: 1 }, (q, t) => {
      for (let i = 0; i < 18; i++) {
        const F = rng('kalosmyth-steam', i)
        const u = (t * (0.08 + 0.04 * F()) + i / 18) % 1
        const x = VENT[0] + (F() - 0.5) * 24 + u * 50 + Math.sin(t * 1.2 + i * 2) * 14 * u
        const y = VENT[1] - u * 250
        const r = 12 + 30 * u
        q.wax(arc(x, y, r * 0.3, 0, TAU, 9), { color: i % 3 ? C.ivory : C.mist, w: r * 1.3, p: 0.95 * Math.min(1, u * 8) * (1 - u), hand: 0.15, seed: i })
      }
      for (let v = 0; v < 2; v++) {
        for (let i = 0; i < 4; i++) {
          const u = (t * 0.16 + i / 4 + v * 0.4) % 1
          const x = [-140, 56][v] + Math.sin(t + i * 2 + v) * 10 * u
          q.wax(arc(x, FLOOR + 24 - u * 110, 3 + 6 * u, 0, TAU, 8), { color: C.mist, w: 6 + 12 * u, p: 0.6 * (1 - u), hand: 0.5, seed: 20 + v * 4 + i })
        }
      }
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * TAU + t * 0.5
        const r = BR + 34 + 7 * Math.sin(t * 2 + i * 1.9)
        q.dot(AT[0] + Math.cos(a) * r, AT[1] + Math.sin(a) * r, 2.6 + (i % 3), { tool: 'wax', color: [C.butter, K.pale, M.gold][i % 3], p: 1, seed: 40 + i })
      }
      twinkles(q, t, TW, 60)
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 440], [-720, 396], [-560, 450], [-430, 620]], 900, { colors: [WALL, '#2A2140'], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
    ridge(fr, [[430, 620], [560, 450], [720, 396], [900, 440]], 900, { colors: [WALL, '#2A2140'], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
    cluster(fr, -700, 440, 150, false, 3)
    cluster(fr, 700, 440, 150, false, 3)
  }
}
