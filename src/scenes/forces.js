import { C } from '../kit/palette.js'
import { rng, TAU, lerp } from '../engine/rng.js'
import { arc, ellipse } from '../engine/geom.js'
import { bands, ridge, cloud, glow, grassLine } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim } from '../kit/space.js'
import { part } from '../kit/mon.js'
import { tornadus, thundurus, landorus, enamorus, F } from '../kit/mon-forces.js'

const AT = [0, -120]
const BR = 116
const hole = roundHole(AT, BR, 'forces')
const GLOOM = '#3E4660'
const LEAD = '#5E6880'
const HAZE = '#8E9AAE'
const GENIES = [
  [tornadus, -184, -10, 0.76, false, 0],
  [thundurus, 184, -10, 0.76, true, 1.9],
  [landorus, 0, 150, 0.82, false, 3.4]
]
const ENA = { x: -214, y: -190, s: 0.58 }
const HAND = [135, -106]
const TIP = [119, -60]
const TERR = [
  { y: 178, colors: ['#5E7A5A', '#46604E'], kind: 'far' },
  { y: 216, colors: [C.marigold, C.sand, C.umber], kind: 'wheat' },
  { y: 268, colors: [C.leaf, C.deep, C.pine], kind: 'green' },
  { y: 330, colors: [C.clay, C.umber, C.bark], kind: 'soil' },
  { y: 410, colors: [C.marigold, C.sand, C.umber], kind: 'wheat' },
  { y: 520, colors: [C.deep, C.pine, C.navy], kind: 'green' }
]
const topOf = (y, i) => [-820, -600, -380, -160, 60, 280, 500, 820].map((x, j) => [x, y + 12 * Math.sin(j * 1.9 + i * 2.3) + (i % 2 ? 0.012 : -0.012) * x])

function barn(k, x, y) {
  const o = { ink: 'night', lp: 0.7, raw: true }
  part(k, [[x - 34, y], [x - 34, y - 38], [x + 34, y - 38], [x + 34, y]], '#A8382E', { ...o, w: 8 })
  part(k, [[x - 42, y - 36], [x - 20, y - 62], [x + 6, y - 58], [x + 2, y - 44], [x + 24, y - 50], [x + 42, y - 36]], C.slate, { ...o, w: 6 })
  k.scribble([[x - 9, y], [x - 9, y - 24], [x + 9, y - 24], [x + 9, y]], { color: C.bark, w: 5, p: 1.15, register: 0 })
  k.pen([[x - 9, y - 24], [x + 9, y], [x - 9, y], [x + 9, y - 24]], { ink: 'white', w: 2, p: 0.7 })
}

function fence(k, x, y, n, R) {
  for (let i = 0; i < n; i++) {
    const px = x + i * 26
    const lean = (R() - 0.5) * 16 + 8
    k.wax([[px, y], [px + lean, y - 26]], { color: C.bark, w: 5, p: 1.15, hand: 0.3 })
    if (i < n - 1 && R() < 0.7) k.wax([[px + lean * 0.5, y - 14], [px + 26 + lean * 0.3, y - 14 + (R() - 0.5) * 14]], { color: C.umber, w: 4, p: 1.1, hand: 0.4 })
  }
}

export default {
  id: 'forces',
  name: 'Wind, thunder and soil',
  when: 'Unova · farmland in a storm',
  mood: 'storm',
  ma: 0,
  ratio: 6,
  center: [0, -20],
  alt: 'A cyclone turns over terraced farm fields. Beside its bright eye two genies ride cloud tails out of the storm: a green one throwing wind on the left and a blue one throwing lightning on the right. Below them an orange genie rises from the fields to stop them, and far off a small pink one watches.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('storm', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -330, color: GLOOM, w: 54, p: 1, len: 400 },
      { y0: -360, y1: -60, color: LEAD, w: 46, p: 1, len: 360 },
      { y0: -90, y1: 200, color: HAZE, w: 40, p: 0.95, len: 340 }
    ])
    glow(k, AT[0], AT[1], [{ r: 126, color: C.ivory, p: 1 }, { r: 160, color: C.mist, p: 0.95 }, { r: 220, color: HAZE, p: 0.9 }, { r: 330, color: LEAD, p: 0.85 }, { r: 430, color: GLOOM, p: 0.7 }], { r0: 122, r1: 430, w: 24, mix: 36, len: 170 })
    for (let i = 0; i < 9; i++) {
      const a0 = (i / 9) * TAU
      const pts = []
      for (let j = 0; j <= 14; j++) {
        const u = j / 14
        const r = 134 + u * u * 330
        pts.push([AT[0] + Math.cos(a0 + u * 2.3) * r, AT[1] + Math.sin(a0 + u * 2.3) * r * 0.86])
      }
      k.wax(pts, { color: i % 3 === 0 ? C.mist : i % 3 === 1 ? GLOOM : '#333A58', w: 20 + (i % 3) * 5, p: i % 3 === 0 ? 0.75 : 0.7, hand: 1.2 })
      k.pen(pts.slice(0, 9), { ink: 'white', w: 2.2, p: 0.5, hand: 1 })
    }
    const R = rng('forces-sky')
    for (let i = 0; i < 10; i++) cloud(k, -780 + (i % 5) * 390 + R() * 80, -330 - Math.floor(i / 5) * 190 - R() * 50, 120 + R() * 60, { color: i % 2 ? '#474C62' : GLOOM, shade: C.navy, p: 1, n: 5 })
    for (const [x, y, s] of [[-330, -150, 80], [-300, 20, 70], [330, -150, 80], [310, 20, 70], [-520, -60, 110], [520, -60, 110]]) cloud(k, x, y, s, { color: '#4E5570', shade: C.navy, p: 1, n: 4 })
    TERR.forEach((T, i) => {
      const pts = topOf(T.y, i)
      const { top } = ridge(k, pts, 900, { colors: T.colors, w: T.kind === 'far' ? 22 : 32, p: 1.05, ps: [1.1, 0.6, 0.35], angle: i % 2 ? 6 : -6, line: false })
      if (T.kind === 'far') return
      k.wax(top.map(([x, y]) => [x, y + 2]), { color: C.bark, w: 7, p: 1, hand: 0.6 })
      k.pen(top.map(([x, y]) => [x, y - 3]), { ink: 'night', w: 2.2, p: 0.45 })
      const rows = T.kind === 'soil' ? 4 : 2
      for (let j = 1; j <= rows; j++) k.wax(top.filter((_, n) => n % 3 === 0).map(([x, y]) => [x, y + j * (T.kind === 'soil' ? 15 : 22) + 4]), { color: T.colors[T.kind === 'soil' ? 2 : 1], w: T.kind === 'soil' ? 4.5 : 6, p: 0.85, hand: 1 })
      if (T.kind === 'wheat') {
        for (let x = -800; x < 800; x += 100) {
          if (i === 1 && Math.abs(x + 20) < 130) continue
          const y0 = T.y + 12 * Math.sin(((x + 820) / 220) * 1.9 + i * 2.3) + (i % 2 ? 0.012 : -0.012) * x
          k.sway({ root: [x + 50, y0 + 12], height: 34, amp: 9, phase: R() }, () => grassLine(k, [[x, y0 + 12], [x + 50, y0 + 14], [x + 100, y0 + 12]], { colors: [C.marigold, C.butter, C.sand], h: 22, w: 4, density: 0.9, step: 6 }))
        }
      }
    })
    barn(k, -384, 268)
    fence(k, 300, 284, 5, R)
    fence(k, -250, 344, 4, R)
    for (const [x, y] of [[392, 222], [-470, 224], [470, 280]]) {
      k.wax([[x, y], [x + 10, y - 26], [x + 30, y - 44]], { color: C.bark, w: 6, p: 1.15, hand: 0.5 })
      k.sway({ root: [x, y], height: 70, amp: 10 }, () => {
        for (const [dx, dy, r] of [[36, -50, 20], [56, -42, 16], [22, -62, 15]]) k.scribble(ellipse(x + dx, y + dy, r * 1.3, r, 12), { color: dx > 30 ? C.deep : C.pine, w: 9, p: 1.1, register: 0.3 })
      })
    }
    k.hatch(ellipse(0, 266, 80, 9, 14), { angle: 6, gap: 5, p: 0.6, w: 2.2, ink: 'night' })
    S.portal()
    ringVeil(S, 'eye', AT, BR, [LEAD, C.mist, C.ivory])
    ringRim(S, 'eyerim', AT, BR, C.ivory)
    S.live('whirl', { rho: 1 }, (q, t) => {
      for (let i = 0; i < 7; i++) {
        const a = -t * (0.5 + 0.06 * (i % 3)) + (i / 7) * TAU
        const r = BR + 18 + (i % 4) * 13
        q.wax(arc(AT[0], AT[1], r, a, a + 0.9 + 0.3 * (i % 2), 9, r * 0.94), { color: i % 3 ? C.ivory : C.mist, w: 7 - (i % 3), p: 0.9, hand: 0.4, seed: i })
      }
      for (let i = 0; i < 16; i++) {
        const D = rng('forces-debris', i)
        const r = 190 + D() * 190
        const a = -t * (0.34 + 0.3 * D()) + D() * TAU
        const x = AT[0] + Math.cos(a) * r * 1.15
        const y = AT[1] + 60 + Math.sin(a) * r * 0.6
        const l = 7 + D() * 9
        const sp = t * (2 + 3 * D()) + i
        q.wax([[x - Math.cos(sp) * l, y - Math.sin(sp) * l], [x + Math.cos(sp) * l, y + Math.sin(sp) * l]], { color: [C.marigold, C.bark, C.leaf, C.butter][i % 4], w: 3.4 + (i % 3), p: 1.1, hand: 0, seed: 20 + i })
      }
    })
    GENIES.forEach(([draw, x, y, s, flip, ph], i) => {
      const G = S.puppet(`genie${i}`, {
        rho: 1.03,
        animate: (t, rig) => rig.set('root', { ty: (i === 2 ? 12 : 8) * Math.sin(t * 1.5 + ph) - (i === 2 ? 6 * Math.sin(t * 0.4) : 0), tx: 4 * Math.sin(t * 0.9 + ph), rot: 0.06 * Math.sin(t * 1.5 + ph + 0.8) })
      })
      G.rig.bone('turn', { at: [x, y] })
      G.rig.get('root').at = [x, y]
      G.ink.at({ x, y, s, flip }, () => draw(G.ink))
    })
    const E = S.puppet('enamorus', { rho: 1, animate: (t, rig) => rig.set('root', { ty: 5 * Math.sin(t * 1.1), tx: 6 * Math.sin(t * 0.5) }) })
    E.rig.bone('turn', { at: [ENA.x, ENA.y] })
    E.rig.get('root').at = [ENA.x, ENA.y]
    E.ink.at(ENA, () => enamorus(E.ink))
    S.live('fury', { rho: 1.03 }, (q, t) => {
      for (let i = 0; i < 6; i++) {
        const u = (t * 0.55 + i / 6) % 1
        const x = -200 - u * 60 + 50 * Math.sin(u * 5 + i)
        const y = 80 + u * 180
        const w = 46 + 50 * u
        q.wax([[x - w, y + 8], [x - w * 0.3, y - 10], [x + w * 0.4, y - 6], [x + w, y + 14], [x + w * 0.5, y + 26]], { color: i % 2 ? C.ivory : C.mist, w: 5, p: (1 - u) * 1.1, hand: 0.5, seed: i })
      }
      const n = Math.floor(t / 1.7)
      const u = t / 1.7 - n
      if (u < 0.22 || (u > 0.3 && u < 0.38)) {
        const B = rng('forces-bolt', n)
        const x1 = 80 + B() * 70
        const pts = [TIP]
        for (let j = 1; j <= 6; j++) pts.push([lerp(TIP[0], x1, j / 6) + (j < 6 ? (B() - 0.5) * 40 : 0), lerp(TIP[1], 250, j / 6)])
        q.wax(pts, { color: C.marigold, w: 11, p: 1.15, hand: 0, seed: 40 })
        q.wax(pts, { color: C.ivory, w: 5, p: 1.15, hand: 0, seed: 41 })
        for (let j = 0; j < 5; j++) q.wax([[x1, 250], [x1 + Math.cos(-0.4 - j * 0.6) * 30, 250 + Math.sin(-0.4 - j * 0.6) * 24]], { color: j % 2 ? C.butter : C.ivory, w: 4, p: 1.1, hand: 0, seed: 42 + j })
      }
      for (let i = 0; i < 3; i++) {
        const s = 0.5 + 0.5 * Math.sin(t * 9 + i * 2.1)
        const a = t * 3 + i * 2.1
        q.wax([[HAND[0] + Math.cos(a) * 10, HAND[1] + Math.sin(a) * 10], [HAND[0] + Math.cos(a + 0.7) * 24, HAND[1] + Math.sin(a + 0.7) * 24], [HAND[0] + Math.cos(a) * 34 * s, HAND[1] + Math.sin(a) * 34 * s]], { color: C.butter, w: 3.4, p: 1.1, hand: 0, seed: 50 + i })
      }
      for (let i = 0; i < 5; i++) {
        const u = (t * 0.8 + i / 5) % 1
        const a = -Math.PI * (0.15 + 0.7 * (i / 4))
        q.wax([[Math.cos(a) * (70 + 30 * u), 268 + Math.sin(a) * (20 + 50 * u)], [Math.cos(a) * (84 + 30 * u), 268 + Math.sin(a) * (30 + 50 * u)]], { color: i % 2 ? C.clay : F.brown, w: 6, p: 1.1 * (1 - u), hand: 0, seed: 60 + i })
      }
    })
    S.live('rain', { rho: 1.08 }, (q, t) => {
      const frame = Math.floor(t * 12)
      for (let i = 0; i < 60; i++) {
        const A = rng('forces-line', i)
        const D = rng('forces-drop', i, frame)
        const x = -760 + A() * 1520 + (D() - 0.5) * 50
        const y = -560 + D() * 1100
        if (Math.hypot(x - AT[0], y - AT[1]) < BR + 30) continue
        const len = 30 + 36 * A()
        q.wax([[x + len * 0.55, y - len], [x, y]], { color: A() < 0.6 ? C.mist : C.ivory, w: 2 + A(), p: 0.45 + 0.3 * A(), hand: 0, seed: i, boil: 0 })
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 440], [-720, 396], [-560, 450], [-430, 620]], 900, { colors: [C.pine, '#1F3A40'], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
    ridge(fr, [[430, 620], [560, 450], [720, 396], [900, 440]], 900, { colors: [C.pine, '#1F3A40'], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
  }
}
