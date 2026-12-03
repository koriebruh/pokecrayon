import { C } from '../kit/palette.js'
import { rng, TAU, lerp } from '../engine/rng.js'
import { ellipse, arc } from '../engine/geom.js'
import { glow, ridge, lay } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim } from '../kit/space.js'
import { part } from '../kit/mon.js'
import { zygarde, zcell, complete, hex, hexLine, Z, ZPATH, ZHEAD, ZTAIL } from '../kit/mon-zygarde.js'

const AT = [0, -62]
const BR = 116
const hole = roundHole(AT, BR, 'zygarde')
const FLOOR = 90
const ROCK = '#0D1B18'
const HR = 58
const CRAWL = [
  [[150, 212], [-150, 214], 0.03, 0.1, true],
  [[300, 306], [70, 300], 0.05, 0.5, false],
  [[-290, 308], [-90, 300], 0.045, 0.2, false],
  [[520, 200], [306, 176], 0.05, 0.0, false],
  [[500, 270], [300, 262], 0.04, 0.6, false],
  [[-530, 210], [-320, 186], 0.05, 0.35, false],
  [[-500, 280], [-300, 268], 0.045, 0.85, false],
  [[-180, 520], [-120, 330], 0.04, 0.4, false],
  [[60, 560], [20, 340], 0.035, 0.9, false],
  [[230, 480], [170, 320], 0.045, 0.65, false]
]

function cells(k) {
  const R = rng('zygarde-comb')
  const lit = []
  const dx = HR * Math.sqrt(3)
  for (let row = -10; row <= 1; row++) {
    for (let col = -8; col <= 8; col++) {
      const x = col * dx + (row % 2 ? dx / 2 : 0)
      const y = AT[1] + row * HR * 1.5
      const d = Math.hypot(x - AT[0], y - AT[1])
      const a = R()
      const b = R()
      if (d < 200 || y > FLOOR - 30 || a < 0.14) continue
      const near = d < 430
      k.wax(hexLine(x, y, HR * 0.84), { closed: true, color: near ? Z.green : '#3FA060', w: near ? 4.5 : 4, p: near ? 0.8 : 0.55, hand: 0.5 })
      if (b < 0.2) {
        k.scribble(hex(x, y, HR * 0.66), { color: near ? Z.pale : Z.green, w: 9, p: near ? 0.9 : 0.6, angle: 30, register: 0.2 })
        k.pen(hexLine(x, y, HR * 0.5), { closed: true, ink: 'white', w: 2, p: 0.5, hand: 0.4 })
        if (Math.abs(x) < 540 && y > -540) lit.push([x, y])
      }
    }
  }
  return lit
}

function spike(k, x, y, w, h, o = {}) {
  part(k, [[x - w, y], [x - w * 0.3, y + h * 0.5], [x, y + h], [x + w * 0.35, y + h * 0.45], [x + w, y]], o.color ?? ROCK, { raw: true, w: 10, line: false })
  k.wax([[x - w * 0.8, y + h * 0.04], [x - w * 0.3, y + h * 0.5], [x - 2, y + h * 0.96]], { color: Z.deep, w: 4, p: 0.8 })
}

export default {
  id: 'zygarde',
  name: 'The one who keeps order',
  when: 'Kalos · Terminus Cave',
  mood: 'dark',
  ma: 0,
  ratio: 6,
  paper: '#0C1512',
  center: [0, 12],
  alt: 'Deep in a cave whose walls are a honeycomb of glowing green cells, a long black and green serpent with a frilled head lies coiled on the floor, looking up at a core of light set in a six-sided frame. Small green blobs crawl toward it, one of them carrying a red hexagon, and the faint outline of a winged giant shows on the wall behind.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('cave', { rho: 1 })
    glow(k, AT[0], AT[1], [{ r: 126, color: '#F4FFD8', p: 1 }, { r: 158, color: Z.pale, p: 0.95 }, { r: 205, color: Z.green, p: 0.8 }, { r: 320, color: '#2F7A4E', p: 0.8 }, { r: 520, color: '#1D4F3F', p: 0.8 }, { r: 800, color: '#15362E', p: 0.7 }, { r: 1150, color: '#0F2620', p: 0.6 }], { r0: 122, r1: 1150, w: 32, mix: 60, len: 200 })
    complete(k, AT[0], AT[1])
    const lit = cells(k)
    const R = rng('zygarde-rock')
    for (let i = 0; i < 15; i++) spike(k, -790 + i * 112 + R() * 40, -830, 50 + R() * 30, (Math.abs(i - 7) < 3 ? 380 : 460) + R() * 90)
    ridge(k, [[-820, FLOOR + 6], [-400, FLOOR - 6], [0, FLOOR + 2], [400, FLOOR - 6], [820, FLOOR + 6]], 900, { colors: ['#17352C', '#0E211C', '#234B3C'], w: 40, p: 1.05, ps: [1.1, 0.6, 0.35], line: false })
    k.scribble(ellipse(0, 178, 300, 86, 24), { color: Z.deep, w: 22, p: 0.55, angle: 4, register: 0.4 })
    k.scribble(ellipse(0, 150, 170, 44, 20), { color: Z.green, w: 14, p: 0.4, angle: -6, register: 0.4 })
    for (let i = 0; i < 22; i++) {
      const x = -780 + R() * 1560
      const y = FLOOR + 40 + R() * 660
      const r = 30 + (y - FLOOR) * 0.12
      k.wax(hexLine(x, y, r, 0, 0.4), { closed: true, color: '#3FA060', w: 4, p: 0.4, hand: 0.5 })
    }
    for (let i = 0; i < 9; i++) {
      const s = i % 2 ? 1 : -1
      const x = s * (350 + Math.floor(i / 2) * 104 + R() * 30)
      spike(k, x, FLOOR + 30 + R() * 30, 30 + R() * 16, -(90 + R() * 90))
    }
    for (const [x, y, r] of [[-150, 420, 54], [120, 470, 60], [-20, 380, 40], [240, 380, 44], [-250, 520, 60]]) {
      k.scribble(hex(x, y, r * 0.8, 0, 0.42), { color: Z.deep, w: 9, p: 0.6, angle: 4, register: 0.2 })
      k.wax(hexLine(x, y, r, 0, 0.42), { closed: true, color: Z.green, w: 4.5, p: 0.7, hand: 0.5 })
    }
    for (const [x, h] of [[-270, 150], [-96, 100], [140, 120], [286, 170], [-420, 190], [440, 180], [10, 70]]) spike(k, x, 640, 44, -h)
    k.wax(ZPATH.map(([x, y]) => [x + 4, y + 12]), { color: '#081210', w: 60, p: 0.8, hand: 0.4 })
    const F = hex(AT[0], AT[1], 142)
    for (let i = 0; i < 6; i++) {
      const a = F[i]
      const b = F[(i + 1) % 6]
      k.wax([a, b], { color: Z.dark, w: 20, p: 1.15, hand: 0.3 })
      k.wax([a, b], { color: Z.dark, w: 14, p: 1.15, hand: 0.3 })
      k.wax([[lerp(a[0], b[0], 0.14), lerp(a[1], b[1], 0.14)], [lerp(a[0], b[0], 0.86), lerp(a[1], b[1], 0.86)]], { color: Z.green, w: 6, p: 1.15, hand: 0.2 })
    }
    k.pen(hexLine(AT[0], AT[1], 156), { closed: true, ink: 'white', w: 2.4, p: 0.6, hand: 0.4 })
    for (const [x, y] of F) {
      k.scribble(hex(x, y, 15), { color: Z.dark, w: 6, p: 1.15, register: 0 })
      k.scribble(hex(x, y, 9), { color: Z.pale, w: 4, p: 1.15, register: 0 })
      k.pen(hexLine(x, y, 16), { closed: true, ink: 'white', w: 2, p: 0.6, hand: 0.3 })
    }
    S.portal()
    ringVeil(S, 'core', AT, BR, [Z.green, Z.pale, '#F4FFD8'])
    ringRim(S, 'corerim', AT, BR, C.ivory)
    S.live('glint', { rho: 1 }, (q, t) => {
      lit.forEach(([x, y], i) => {
        const s = 0.5 + 0.5 * Math.sin(t * 1.6 + i * 2.3)
        if (s < 0.5) return
        q.pen(hexLine(x, y, HR * (0.3 + 0.12 * s)), { closed: true, ink: 'white', w: 2.2, p: s, hand: 0.2, seed: 60 + i })
      })
      for (let i = 0; i < 6; i++) {
        const a = t * 0.5 + (i / 6) * TAU
        const r = BR + 14 + 3 * Math.sin(t * 2 + i)
        q.scribble(hex(AT[0] + Math.cos(a) * r, AT[1] + Math.sin(a) * r, 6, a), { color: i % 2 ? Z.pale : C.ivory, w: 3, p: 1.1, register: 0, seed: 120 + i })
      }
      for (let i = 0; i < 18; i++) {
        const G = rng('zyg-mote', i)
        const u = (t * (0.07 + 0.07 * G()) + G()) % 1
        const a = G() * TAU + u * 1.5
        const r = 470 - 340 * u
        q.dot(AT[0] + Math.cos(a) * r, AT[1] + Math.sin(a) * r * 0.7, 2.4 + 2 * G(), { tool: 'wax', color: i % 2 ? Z.pale : Z.green, p: 0.3 + 0.7 * u, seed: 130 + i })
      }
    })
    const D = S.puppet('zygarde', {
      rho: 1.02,
      animate: (t, rig) => {
        rig.set('root', { ty: 1.6 * Math.sin(t * 1.1) })
        rig.set('head', { rot: 0.07 * Math.sin(t * 0.9), ty: 3 * Math.sin(t * 1.1 + 0.5) })
        rig.set('tail', { rot: 0.14 * Math.sin(t * 1.7) })
      }
    })
    D.rig.get('root').at = [0, 150]
    D.rig.bone('head', { at: ZHEAD })
    D.rig.bone('tail', { at: ZTAIL })
    D.ink.at({ x: 0, y: 0, s: 1 }, () => zygarde(D.ink, (name, fn) => D.ink.bind(D.rig.rigid(name), fn)))
    S.live('crawl', { rho: 1.02 }, (q, t) => {
      CRAWL.forEach(([a, b, sp, ph, core], i) => {
        const u = (t * sp + ph) % 1
        const step = Math.sin(t * 5 + i * 1.9)
        const v = u + 0.012 * step
        const p = Math.min(1, u * 6, (1 - u) * 6)
        zcell(q, lerp(a[0], b[0], v), lerp(a[1], b[1], v), core ? 19 : 12 + (i % 3) * 2, step, i * 6, core, p)
      })
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 430], [-720, 384], [-560, 440], [-430, 600]], 900, { colors: [ROCK, '#17352C'], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
    ridge(fr, [[430, 600], [560, 440], [720, 392], [900, 430]], 900, { colors: [ROCK, '#17352C'], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
    lay(fr, [[-900, -900], [-500, -900], [-560, -520], [-640, -400], [-720, -520], [-900, -470]], [ROCK, '#17352C'], { w: 34, p: 1.1, ps: [1.15, 0.4] })
    lay(fr, [[900, -900], [500, -900], [560, -520], [640, -400], [720, -520], [900, -470]], [ROCK, '#17352C'], { w: 34, p: 1.1, ps: [1.15, 0.4] })
  }
}
