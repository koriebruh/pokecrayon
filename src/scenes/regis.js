import { C } from '../kit/palette.js'
import { rng, TAU } from '../engine/rng.js'
import { ellipse } from '../engine/geom.js'
import { bands, ridge, glow } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim, VOID } from '../kit/space.js'
import { part } from '../kit/mon.js'
import { regigigas, regirock, regice, registeel, regieleki, regidrago, GIGAS_HAND, G } from '../kit/mon-regis.js'

const AT = [0, -125]
const BR = 116
const hole = roundHole(AT, BR, 'regis')
const FLOOR = 165
const WALL = '#5A504A'
const WALL2 = '#766A60'
const SEAM = '#2B2523'
const CARVE = '#D6CBB2'
const GIG = { x: 8, y: 228, s: 0.74 }
const CS = 0.75
const CH = [-222, -214]
const TIE = [0, 56 * CS]
const EL = { x: 232, y: -212, s: 0.95 }
const SMALL = [
  [regirock, -236, 196, 0.7, 0],
  [regidrago, 222, 196, 0.68, 1.9],
  [regice, -140, 272, 0.72, 0.9],
  [registeel, 156, 272, 0.72, 2.8]
]
const DOTS = []
const SLABS = []

function braille(x0, x1, y) {
  SLABS.push([x0, x1, y])
  const R = rng('regis-dots', x0, y)
  for (let x = x0; x < x1; x += 34) {
    if (R() < 0.1) continue
    for (let c = 0; c < 2; c++) for (let r = 0; r < 3; r++) if (R() < 0.58) DOTS.push([x + c * 12, y + r * 12])
  }
}
for (const y of [-58, 0, 58]) {
  braille(-510, -196, y)
  braille(200, 510, y)
}
for (const y of [-352, -404]) braille(-300, 300, y)

const spot = (k, x, y, r, color) => k.scribble(ellipse(x, y, r, r, 10), { color, w: Math.max(2.5, r * 0.7), p: 1.15, register: 0 })

function chunk(k) {
  const o = { ink: 'white', lp: 0.5 }
  part(k, [[-80, -8], [80, -8], [54, 28], [22, 42], [4, 80], [-16, 44], [-52, 30]], C.umber, { w: 10, tint: C.bark, tp: 0.7, cover: 0.5, ...o })
  for (const [x, y] of [[-40, 14], [10, 22], [40, 10], [-6, 50]]) k.wax([[x - 8, y], [x + 8, y + 3]], { color: C.sand, w: 4, p: 0.8 })
  part(k, [[-62, -16], [-36, -62], [-8, -18]], C.stone, { raw: true, w: 6, ...o })
  k.wax([[-44, -46], [-36, -58], [-28, -46]], { color: C.ivory, w: 5, p: 1.15 })
  part(k, [[-88, -8], [-60, -22], [0, -27], [60, -22], [88, -8], [40, 3], [-40, 3]], C.leaf, { w: 8, tint: C.deep, tp: 0.6, cover: 0.5, ...o })
  k.wax([[32, -22], [32, -46]], { color: C.bark, w: 5, p: 1.15 })
  k.scribble(ellipse(32, -60, 20, 18, 12), { color: C.deep, w: 8, p: 1.15, register: 0.2 })
  k.wax([[22, -66], [32, -72], [40, -64]], { color: C.leaf, w: 5, p: 1 })
  for (const x of [-56, -20, 52]) k.wax([[x, 30], [x + 3, 48], [x - 2, 58]], { color: C.bark, w: 2.6, p: 0.9 })
  k.wax([[-22, 46], [0, 56], [20, 44]], { color: G.rope, w: 6, p: 1.15 })
  k.wax([[-22, 46], [0, 56], [20, 44]], { color: C.umber, w: 2.2, p: 0.9 })
}

export default {
  id: 'regis',
  name: 'The one who pulled the land',
  when: 'Hoenn and Sinnoh · the sealed chambers',
  mood: 'void',
  ma: 0,
  ratio: 6,
  paper: VOID,
  center: [0, -20],
  alt: 'A dim stone chamber whose walls are covered in rows of raised dots. In the middle a huge white giant with yellow shoulders and mossy feet hauls a rope tied to a floating piece of land. Around it stand five smaller golems, of rock, ice, steel, lightning and dragon. Behind them is a round sealed stone door with a pattern of dots.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('chamber', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: FLOOR + 10, color: WALL, w: 54, p: 1, len: 400 },
      { y0: -800, y1: FLOOR, color: WALL2, w: 40, p: 0.45, len: 300, n: 12 },
      { y0: -800, y1: -420, color: SEAM, w: 50, p: 0.5, len: 380, n: 5 }
    ])
    const R = rng('regis-wall')
    for (let y = -770, row = 0; y < FLOOR; y += 78, row++) {
      const cut = Math.abs(y - AT[1]) < 176 ? Math.sqrt(176 * 176 - (y - AT[1]) ** 2) : 0
      for (const [a, b] of cut ? [[-820, -cut], [cut, 820]] : [[-820, 0], [0, 820]]) k.wax([[a, y + R() * 4], [(a + b) / 2, y + R() * 6 - 3], [b, y + R() * 4]], { color: SEAM, w: 4, p: 0.85, hand: 0.8 })
      for (let x = -800 + (row % 2) * 70; x < 820; x += 140) {
        if (Math.hypot(x - AT[0], y + 39 - AT[1]) < 186) continue
        k.wax([[x + R() * 6, y], [x + R() * 6, y + 78]], { color: SEAM, w: 3.4, p: 0.75, hand: 0.6 })
      }
    }
    for (const s of [-1, 1]) {
      part(k, [[s * 532, -800], [s * 612, -800], [s * 612, FLOOR + 6], [s * 532, FLOOR + 6]], '#8A7E72', { raw: true, w: 16, tint: SEAM, tp: 0.5, cover: 0.5, line: false })
      part(k, [[s * 520, FLOOR - 30], [s * 624, FLOOR - 30], [s * 632, FLOOR + 10], [s * 512, FLOOR + 10]], C.stone, { raw: true, w: 9, line: false })
      for (let y = -700; y < FLOOR - 60; y += 120) k.wax([[s * 534, y], [s * 610, y + 4]], { color: SEAM, w: 4, p: 0.8 })
    }
    for (const [x0, x1, y] of SLABS) {
      for (const dy of [-4, 12, 28]) k.wax([[x0 - 18, y + dy], [(x0 + x1) / 2, y + dy + 1], [x1 + 6, y + dy]], { color: '#857A6E', w: 19, p: 1, hand: 0.5 })
      k.wax([[x0 - 16, y + 38], [x1 + 4, y + 39]], { color: SEAM, w: 4, p: 0.9, hand: 0.5 })
    }
    for (const [x, y] of DOTS) k.scribble(ellipse(x, y, 4.4, 4.4, 8), { color: '#EDE4CC', w: 5.5, p: 1.15, register: 0 })
    glow(k, AT[0], AT[1], [{ r: 132, color: '#B4A994', p: 1.05 }, { r: 158, color: '#978B7A', p: 1 }, { r: 172, color: '#4A423D', p: 0.9 }], { r0: 124, r1: 172, w: 15, mix: 8, len: 110 })
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * TAU + 0.22
      spot(k, AT[0] + Math.cos(a) * 149, AT[1] + Math.sin(a) * 149, 5.2, i % 2 ? CARVE : SEAM)
    }
    k.ellipse(AT[0], AT[1], 176, 176, { ink: 'white', w: 2.2, p: 0.35, n: 44 })
    bands(k, -820, 820, [
      { y0: FLOOR, y1: 800, color: '#3A322E', w: 44, p: 1.05, len: 380 },
      { y0: FLOOR + 10, y1: 800, color: '#5C4F44', w: 30, p: 0.4, len: 280, n: 9 }
    ])
    k.wax([[-820, FLOOR], [-300, FLOOR + 3], [300, FLOOR - 2], [820, FLOOR]], { color: '#8E8274', w: 6, p: 0.9, hand: 0.8 })
    for (let i = -7; i <= 7; i++) k.wax([[i * 118 + 59, FLOOR + 4], [(i * 118 + 59) * 2.3, 800]], { color: SEAM, w: 4, p: 0.7, hand: 0.6 })
    for (const y of [222, 300, 420, 600]) k.wax([[-820, y], [0, y + 4], [820, y]], { color: SEAM, w: 4, p: 0.6, hand: 0.8 })
    k.scribble(ellipse(GIG.x, GIG.y + 4, 124, 11, 16), { color: '#1C1817', w: 9, p: 1.05, angle: 2, register: 0.2 })
    for (const [, x, y, s] of SMALL) k.scribble(ellipse(x, y + 3, 62 * s, 8, 14), { color: '#1C1817', w: 7, p: 1, angle: 2, register: 0.2 })
    S.portal()
    const v = ringVeil(S, 'door', AT, BR, ['#7E7468', '#B0A592', '#CFC4AC'])
    v.ellipse(AT[0], AT[1], BR - 20, BR - 20, { tool: 'wax', color: '#4A433E', w: 6, p: 1, n: 40 })
    for (let i = 0; i < 7; i++) {
      const a = (i / 6) * TAU + 0.52
      const r = i === 6 ? 0 : 46
      spot(v, AT[0] + Math.cos(a) * r, AT[1] + Math.sin(a) * r, 12, '#2E2927')
    }
    ringRim(S, 'doorrim', AT, BR, '#B4AA98')
    const LP = S.puppet('land', { rho: 1.03, animate: (t, rig) => rig.set('root', { ty: 7 * Math.sin(t * 0.9), tx: 4 * Math.sin(t * 1.3 - 0.6), rot: 0.03 * Math.sin(t * 0.7) }) })
    LP.rig.bone('turn', { at: [CH[0] + TIE[0], CH[1] + TIE[1]] })
    LP.rig.get('root').at = [CH[0] + TIE[0], CH[1] + TIE[1]]
    LP.ink.at({ x: CH[0], y: CH[1], s: CS }, () => chunk(LP.ink))
    const EP = S.puppet('eleki', { rho: 1.03, animate: (t, rig) => rig.set('root', { ty: 9 * Math.sin(t * 1.7), rot: 0.08 * Math.sin(t * 2.3) }) })
    EP.rig.bone('turn', { at: [EL.x, EL.y] })
    EP.rig.get('root').at = [EL.x, EL.y]
    EP.ink.at(EL, () => regieleki(EP.ink))
    const small = ([draw, x, y, s, ph], i) => {
      const P = S.puppet(`regi${i}`, { rho: i < 2 ? 1.02 : 1.05, animate: (t, rig) => rig.set('root', { rot: 0.035 * Math.sin(t * 1.5 + ph), ty: -3 * Math.abs(Math.sin(t * 1.5 + ph)) }) })
      P.rig.bone('turn', { at: [x, y] })
      P.rig.get('root').at = [x, y]
      P.ink.at({ x, y, s }, () => draw(P.ink))
    }
    SMALL.slice(0, 2).forEach(small)
    const heave = (t) => Math.sin(t * 1.3)
    const GP = S.puppet('gigas', { rho: 1.04, animate: (t, rig) => rig.set('root', { tx: 5 * heave(t), rot: 0.016 * heave(t) }) })
    GP.rig.bone('turn', { at: [GIG.x, GIG.y] })
    GP.rig.get('root').at = [GIG.x, GIG.y]
    GP.ink.at(GIG, () => regigigas(GP.ink))
    SMALL.slice(2).forEach((m, i) => small(m, i + 2))
    const hx = GIGAS_HAND[0] * GIG.s
    const hy = GIGAS_HAND[1] * GIG.s
    S.live('pull', { rho: 1.035 }, (q, t) => {
      const th = 0.016 * heave(t)
      const a = [GIG.x + hx - hy * th + 5 * heave(t), GIG.y + hy + hx * th]
      const b = [CH[0] + TIE[0] + 4 * Math.sin(t * 1.3 - 0.6), CH[1] + TIE[1] + 7 * Math.sin(t * 0.9)]
      const m = [(a[0] + b[0]) / 2 + 5, (a[1] + b[1]) / 2 + 5 + 4 * heave(t)]
      q.wax([a, m, b], { color: G.rope, w: 7, p: 1.15, hand: 0.3, seed: 1 })
      q.wax([a, m, b], { color: C.umber, w: 2.4, p: 0.9, hand: 0.3, seed: 2 })
      DOTS.forEach(([x, y], i) => {
        const u = Math.sin(t * 1.5 - x * 0.011 + y * 0.03)
        if (u > 0.72) q.dot(x, y, 4.2, { tool: 'wax', color: u > 0.9 ? C.ivory : C.butter, p: 1.1, seed: 10 + i })
      })
      const frame = Math.floor(t * 6)
      for (let i = 0; i < 6; i++) {
        const F = rng('regis-spark', i, frame)
        const an = F() * TAU
        const r = 58 + F() * 26
        const x = EL.x + Math.cos(an) * r * 0.6
        const y = EL.y + 9 * Math.sin(t * 1.7) + Math.sin(an) * r
        q.wax([[x, y], [x + 8, y - 9], [x + 3, y - 12], [x + 12, y - 22]], { color: i % 2 ? G.volt : C.ivory, w: 3, p: 1.1, hand: 0, seed: 600 + i })
      }
      for (let i = 0; i < 14; i++) {
        const F = rng('regis-mote', i)
        const u = (t * (0.03 + 0.04 * F()) + F()) % 1
        q.dot(-520 + F() * 1040 + Math.sin(t * 0.6 + i) * 14, 150 - u * 460, 2.2 + F() * 1.6, { tool: 'wax', color: CARVE, p: 0.7 * Math.sin(u * Math.PI), seed: 700 + i })
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 430], [-740, 384], [-600, 440], [-470, 620]], 900, { colors: ['#171413', '#3A322E'], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
    ridge(fr, [[470, 620], [600, 440], [740, 384], [900, 430]], 900, { colors: ['#171413', '#3A322E'], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
  }
}
