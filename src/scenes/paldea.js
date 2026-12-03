import { C } from '../kit/palette.js'
import { rng, TAU, lerp } from '../engine/rng.js'
import { arc, ellipse } from '../engine/geom.js'
import { bands, glow, ridge, grassLine, cloud } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim, twinkles } from '../kit/space.js'
import { M } from '../kit/mon.js'
import { koraidon, miraidon, cluster, crystal, P } from '../kit/mon-paldea.js'

const AT = [0, -44]
const BR = 116
const hole = roundHole(AT, BR, 'paldea')
const TOP = 244
const ROCK = '#3C4870'
const ROCKD = '#272E52'
const FALLS = [[-500, 70], [496, 60]]
const GLINTS = [[-400, -210, 12], [-430, -180, 9], [420, -256, 12], [460, -226, 9], [-150, 110, 12], [156, 100, 12], [-276, -190, 10], [296, -180, 10], [-40, 150, 9], [60, 130, 9], [-690, -140, 9], [700, -180, 9], [-250, 250, 8], [250, 250, 8]]

export default {
  id: 'paldea',
  name: 'The bottom of the crater',
  when: 'Paldea · Area Zero',
  mood: 'cosmic',
  ma: 0,
  ratio: 6,
  paper: '#1B2140',
  alt: 'Deep inside a great crater, misty waterfalls run down the rock and glittering crystals grow everywhere. A red dragon with a feather crest and a wheel on its chest stands on the left, a sleek violet dragon with glowing blue lines on the right. Between them a giant round crystal gem shines.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('crater', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -330, color: '#1C2450', w: 54, p: 0.9, len: 420 },
      { y0: -360, y1: -60, color: '#2B4A7A', w: 46, p: 0.85, len: 360 },
      { y0: -90, y1: TOP + 20, color: '#2F6F86', w: 38, p: 0.85, len: 320 }
    ])
    glow(k, AT[0], AT[1], [{ r: 130, color: C.ivory, p: 0.9 }, { r: 170, color: P.teraC, p: 0.8 }, { r: 240, color: C.lagoon, p: 0.7 }, { r: 330, color: '#2F6F86', p: 0.7 }], { r0: 124, r1: 330, w: 24, mix: 40, len: 150 })
    const wall = [[-840, -820], [-450, -820], [-410, -520], [-486, -280], [-440, -80], [-520, 110], [-470, 280], [-840, 280]]
    for (const f of [1, -1]) {
      const w = wall.map(([x, y], i) => [(i && i < 7 ? x + 50 : x) * f, y + (f < 0 ? -30 : 0)])
      k.scribble(w, { color: ROCK, w: 34, p: 1.1, angle: 80, register: 0.2 })
      k.scribble(w, { color: ROCKD, w: 26, p: 0.7, angle: 62, register: 0.4, coverage: 0.6 })
      k.pen(w.slice(1, 7), { ink: 'white', w: 2.4, p: 0.3 })
    }
    for (const [x, y, f] of [[-440, -130, 1], [-520, -330, 1], [446, -176, -1], [520, -380, -1]]) {
      k.scribble(ellipse(x, y, 110, 20, 18), { color: C.deep, w: 14, p: 1.1, angle: 3, register: 0.2 })
      grassLine(k, [[x - 100, y - 8], [x, y - 14], [x + 100, y - 8]], { colors: [C.leaf, C.moss], h: 18 })
      cluster(k, x + f * 30, y - 6, 0.6, x > 0 ? 1 : 0, f * 0.2)
    }
    for (const [x, y, sc, h] of [[-270, -318, 0.8, 1], [-120, -330, 0.55, 2], [150, -326, 0.6, 0], [290, -314, 0.85, 1]]) cluster(k, x, y, sc, h, Math.PI + (x > 0 ? 0.12 : -0.12))
    for (const [x, y1] of FALLS) {
      for (let i = 0; i < 6; i++) k.wax([[x - 26 + i * 10, -700], [x - 24 + i * 10, -200], [x - 28 + i * 10, y1 + 150]], { color: i % 2 ? C.mist : C.ivory, w: 12, p: 0.85, hand: 1.2 })
      cloud(k, x, TOP - 10, 70, { color: C.mist, p: 0.7, n: 4 })
    }
    for (const [x, y, s] of [[-250, -330, 80], [270, -360, 90], [0, -260, 110], [-300, 150, 70], [320, 140, 70]]) cloud(k, x, y, s, { color: '#4E7E9C', p: 0.5, n: 4 })
    ridge(k, [[-840, TOP - 8], [-500, TOP - 16], [-200, TOP], [0, TOP - 8], [200, TOP], [500, TOP - 16], [840, TOP - 6]], 900, { colors: [C.deep, C.pine, C.leaf], w: 34, p: 1.1, ps: [1.15, 0.6, 0.35], line: false })
    grassLine(k, [[-840, TOP - 8], [-500, TOP - 16], [-200, TOP], [0, TOP - 8], [200, TOP], [500, TOP - 16], [840, TOP - 6]], { colors: [C.leaf, C.moss, C.deep], h: 20, step: 7 })
    cluster(k, -590, TOP - 4, 1, 0, -0.1)
    cluster(k, 580, TOP - 4, 1, 1, 0.1)
    crystal(k, -96, TOP + 4, 205, 44, -0.4, P.teraC, P.teraCd)
    crystal(k, 96, TOP + 4, 212, 46, 0.4, P.teraP, P.teraPd)
    crystal(k, -52, TOP + 6, 172, 46, -0.18, P.teraG, P.teraGd)
    crystal(k, 52, TOP + 6, 176, 46, 0.18, P.teraC, P.teraCd)
    crystal(k, 0, TOP + 10, 166, 58, 0, P.teraP, P.teraPd)
    k.wax(arc(AT[0], AT[1], BR + 14, 0.5, Math.PI - 0.5, 16), { color: M.gold, w: 12, p: 1.15, hand: 0.6 })
    k.pen(arc(AT[0], AT[1], BR + 22, 0.5, Math.PI - 0.5, 16), { ink: 'white', w: 2.4, p: 0.5 })
    S.portal()
    const veil = ringVeil(S, 'orb', AT, BR, [P.teraCd, P.teraC, C.ivory])
    const hex = ellipse(AT[0], AT[1], 58, 58, 6)
    veil.pen([...hex, hex[0]], { ink: 'white', w: 2.6, p: 0.7, hand: 0.4 })
    for (const [x, y] of hex) veil.pen([[x, y], [AT[0] + (x - AT[0]) * 1.9, AT[1] + (y - AT[1]) * 1.9]], { ink: 'white', w: 2.4, p: 0.6, hand: 0.4 })
    veil.wax(arc(AT[0], AT[1], 84, 3.5, 4.4, 8), { color: C.ivory, w: 12, p: 1 })
    ringRim(S, 'orbrim', AT, BR, M.gold)
    const K = S.puppet('koraidon', { rho: 1.04, animate: (t, rig) => rig.set('root', { ty: 3 * Math.sin(t * 1.2), rot: 0.015 * Math.sin(t * 0.8) }) })
    K.rig.bone('turn', { at: [-320, TOP] })
    K.rig.get('root').at = [-320, TOP]
    K.ink.at({ x: -345, y: TOP + 2, s: 0.95 }, () => koraidon(K.ink))
    const I = S.puppet('miraidon', { rho: 1.04, animate: (t, rig) => rig.set('root', { ty: 3 * Math.sin(t * 1.2 + 2), rot: 0.015 * Math.sin(t * 0.8 + 1) }) })
    I.rig.bone('turn', { at: [320, TOP] })
    I.rig.get('root').at = [320, TOP]
    I.ink.at({ x: 345, y: TOP + 2, s: 0.95, flip: true }, () => miraidon(I.ink))
    S.live('shine', { rho: 1 }, (q, t) => {
      twinkles(q, t, GLINTS, 0)
      for (let i = 0; i < 26; i++) {
        const F = rng('paldea-spark', i)
        const u = (t * (0.08 + 0.1 * F()) + F()) % 1
        const x = -520 + F() * 1040 + Math.sin(t * 0.9 + i) * 14
        q.dot(x, lerp(TOP, -280, u), 3 + F() * 3, { tool: 'wax', color: [P.teraC, P.teraP, P.teraG][i % 3], p: Math.sin(u * Math.PI), seed: 40 + i })
      }
      FALLS.forEach(([x, y1], j) => {
        for (let i = 0; i < 16; i++) {
          const F = rng('paldea-fall', j, i)
          const u = (t * (0.5 + 0.3 * F()) + F()) % 1
          const y = lerp(-340, y1 + 150, u)
          const xx = x - 28 + F() * 56
          q.wax([[xx, y], [xx, y + 40 + 30 * F()]], { color: C.ivory, w: 3 + 2 * F(), p: 0.9, hand: 0, seed: 80 + j * 20 + i })
        }
      })
      const u = 0.5 + 0.5 * Math.sin(t * 1.8)
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU - t * 0.3
        const r = BR + 34 + 8 * u
        q.dot(AT[0] + Math.cos(a) * r, AT[1] + Math.sin(a) * r * 0.98, 3 + (i % 2), { tool: 'wax', color: i % 2 ? P.teraC : C.ivory, p: 0.4 + 0.6 * u, seed: 130 + i })
      }
    })
    const fr = S.layer('front', { rho: 1.3 })
    cluster(fr, -610, 430, 1.3, 2, -0.15)
    cluster(fr, 620, 440, 1.3, 0, 0.15)
    cluster(fr, -230, 440, 0.9, 1, 0.1)
    cluster(fr, 240, 446, 0.9, 2, -0.1)
  }
}
