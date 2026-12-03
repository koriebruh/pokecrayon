import { C } from '../kit/palette.js'
import { rng, TAU } from '../engine/rng.js'
import { ellipse, arc } from '../engine/geom.js'
import { bands, glow } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim, twinkles, NIGHT } from '../kit/space.js'
import { part } from '../kit/mon.js'
import { lucario, greninja, garchomp, gardevoir, mimikyu, H } from '../kit/mon-heroes.js'

const AT = [0, -120]
const BR = 116
const hole = roundHole(AT, BR, 'heroes')
const TOP = -324
const WALL = -40
const LINE = -8
const LU = { x: 0, y: 246, s: 0.9 }
const GR = { x: -232, y: -100, s: 0.92 }
const GC = { x: 196, y: 178, s: 0.8, flip: true }
const GV = { x: -222, y: 204, s: 1.05 }
const MI = { x: 118, y: 254, s: 0.95 }
const FANS = [C.ivory, C.scarlet, C.marigold, C.sky, C.rose, C.butter, C.lagoon, C.peach, H.aura]
const FLASH = [[-520, -230, 12], [-380, -90, 10], [-300, -280, 11], [-170, -60, 9], [200, -70, 10], [330, -250, 12], [420, -120, 10], [540, -200, 11], [160, -290, 9], [-450, -160, 9]]
const at = (P, x, y) => [P.x + x * P.s * (P.flip ? -1 : 1), P.y + y * P.s]

function lamps(k, x) {
  for (const tx of [-140, 0, 140]) {
    const to = [-x * 0.25 + tx, 300]
    k.wax([[x, -276], [x + (to[0] - x) * 0.5, 10], to], { color: C.butter, w: 70, p: 0.2, hand: 0.4 })
  }
  part(k, [[x - 66, -300], [x + 66, -300], [x + 60, -252], [x - 60, -252]], '#2A2E48', { raw: true, w: 9, ink: 'white', lp: 0.4 })
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) k.scribble(ellipse(x - 46 + i * 23, -288 + j * 22, 8, 7, 10), { color: j ? C.butter : C.ivory, w: 6, p: 1.15, register: 0 })
}

export default {
  id: 'heroes',
  name: 'Crowd favorites',
  when: 'Today · a stadium',
  mood: 'clash',
  ma: 0,
  ratio: 6,
  paper: NIGHT,
  center: [0, 0],
  alt: 'A floodlit stadium at night, its stands full of tiny colored fans. On the grass a blue and black jackal lifts a huge glowing blue sphere over its head. A dark blue frog ninja with a pink scarf leaps with a star of water, a slender white and green figure in a gown stands on the left, a big blue land shark with a red belly roars on the right, and a small ragged yellow costume with a scribbled face hops in front.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('stadium', { rho: 1 })
    const R = rng('heroes-stadium')
    bands(k, -820, 820, [
      { y0: -800, y1: -560, color: '#161D38', w: 54, p: 0.9, len: 420 },
      { y0: -580, y1: TOP - 30, color: C.navy, w: 48, p: 1, len: 380 },
      { y0: TOP - 50, y1: TOP, color: '#23273E', w: 24, p: 1.15, len: 360 },
      { y0: TOP, y1: WALL, color: '#46507A', w: 40, p: 1.1, len: 360 },
      { y0: TOP + 10, y1: WALL - 10, color: '#59649A', w: 22, p: 0.5, len: 280, n: 6 }
    ])
    for (let i = 0; i < 30; i++) k.dot(-800 + R() * 1600, -780 + R() * 380, 2 + R() * 2.5, { tool: 'wax', color: C.ivory, p: 0.8 })
    for (let y = TOP + 40; y < WALL; y += 40) k.wax([[-820, y], [820, y]], { color: '#2C3358', w: 4, p: 1, hand: 0.5 })
    for (let y = TOP + 14; y < WALL - 6; y += 16) {
      for (let x = -812 + R() * 10; x < 820; x += 13 + R() * 6) {
        if (Math.hypot(x - AT[0], y - AT[1]) < 150) continue
        k.dot(x, y + (R() - 0.5) * 5, 3.6 + R() * 1.6, { tool: 'wax', color: R.pick(FANS), p: 0.85 + R() * 0.3 })
      }
    }
    for (const x of [-390, 390]) lamps(k, x)
    for (let i = 0; i < 19; i++) {
      const x = -820 + i * 88
      k.scribble([[x, WALL - 2], [x + 84, WALL - 2], [x + 84, LINE - 6], [x, LINE - 6]], { color: [C.scarlet, C.ivory, C.marigold, C.ivory, H.auraD][i % 5], w: 10, p: 1.15, angle: 4, register: 0 })
      k.pen([[x + 86, WALL - 2], [x + 86, LINE - 6]], { ink: 'night', w: 2.2, p: 0.6 })
      if (i % 5 === 1 || i % 5 === 3) k.scribble(arc(x + 42, (WALL + LINE) / 2 - 4, 10, Math.PI, TAU, 8), { color: C.scarlet, w: 5, p: 1.15, register: 0 })
    }
    bands(k, -840, 840, [{ y0: LINE + 26, y1: 810, color: C.deep, w: 60, p: 1.15, len: 300 }])
    for (let i = 0; i < 9; i++) {
      const y0 = LINE - 8 + i * 92
      bands(k, -820, 820, [{ y0, y1: y0 + 94, color: i % 2 ? '#5C9647' : C.leaf, w: 34, p: 1.12, len: 380 }])
    }
    bands(k, -820, 820, [{ y0: LINE + 20, y1: 800, color: C.deep, w: 16, p: 0.25, len: 240, n: 12 }])
    k.wax([[-820, LINE], [820, LINE]], { color: C.ivory, w: 6, p: 1.1, hand: 0.4 })
    k.wax([[0, LINE], [2, 800]], { color: C.ivory, w: 7, p: 1.1, hand: 0.4 })
    k.ellipse(0, 236, 340, 96, { tool: 'wax', color: C.ivory, w: 7, p: 1.1, n: 40 })
    for (const s of [-1, 1]) k.wax([[s * 820, 120], [s * 640, 120], [s * 600, 420], [s * 820, 440]], { color: C.ivory, w: 6, p: 1, hand: 0.4 })
    glow(k, AT[0], AT[1], [{ r: 122, color: C.ivory, p: 1.1 }, { r: 138, color: H.aura, p: 1.05 }, { r: 168, color: H.auraD, p: 0.8 }], { r0: 120, r1: 172, w: 13, mix: 12, len: 90 })
    k.scribble(ellipse(0, LU.y + 2, 130, 24, 20), { color: H.aura, w: 12, p: 0.55, angle: 3, register: 0.4 })
    for (const [x, y, r] of [[LU.x, LU.y, 62], [GC.x + 20, GC.y, 96], [GV.x, GV.y, 50], [MI.x, MI.y, 40], [GR.x, 40, 50]]) k.scribble(ellipse(x, y + 3, r, 8, 14), { color: C.pine, w: 6, p: 1, angle: 2, register: 0.2 })
    S.portal()
    ringVeil(S, 'aura', AT, BR, [H.auraD, H.aura, C.ivory])
    ringRim(S, 'aurarim', AT, BR, C.ivory)
    const binder = (P) => (name, fn) => P.ink.bind(P.rig.rigid(name), fn)
    const V = S.puppet('gardevoir', { rho: 1.02, animate: (t, rig) => rig.set('root', { ty: 3 * Math.sin(t * 1.3), rot: 0.025 * Math.sin(t * 0.9) }) })
    V.rig.get('root').at = [GV.x, GV.y - 80]
    V.ink.at(GV, () => gardevoir(V.ink))
    const D = S.puppet('garchomp', {
      rho: 1.03,
      animate: (t, rig) => {
        rig.set('root', { rot: 0.02 * Math.sin(t * 1.1) })
        rig.set('head', { rot: 0.07 * Math.sin(t * 1.6) })
        rig.set('arm', { rot: 0.2 * Math.sin(t * 2.2) })
      }
    })
    D.rig.get('root').at = [GC.x, GC.y]
    D.rig.bone('head', { at: at(GC, 14, -178) })
    D.rig.bone('arm', { at: at(GC, 12, -130) })
    D.ink.at(GC, () => garchomp(D.ink, binder(D)))
    const N = S.puppet('greninja', {
      rho: 1.03,
      animate: (t, rig) => {
        rig.set('root', { ty: 9 * Math.sin(t * 1.6), rot: 0.05 * Math.sin(t * 1.6 + 1) })
        rig.set('scarf', { rot: 0.14 * Math.sin(t * 4.4) })
        rig.set('star', { rot: t * 5 })
      }
    })
    N.rig.get('root').at = [GR.x, GR.y]
    N.rig.bone('scarf', { at: at(GR, 20, -34) })
    N.rig.bone('star', { at: at(GR, -6, -126) })
    N.ink.at(GR, () => greninja(N.ink, binder(N)))
    const L = S.puppet('lucario', {
      rho: 1.03,
      animate: (t, rig) => {
        rig.set('root', { ty: 1.5 * Math.sin(t * 2) })
        rig.set('arms', { ty: -2.5 * Math.sin(t * 2), sx: 1 + 0.02 * Math.sin(t * 4) })
        rig.set('head', { rot: 0.05 * Math.sin(t * 1.2) })
      }
    })
    L.rig.get('root').at = [LU.x, LU.y]
    L.rig.bone('arms', { at: at(LU, 0, -160) })
    L.rig.bone('head', { at: at(LU, 0, -172) })
    L.ink.at(LU, () => lucario(L.ink, binder(L)))
    const M = S.puppet('mimikyu', {
      rho: 1.04,
      animate: (t, rig) => {
        rig.set('root', { ty: -9 * Math.abs(Math.sin(t * 2.6)), rot: 0.06 * Math.sin(t * 2.6) })
        rig.set('ear', { rot: 0.22 * Math.sin(t * 2.6 + 1) })
      }
    })
    M.rig.get('root').at = [MI.x, MI.y]
    M.rig.bone('ear', { at: at(MI, 14, -68) })
    M.ink.at(MI, () => mimikyu(M.ink, binder(M)))
    S.live('sparks', { rho: 1 }, (q, t) => {
      for (let i = 0; i < 4; i++) {
        const a = t * (i % 2 ? 1.3 : -1) + (i / 4) * TAU
        q.wax(arc(AT[0], AT[1], BR + 22 + i * 9, a, a + 1.2, 8), { color: i % 2 ? C.ivory : H.aura, w: 6, p: 1, hand: 0.3, seed: i })
      }
      for (let i = 0; i < 14; i++) {
        const F = rng('heroes-mote', i)
        const u = (t * (0.25 + 0.2 * F()) + F()) % 1
        const a = F() * TAU + t * 0.3
        const r = BR + 150 - 140 * u
        q.dot(AT[0] + Math.cos(a) * r, AT[1] + Math.sin(a) * r, 2.5 + 3 * u, { tool: 'wax', color: i % 3 ? H.aura : C.ivory, p: 0.4 + 0.7 * u, seed: 10 + i })
      }
      twinkles(q, t * 3, FLASH, 30)
      for (const d of [-1, 1]) {
        const a = -Math.PI / 2 + d * (0.35 + 0.3 * Math.sin(t * 0.6 + d))
        const x = d * 250
        q.wax([[x, TOP - 30], [x + Math.cos(a) * 240, TOP - 30 + Math.sin(a) * 240], [x + Math.cos(a) * 470, TOP - 30 + Math.sin(a) * 470]], { color: C.mist, w: 46, p: 0.22, hand: 0.2, boil: 0, seed: 80 + d })
      }
      const sx = GR.x - 6 * GR.s
      const sy = GR.y - 126 * GR.s + 9 * Math.sin(t * 1.6)
      for (let i = 0; i < 6; i++) {
        const a = t * 5 + (i / 6) * TAU
        const u = (t * 1.5 + i / 6) % 1
        q.dot(sx + Math.cos(a) * (30 + 26 * u), sy + Math.sin(a) * (30 + 26 * u), 3.4 - 2 * u, { tool: 'wax', color: i % 2 ? C.ivory : H.aura, p: 1.1 - u * 0.6, seed: 60 + i })
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    for (const s of [-1, 1]) {
      part(fr, [[s * 900, 470], [s * 430, 560], [s * 430, 900], [s * 900, 900]], '#23273E', { raw: true, w: 30, line: false })
      for (let i = 0; i < 9; i++) {
        const x = s * (450 + i * 52)
        const y = 548 - i * 9 + R() * 14
        fr.scribble(ellipse(x, y, 24, 28, 12), { color: i % 2 ? '#161D38' : '#2C3358', w: 12, p: 1.15, register: 0 })
        fr.wax([[x - 26, y - 22], [x, y - 34], [x + 26, y - 22]], { color: R.pick(FANS), w: 8, p: 1, hand: 0.5 })
      }
    }
  }
}
