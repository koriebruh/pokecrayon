import { C } from '../kit/palette.js'
import { rng, TAU, lerp } from '../engine/rng.js'
import { ellipse } from '../engine/geom.js'
import { bands, ridge, cloud, glow, sunRays, grassLine } from '../kit/paint.js'
import { bush } from '../kit/plants.js'
import { roundHole, ringVeil, ringRim } from '../kit/space.js'
import { eevee, RING, TINT, E } from '../kit/mon-eevee.js'

const AT = [0, -120]
const BR = 116
const hole = roundHole(AT, BR, 'eevee')
const HZ = -246
const EV = { x: -6, y: 158, s: 0.92 }
const SPOTS = [[-196, -112, 0.62], [-228, -6, 0.66], [-218, 126, 0.72], [-140, 240, 0.8], [140, 240, 0.8], [218, 126, 0.72], [228, -6, 0.66], [196, -112, 0.62]]
const LIME = '#9CCB62'
const PETALS = [C.ivory, E.pink, C.butter, '#C9A2DE']

function flower(k, x, y, s, color) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU + x
    k.dot(x + Math.cos(a) * 5.5 * s, y + Math.sin(a) * 4 * s, 3.6 * s, { tool: 'wax', color, p: 1.15 })
  }
  k.dot(x, y, 2.6 * s, { tool: 'wax', color: C.marigold, p: 1.15 })
}

function tree(k, x, y, r, R) {
  k.wax([[x, y + r * 1.5], [x + 3, y + r * 0.2]], { color: C.bark, w: 12, p: 1.1 })
  for (const [dx, dy, q] of [[-0.5, 0.1, 0.7], [0.5, 0.15, 0.7], [0, -0.3, 0.85], [0.1, 0.2, 0.7]]) k.scribble(ellipse(x + dx * r, y + dy * r, r * q, r * q * 0.86, 14), { color: R() < 0.5 ? C.deep : C.pine, w: 16, p: 1.05, angle: R() * 60 - 30, register: 0.3 })
  k.scribble(ellipse(x - r * 0.2, y - r * 0.4, r * 0.5, r * 0.36, 12), { color: C.leaf, w: 10, p: 0.7, register: 0.3 })
}

export default {
  id: 'eevee',
  name: 'Eight ways to grow',
  when: 'Anywhere · a sunny garden',
  mood: 'meadow',
  ma: 0,
  ratio: 6,
  center: [0, 0],
  alt: 'On a sunny garden lawn a small brown fox with a cream ruff looks up at a glowing golden stone floating above it. Around it, in a ring among the daisies, sit its eight possible futures: a blue one with fins, a spiky yellow one, a fluffy orange one, a lilac one with a forked tail, a black one with yellow rings, a cream one with leaf ears, an ice-blue one and a pink and white one with ribbons.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('garden', { rho: 1 })
    const R = rng('eevee-garden')
    bands(k, -820, 820, [
      { y0: -800, y1: -520, color: C.dusk, w: 54, p: 0.9, len: 420 },
      { y0: -550, y1: -380, color: C.sky, w: 48, p: 1, len: 380 },
      { y0: -400, y1: -250, color: C.mist, w: 40, p: 1, len: 340 }
    ])
    for (let i = 0; i < 6; i++) cloud(k, -700 + i * 280 + R() * 80, -470 - (i % 2) * 150 - R() * 40, 90 + R() * 50, { color: C.ivory, shade: C.mist, p: 1, n: 4 })
    for (let i = 0; i < 9; i++) tree(k, -780 + i * 195 + R() * 50, -350 - R() * 30, 70 + R() * 26, R)
    ridge(k, [[-820, -296], [-520, -306], [-200, -294], [120, -304], [460, -292], [820, -302]], HZ + 12, { colors: [C.pine, C.deep], w: 26, p: 1.1, ps: [1.15, 0.6], line: false })
    for (let x = -806; x < 820; x += 27) k.wax([[x, HZ + 8], [x + 1, HZ - 30], [x + 1, HZ - 34]], { color: C.ivory, w: 12, p: 1.15, hand: 0.3 })
    for (const y of [HZ - 22, HZ - 6]) k.pen([[-820, y], [820, y]], { ink: 'blue', w: 2.2, p: 0.4 })
    bands(k, -820, 820, [
      { y0: HZ, y1: -70, color: LIME, w: 34, p: 1.1, len: 340 },
      { y0: -90, y1: 220, color: C.leaf, w: 40, p: 1.1, len: 360 },
      { y0: 200, y1: 800, color: '#5C9647', w: 48, p: 1.1, len: 400 },
      { y0: HZ + 10, y1: 800, color: C.deep, w: 18, p: 0.22, len: 240, n: 14 },
      { y0: HZ + 30, y1: 760, color: C.butter, w: 14, p: 0.16, len: 200, n: 10 }
    ])
    k.scribble(ellipse(0, 150, 300, 150, 30), { color: LIME, w: 30, p: 0.4, angle: 6, register: 0.5 })
    sunRays(k, AT[0], AT[1], 126, 196, 22, { color: C.butter, w: 8, p: 0.9 })
    glow(k, AT[0], AT[1], [{ r: 122, color: C.ivory, p: 1.1 }, { r: 136, color: C.butter, p: 1 }, { r: 152, color: C.marigold, p: 0.6 }], { r0: 120, r1: 150, w: 12, mix: 10, len: 90 })
    k.scribble(ellipse(EV.x + 6, EV.y, 128, 30, 20), { color: C.butter, w: 14, p: 0.75, angle: 3, register: 0.4 })
    for (let i = 0; i < 46; i++) {
      const a = (i / 46) * TAU
      const x = Math.cos(a) * 318 + (R() - 0.5) * 20
      const y = 62 + Math.sin(a) * 214 + (R() - 0.5) * 14
      if (y < HZ + 14) continue
      flower(k, x, y, 0.8 + (y + 250) / 700, PETALS[i % 2 ? 0 : 1 + (i % 3)])
    }
    for (let i = 0; i < 90; i++) {
      const x = -800 + R() * 1600
      const y = HZ + 20 + R() * R() * 1000
      if (Math.hypot(x / 300, (y - 50) / 230) < 1) continue
      flower(k, x, y, 0.7 + (y + 250) / 600, R.pick(PETALS))
    }
    for (let i = 0; i < 14; i++) {
      const y = HZ + 40 + i * 70 + R() * 30
      const x = -800 + R() * 400 + (i % 2) * 1100
      grassLine(k, [[x, y], [x + 120, y + 4], [x + 240, y]], { h: 14 + i, colors: [C.deep, C.pine], density: 0.7 })
    }
    grassLine(k, [[-120, 196], [0, 200], [120, 196]], { h: 12, colors: [C.deep, C.leaf], density: 0.5 })
    SPOTS.forEach(([x, y, s]) => k.scribble(ellipse(x, y + 2, 62 * s, 9 * s, 14), { color: C.pine, w: 6, p: 0.9, angle: 2, register: 0.2 }))
    k.scribble(ellipse(EV.x - 10, EV.y + 2, 70, 9, 14), { color: C.moss, w: 6, p: 0.9, angle: 2, register: 0.2 })
    S.portal()
    ringVeil(S, 'stone', AT, BR, [C.marigold, C.butter, C.ivory])
    ringRim(S, 'stonerim', AT, BR, C.ivory, { ink: 'sepia' })
    const G = S.puppet('ring', {
      rho: 1.02,
      animate: (t, rig) => {
        for (let i = 0; i < 8; i++) {
          const h = Math.max(0, Math.sin(t * 2.4 - i * 0.785))
          rig.set(`m${i}`, { ty: -12 * h * h * SPOTS[i][2], rot: 0.05 * Math.sin(t * 1.7 + i * 1.3) })
        }
      }
    })
    SPOTS.forEach(([x, y, s], i) => {
      G.rig.bone(`m${i}`, { at: [x, y] })
      G.ink.bind(G.rig.rigid(`m${i}`), () => G.ink.at({ x, y, s, flip: x > 0 }, () => RING[i](G.ink)))
    })
    const P = S.puppet('eevee', {
      rho: 1.03,
      animate: (t, rig) => {
        rig.set('root', { ty: 1.6 * Math.sin(t * 1.8) })
        rig.set('tail', { rot: 0.16 * Math.sin(t * 5.2) })
        rig.set('head', { rot: -0.2 + 0.07 * Math.sin(t * 1.3) })
      }
    })
    P.rig.get('root').at = [EV.x, EV.y]
    P.rig.bone('tail', { at: [EV.x - 30 * EV.s, EV.y - 16 * EV.s] })
    P.rig.bone('head', { at: [EV.x + 12 * EV.s, EV.y - 74 * EV.s] })
    P.ink.at(EV, () => eevee(P.ink, (name, fn) => P.ink.bind(P.rig.rigid(name), fn)))
    S.live('motes', { rho: 1 }, (q, t) => {
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * TAU + t * (i % 2 ? 0.6 : -0.45)
        const r = BR + 16 + 10 * Math.sin(t * 2 + i * 1.9)
        q.dot(AT[0] + Math.cos(a) * r, AT[1] + Math.sin(a) * r, 3 + (i % 3), { tool: 'wax', color: i % 2 ? C.ivory : C.marigold, p: 1.1, seed: i })
      }
      SPOTS.forEach(([x, y, s], i) => {
        const hx = x + (x > 0 ? -1 : 1) * 20 * s
        const hy = y - 150 * s
        const a = Math.atan2(hy - AT[1], hx - AT[0])
        const sx = AT[0] + Math.cos(a) * (BR + 10)
        const sy = AT[1] + Math.sin(a) * (BR + 10)
        for (let j = 0; j < 2; j++) {
          const u = (t * 0.22 + i * 0.37 + j * 0.5) % 1
          q.dot(lerp(sx, hx, u) + Math.sin(t * 3 + i + j) * 5, lerp(sy, hy, u) - Math.sin(u * Math.PI) * 26, 5.6 - u * 1.6, { tool: 'wax', color: TINT[i], p: 1.15, seed: 20 + i * 2 + j })
        }
      })
      for (let i = 0; i < 6; i++) {
        const a = Math.PI + 0.3 + (i / 5) * (Math.PI - 0.6)
        const s = 0.5 + 0.5 * Math.sin(t * 2.2 + i * 2.1)
        if (s < 0.4) continue
        const x = AT[0] + Math.cos(a) * 168
        const y = AT[1] + Math.sin(a) * 168
        q.pen([[x - 10 * s, y], [x + 10 * s, y]], { ink: 'white', w: 2.4, p: s, hand: 0, seed: 40 + i * 2 })
        q.pen([[x, y - 10 * s], [x, y + 10 * s]], { ink: 'white', w: 2.4, p: s, hand: 0, seed: 41 + i * 2 })
      }
      for (let i = 0; i < 4; i++) {
        const x = [-420, 400, -80, 330][i] + Math.sin(t * 0.5 + i * 2) * 70
        const y = [-60, 140, 300, -190][i] + Math.sin(t * 0.8 + i) * 34
        const f = Math.abs(Math.sin(t * 9 + i))
        const c = [C.ivory, C.butter, E.pink, C.ivory][i]
        q.wax([[x, y], [x - 9 * f - 2, y - 10]], { color: c, w: 7, p: 1.15, hand: 0, seed: 60 + i * 3 })
        q.wax([[x, y], [x + 9 * f + 2, y - 10]], { color: c, w: 7, p: 1.15, hand: 0, seed: 61 + i * 3 })
        q.pen([[x, y - 5], [x, y + 5]], { ink: 'night', w: 2, p: 0.7, hand: 0, seed: 62 + i * 3 })
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    for (const s of [-1, 1]) {
      bush(fr, s * 700, 560, 190, { colors: [C.pine, C.deep], n: 5, p: 1.1 })
      bush(fr, s * 560, 640, 130, { colors: [C.deep, C.pine], n: 4, p: 1.1 })
      for (let i = 0; i < 9; i++) flower(fr, s * (520 + R() * 300), 380 + R() * 180, 2.4, PETALS[i % 4])
    }
  }
}
