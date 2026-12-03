import { C } from '../kit/palette.js'
import { rng } from '../engine/rng.js'
import { ellipse, arc } from '../engine/geom.js'
import { bands, ridge, glow, streak } from '../kit/paint.js'
import { roundHole, ringRim, stars, twinkles, NIGHT } from '../kit/space.js'
import { part } from '../kit/mon.js'
import { darkrai, cresselia, D } from '../kit/mon-darkrai.js'

const AT = [0, -148]
const BR = 116
const hole = roundHole(AT, BR, 'darkrai')
const SEA = 150
const ISLE = 252
const DK = { x: -176, y: 56, s: 1 }
const CR = { x: 165, y: 90, s: 0.88 }
const GLOOM = '#231C3A'
const PLUM = '#33284F'
const ROCK = '#2A2438'
const TW = [[150, -300, 11], [300, -250, 10], [440, -310, 12], [500, -140, 9], [330, -90, 9], [250, -180, 8], [-300, -280, 8], [-460, -160, 7], [120, 20, 8], [420, 40, 9]]
const dkBob = (t) => 7 * Math.sin(t * 1.1)
const crBob = (t) => 8 * Math.sin(t * 0.9 + 2)

function deadTree(k, x, y, h, lean) {
  const top = [x + lean * h, y - h]
  k.wax([[x, y], [x + lean * h * 0.4, y - h * 0.5], top], { color: D.black, w: 8, p: 1.15, hand: 0.7 })
  for (const [u, dx, dy] of [[0.5, -0.4, -0.3], [0.7, 0.42, -0.26], [1, -0.26, -0.3], [1, 0.3, -0.22]]) {
    const b = [x + lean * h * u, y - h * u]
    k.wax([b, [b[0] + dx * h * 0.6, b[1] + dy * h * 0.6], [b[0] + dx * h, b[1] + dy * h * 1.5]], { color: D.black, w: 4.5, p: 1.15, hand: 0.6 })
  }
  k.pen([[x + 4, y], [x + 4 + lean * h * 0.4, y - h * 0.5], [top[0] + 3, top[1]]], { ink: 'white', w: 1.8, p: 0.3 })
}

function roundTree(k, x, y, r) {
  k.wax([[x, y], [x, y - r * 1.2]], { color: C.bark, w: 5, p: 1.15 })
  part(k, ellipse(x, y - r * 1.9, r, r * 1.05, 14), C.lagoon, { raw: true, w: 8, tint: C.ivory, tp: 0.6, cover: 0.4, ink: 'white', lp: 0.4 })
}

export default {
  id: 'darkrai',
  name: 'Two moons',
  when: 'Sinnoh · Fullmoon and Newmoon Island',
  mood: 'dark',
  ma: 0,
  ratio: 6,
  paper: NIGHT,
  center: [0, -20],
  alt: 'A night sea under a moon that is half dark and half bright. On the left, over a jagged black island of dead trees, floats a black wraith with white smoke for hair, a red jagged collar, a single blue eye and a tattered cloak. On the right, over a gentle green island, glides a blue swan-like creature with a yellow head and glowing pink crescent rings for wings.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('night', { rho: 1 })
    bands(k, -820, 10, [
      { y0: -800, y1: -380, color: GLOOM, w: 54, p: 1, len: 380 },
      { y0: -410, y1: -120, color: PLUM, w: 46, p: 1, len: 340 },
      { y0: -150, y1: SEA + 10, color: '#4A3A6A', w: 36, p: 1, len: 300 }
    ])
    bands(k, 24, 820, [
      { y0: -800, y1: -380, color: '#1B2A5A', w: 54, p: 0.95, len: 380 },
      { y0: -410, y1: -120, color: '#2A3F7A', w: 46, p: 1, len: 340 },
      { y0: -150, y1: SEA + 10, color: '#4A6AA8', w: 36, p: 1, len: 300 }
    ])
    for (const [x, y, l] of [[-520, -300, 260], [-300, -200, 200], [-600, -60, 240], [-380, 60, 180], [-140, -330, 160]]) streak(k, x, y, l, { color: D.black, under: PLUM, n: 5, h: 10, p: 0.9 })
    for (const [x, y, l] of [[520, -230, 260], [330, -330, 180], [600, -30, 220], [400, 100, 170]]) streak(k, x, y, l, { color: D.pink, under: D.lilac, n: 4, h: 7, p: 0.7 })
    stars(k, 'darkrai', 170, { r: 3, skip: (x, y) => y > SEA - 16 || Math.hypot(x - AT[0], y - AT[1]) < 210 || (x < 0 && Math.sin(x * 12.9 + y * 78.2) > -0.5) })
    glow(k, AT[0], AT[1], [{ r: 124, color: C.ivory, p: 1 }, { r: 142, color: C.mist, p: 0.8 }, { r: 176, color: '#4A6AA8', p: 0.6 }], { a0: -Math.PI / 2, a1: Math.PI / 2, r0: 122, r1: 180, w: 18, mix: 24, len: 110 })
    glow(k, AT[0], AT[1], [{ r: 126, color: D.black, p: 1.1 }, { r: 160, color: GLOOM, p: 0.9 }, { r: 190, color: PLUM, p: 0.5 }], { a0: Math.PI / 2, a1: Math.PI * 1.5, r0: 122, r1: 192, w: 18, mix: 20, len: 110 })
    bands(k, -820, 10, [
      { y0: SEA, y1: 820, color: '#1E1A38', w: 34, p: 1.05, len: 340 },
      { y0: SEA + 6, y1: 420, color: '#4A3A6A', w: 5, p: 0.7, len: 120, n: 9 }
    ])
    bands(k, -10, 820, [
      { y0: SEA, y1: 820, color: '#24407A', w: 34, p: 1.05, len: 340 },
      { y0: SEA + 6, y1: 420, color: C.mist, w: 5, p: 0.75, len: 120, n: 9 }
    ])
    const R = rng('darkrai-path')
    for (let i = 0; i < 12; i++) {
      const y = SEA + 8 + i * 13
      const l = 26 + i * 5 + R() * 20
      k.wax([[4, y], [4 + l, y + (R() - 0.5) * 4]], { color: i % 3 ? C.ivory : C.butter, w: 6, p: 1, hand: 0.6 })
      k.wax([[-4, y], [-4 - l, y + (R() - 0.5) * 4]], { color: D.black, w: 6, p: 1, hand: 0.6 })
    }
    ridge(k, [[-820, SEA + 6], [-740, SEA - 30], [-640, SEA - 10], [-560, SEA + 8]], SEA + 12, { colors: [D.black, GLOOM], w: 16, p: 1.1, line: false })
    ridge(k, [[540, SEA + 8], [640, SEA - 24], [740, SEA - 12], [820, SEA + 6]], SEA + 12, { colors: ['#3A5A9A', '#2A3F7A'], w: 16, p: 1.1, line: false })
    k.scribble(ellipse(-196, ISLE + 10, 150, 10, 16), { color: D.black, w: 7, p: 1, angle: 2, register: 0.2 })
    part(k, [[-340, ISLE], [-322, ISLE - 38], [-296, ISLE - 26], [-268, ISLE - 62], [-236, ISLE - 34], [-204, ISLE - 54], [-170, ISLE - 30], [-132, ISLE - 44], [-100, ISLE - 20], [-58, ISLE]], ROCK, { raw: true, w: 10, tint: D.black, tp: 0.7, ink: 'white', lp: 0.35 })
    for (const [a, b] of [[[-268, ISLE - 60], [-280, ISLE - 8]], [[-204, ISLE - 52], [-196, ISLE - 6]], [[-132, ISLE - 42], [-144, ISLE - 6]]]) k.pen([a, b], { ink: 'white', w: 1.8, p: 0.3 })
    deadTree(k, -306, ISLE - 30, 58, -0.12)
    deadTree(k, -92, ISLE - 20, 46, 0.16)
    k.scribble(ellipse(196, ISLE + 10, 150, 10, 16), { color: C.mist, w: 6, p: 0.7, angle: 2, register: 0.2 })
    part(k, [[52, ISLE], [90, ISLE - 30], [150, ISLE - 46], [232, ISLE - 42], [300, ISLE - 24], [342, ISLE]], '#6FA88A', { w: 11, tint: C.ivory, tp: 0.5, cover: 0.4, ink: 'white', lp: 0.4 })
    k.wax([[58, ISLE - 2], [130, ISLE + 3], [260, ISLE + 2], [338, ISLE - 2]], { color: C.sand, w: 8, p: 1.1, hand: 0.6 })
    roundTree(k, 100, ISLE - 30, 15)
    roundTree(k, 290, ISLE - 24, 13)
    roundTree(k, 318, ISLE - 12, 10)
    for (let i = 0; i < 12; i++) k.dot(120 + R() * 170, ISLE - 12 - R() * 24, 2.6, { tool: 'wax', color: i % 2 ? D.pink : C.ivory, p: 1.15 })
    for (const [x, y, r, dark] of [[-170, 400, 30, 1], [-250, 520, 44, 1], [150, 430, 28, 0], [260, 560, 40, 0]]) {
      part(k, [[x - r, y], [x - r * 0.5, y - r * 0.9], [x, y - r * 0.5], [x + r * 0.4, y - r * 1.2], [x + r, y]], dark ? ROCK : '#7C8CB0', { raw: true, w: 8, tint: dark ? D.black : C.mist, tp: 0.6, ink: 'white', lp: 0.4 })
      k.pen([[x - r - 10, y + 4], [x + r + 10, y + 5]], { ink: 'white', w: 2, p: dark ? 0.4 : 0.8 })
    }
    S.portal()
    const v = S.layer('moon', { rho: 1, veil: true, undraw: [0.16, 0.56] })
    v.wax([[AT[0] - 8, AT[1] - BR + 6], [AT[0] - 8, AT[1] + BR - 6]], { color: D.black, w: 18, p: 1.1, hand: 0.5 })
    v.wax([[AT[0] + 8, AT[1] - BR + 6], [AT[0] + 8, AT[1] + BR - 6]], { color: C.ivory, w: 18, p: 1.1, hand: 0.5 })
    for (let pass = 0; pass < 2; pass++) {
      for (let r = BR - 6 - pass * 8; r > 0; r -= 17) {
        const d = Math.min(1.2, 7 / r)
        const o = { w: pass ? 14 : 31, p: pass ? 0.4 : 1.1, hand: 1, boil: 0.2 }
        v.wax(arc(AT[0], AT[1], r, Math.PI / 2 + d, Math.PI * 1.5 - d, 16), { ...o, color: pass ? D.soot : D.black })
        v.wax(arc(AT[0], AT[1], r, -Math.PI / 2 + d, Math.PI / 2 - d, 16), { ...o, color: pass ? C.butter : C.ivory })
      }
    }
    for (const [x, y, r] of [[52, -40, 16], [70, 26, 11], [30, 60, 8], [84, -8, 6]]) v.ellipse(AT[0] + x, AT[1] + y, r, r * 0.9, { tool: 'wax', color: C.stone, w: 4.5, p: 0.9 })
    for (const [x, y, r] of [[-50, -30, 15], [-66, 34, 10], [-28, 56, 7]]) v.ellipse(AT[0] + x, AT[1] + y, r, r * 0.9, { tool: 'wax', color: '#4A4266', w: 4, p: 0.8 })
    ringRim(S, 'moonrim', AT, BR, C.ivory)
    S.live('mare', { rho: 1 }, (q, t) => {
      for (let i = 0; i < 9; i++) {
        const F = rng('darkrai-wisp', i)
        const u = (t * (0.16 + 0.1 * F()) + F()) % 1
        const x = DK.x + (F() - 0.5) * 90 - u * 30
        const y = DK.y + 96 + u * 70 + dkBob(t)
        const w = Math.sin(t * 2 + i * 1.7) * 8
        q.wax([[x, y], [x + w, y + 12], [x - w * 0.6, y + 26]], { color: i % 3 ? D.black : D.soot, w: 7 - 4 * u, p: 1.1 * (1 - u), hand: 0.5, seed: i })
      }
    })
    const DP = S.puppet('darkrai', {
      rho: 1.03,
      animate: (t, rig) => {
        rig.set('root', { ty: dkBob(t), rot: 0.025 * Math.sin(t * 0.8) })
        rig.set('hair', { rot: 0.1 * Math.sin(t * 1.7) })
        rig.set('cloak', { rot: 0.06 * Math.sin(t * 1.3 + 1), sx: 1 + 0.05 * Math.sin(t * 2.1) })
      }
    })
    DP.rig.bone('turn', { at: [DK.x, DK.y] })
    DP.rig.get('root').at = [DK.x, DK.y]
    DP.rig.bone('hair', { at: [DK.x, DK.y - 62 * DK.s] })
    DP.rig.bone('cloak', { at: [DK.x, DK.y + 12 * DK.s] })
    DP.ink.at(DK, () => darkrai(DP.ink, (name, fn) => DP.ink.bind(DP.rig.rigid(name), fn)))
    const CP = S.puppet('cresselia', {
      rho: 1.03,
      animate: (t, rig) => {
        rig.set('root', { ty: crBob(t), rot: 0.03 * Math.sin(t * 0.9 + 0.5) })
        rig.set('ringA', { rot: 0.07 * Math.sin(t * 1.4) })
        rig.set('ringB', { rot: -0.07 * Math.sin(t * 1.4 + 1) })
        rig.set('ringC', { rot: 0.06 * Math.sin(t * 1.4 + 2) })
      }
    })
    CP.rig.bone('turn', { at: [CR.x, CR.y] })
    CP.rig.get('root').at = [CR.x, CR.y]
    for (const n of ['ringA', 'ringB', 'ringC']) CP.rig.bone(n, { at: [CR.x + 10 * CR.s, CR.y + 10 * CR.s] })
    CP.ink.at(CR, () => cresselia(CP.ink, (name, fn) => CP.ink.bind(CP.rig.rigid(name), fn)))
    S.live('dream', { rho: 1 }, (q, t) => {
      twinkles(q, t, TW, 0)
      for (let i = 0; i < 14; i++) {
        const F = rng('darkrai-dust', i)
        const u = (t * (0.1 + 0.1 * F()) + F()) % 1
        const x = CR.x - 60 + F() * 150 + Math.sin(t * 1.5 + i) * 8
        const y = CR.y - 40 + F() * 80 + u * 120 + crBob(t) * (1 - u)
        q.dot(x, y, 2.4 + 2 * F(), { tool: 'wax', color: [D.pink, D.glow, C.ivory][i % 3], p: 1.1 * (1 - u), seed: 30 + i })
      }
      for (let i = 0; i < 12; i++) {
        const F = rng('darkrai-wave', i)
        const x = -500 + F() * 1000 + Math.sin(t * 0.7 + i) * 22
        const y = SEA + 14 + F() * 120
        const s = 0.5 + 0.5 * Math.sin(t * 1.4 + i * 2)
        q.wax([[x - 22, y], [x - 7, y - 3 - 2 * s], [x + 8, y - 3 - 2 * s], [x + 22, y]], { color: x > 0 ? C.ivory : '#6A5A90', w: 3.4, p: 0.3 + 0.6 * s, hand: 0.3, seed: 50 + i })
      }
      for (let i = 0; i < 6; i++) {
        const s = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.9)
        const y = SEA + 14 + i * 22
        q.wax([[6, y], [30 + 30 * s + i * 6, y]], { color: C.ivory, w: 4, p: 0.4 + 0.6 * s, hand: 0.3, seed: 70 + i })
      }
      const e = 0.5 + 0.5 * Math.sin(t * 2.2)
      const ex = DK.x + 8 * DK.s
      const ey = DK.y - 74 * DK.s + dkBob(t)
      q.pen([[ex - 7 * e, ey], [ex + 7 * e, ey]], { color: D.eye, body: 0.9, w: 2, p: 0.9, hand: 0, seed: 80 })
      q.pen([[ex, ey - 6 * e], [ex, ey + 6 * e]], { color: D.eye, body: 0.9, w: 2, p: 0.9, hand: 0, seed: 81 })
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 440], [-740, 380], [-640, 420], [-560, 400], [-430, 600]], 900, { colors: [D.black, GLOOM], w: 34, p: 1.1, ps: [1.15, 0.5], line: false })
    ridge(fr, [[430, 600], [560, 440], [720, 392], [900, 430]], 900, { colors: ['#1B2A5A', '#2A3F7A'], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
  }
}
