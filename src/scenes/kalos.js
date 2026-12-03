import { C } from '../kit/palette.js'
import { rng, TAU } from '../engine/rng.js'
import { ellipse, arc } from '../engine/geom.js'
import { bands, ridge, cloud, glow, pebbles, grassLine } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim, twinkles } from '../kit/space.js'
import { part, M } from '../kit/mon.js'
import { xerneas, yveltal, yveltalWing, GEMS, K } from '../kit/mon-kalos.js'

const AT = [0, -40]
const BR = 116
const hole = roundHole(AT, BR, 'kalos')
const GROUND = 232
const X = { x: -392, y: 268, s: 0.88 }
const Y = { x: 370, y: 0, s: 0.68 }

function petal(k, a, r0, r1, wd) {
  k.at({ x: AT[0], y: AT[1], rot: a }, () => {
    const m = r0 + (r1 - r0) * 0.42
    part(k, [[r0, -wd * 0.36], [m, -wd * 0.5], [r1, 0], [m, wd * 0.5], [r0, wd * 0.36]], K.crystal, { raw: true, w: 14, ink: 'night', lp: 0.55 })
    k.scribble([[r0, -wd * 0.36], [m, -wd * 0.5], [r1, 0], [r0, 0]], { color: M.mew, w: 10, p: 0.75, angle: 30, register: 0.2 })
    k.scribble([[m, wd * 0.5], [r1, 0], [m, 0]], { color: C.rose, w: 8, p: 0.6, angle: -40, register: 0.2 })
    k.wax([[r0 + 12, wd * 0.2], [m, wd * 0.28]], { color: C.ivory, w: 7, p: 1.1 })
    k.pen([[r0, 0], [r1, 0]], { color: M.magenta, body: 0.8, w: 2.6, p: 0.8 })
    k.pen([[m, -wd * 0.5], [m + 14, 0], [m, wd * 0.5]], { color: M.magenta, body: 0.8, w: 2.4, p: 0.7 })
  })
}

function stone(k, x, y, h, w, dark) {
  const poly = [[x - w / 2, y], [x - w * 0.42, y - h * 0.78], [x - w * 0.1, y - h], [x + w * 0.36, y - h * 0.9], [x + w / 2, y]]
  part(k, poly, dark ? C.ash : C.stone, { raw: true, w: Math.max(5, w * 0.3), tint: dark ? C.slate : C.ivory, tp: 0.5, ink: 'night', lp: 0.6 })
  k.hatch([[x + w * 0.1, y], [x + w * 0.1, y - h * 0.9], [x + w * 0.36, y - h * 0.9], [x + w / 2, y]], { angle: -55, gap: 5, p: 0.45, w: 2, ink: 'night' })
}

function house(k, x, y, s, dead) {
  part(k, [[x - 15 * s, y], [x - 15 * s, y - 16 * s], [x + 15 * s, y - 16 * s], [x + 15 * s, y]], dead ? C.stone : C.ivory, { raw: true, w: 5, ink: 'night', lp: 0.5 })
  part(k, [[x - 19 * s, y - 15 * s], [x, y - 32 * s], [x + 19 * s, y - 15 * s]], dead ? C.slate : C.clay, { raw: true, w: 5, ink: 'night', lp: 0.5 })
}

export default {
  id: 'kalos',
  name: 'The ultimate weapon',
  when: 'Kalos · Geosenge',
  mood: 'clash',
  ma: 0,
  ratio: 6,
  center: [0, -20],
  alt: 'A giant crystal flower with three pink petals has burst out of a village of standing stones and fires a beam of light into the sky. On the left a blue stag with rainbow antlers stands in green meadows for life; on the right a red and black bird shaped like the letter Y hovers over grey ash for destruction.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('land', { rho: 1 })
    bands(k, -820, 10, [
      { y0: -800, y1: -340, color: C.dusk, w: 54, p: 0.9, len: 380 },
      { y0: -370, y1: -90, color: C.sky, w: 46, p: 0.9, len: 340 },
      { y0: -120, y1: GROUND + 20, color: C.mist, w: 36, p: 0.9, len: 300 },
      { y0: 100, y1: GROUND, color: C.butter, w: 22, p: 0.45, len: 240, n: 3 }
    ])
    bands(k, -10, 820, [
      { y0: -800, y1: -340, color: '#59606E', w: 54, p: 0.95, len: 380 },
      { y0: -370, y1: -90, color: C.ash, w: 46, p: 0.9, len: 340 },
      { y0: -120, y1: GROUND + 20, color: '#D8CDBE', w: 36, p: 0.9, len: 300 },
      { y0: 80, y1: GROUND, color: C.rose, w: 22, p: 0.4, len: 240, n: 3 }
    ])
    const R = rng('kalos-sky')
    for (let i = 0; i < 5; i++) cloud(k, -740 + i * 120 + R() * 40, -230 - (i % 2) * 130 - R() * 40, 60 + R() * 30, { color: C.ivory, shade: C.sky, p: 0.9, n: 4 })
    for (let i = 0; i < 6; i++) cloud(k, 190 + i * 110 + R() * 40, -250 - (i % 2) * 120 - R() * 40, 70 + R() * 40, { color: i % 2 ? C.slate : '#59606E', shade: C.black, p: 0.95, n: 5 })
    k.wax([[0, -150], [0, -830]], { color: C.rose, w: 84, p: 0.5, hand: 0.4 })
    k.wax([[0, -150], [0, -830]], { color: C.ivory, w: 46, p: 0.9, hand: 0.4 })
    ridge(k, [[-820, 180], [-640, 150], [-470, 190], [-300, 170], [-150, 200], [0, 196]], GROUND + 30, { colors: [C.lagoon, C.leaf], w: 26, p: 0.8, line: false })
    ridge(k, [[0, 196], [160, 204], [330, 168], [520, 196], [680, 150], [820, 176]], GROUND + 30, { colors: [C.slate, C.ash], w: 26, p: 0.85, line: false })
    ridge(k, [[-820, GROUND + 6], [-500, GROUND - 8], [-200, GROUND + 4], [10, GROUND]], 900, { colors: [C.leaf, C.deep, C.moss], w: 40, p: 1, ps: [1.05, 0.5, 0.4], line: false })
    ridge(k, [[-10, GROUND], [200, GROUND + 4], [500, GROUND - 8], [820, GROUND + 6]], 900, { colors: [C.stone, C.ash, C.slate], w: 40, p: 1, ps: [1.05, 0.6, 0.4], line: false })
    for (const [x, s] of [[-300, 1.5], [-252, 1.2], [-96, 1.3]]) house(k, x, GROUND + 6, s, false)
    for (const [x, s] of [[92, 1.3], [262, 1.5], [306, 1.1]]) house(k, x, GROUND + 6, s, true)
    grassLine(k, [[-820, GROUND + 4], [-500, GROUND - 10], [-200, GROUND + 2], [-90, GROUND]], { h: 14, colors: [C.deep, C.leaf] })
    for (let i = 0; i < 40; i++) {
      const x = -800 + R() * 700
      const y = GROUND + 30 + R() * 500
      k.dot(x, y, 4 + R() * 3, { tool: 'wax', color: R.pick([C.rose, C.butter, C.ivory, M.mew]), p: 1.1 })
    }
    for (let i = 0; i < 14; i++) {
      const x = 90 + R() * 700
      const y = GROUND + 40 + R() * 500
      k.wax([[x, y], [x + 30 + R() * 30, y + 14 + R() * 20], [x + 16, y + 50 + R() * 30]], { color: C.black, w: 3 + R() * 2, p: 0.7, hand: 1.4 })
    }
    for (const x of [470, 540]) {
      k.wax([[x, GROUND + 10], [x + 4, GROUND - 50], [x - 6, GROUND - 96]], { color: C.black, w: 6, p: 1 })
      k.wax([[x + 3, GROUND - 46], [x + 30, GROUND - 78]], { color: C.black, w: 4, p: 1 })
      k.wax([[x, GROUND - 66], [x - 26, GROUND - 92]], { color: C.black, w: 3.4, p: 1 })
    }
    k.scribble(ellipse(0, GROUND + 22, 150, 26, 24), { color: C.bark, w: 14, p: 1.05, angle: 4, register: 0.3 })
    k.scribble(ellipse(0, GROUND + 24, 96, 15, 20), { color: C.black, w: 10, p: 0.9, angle: -6, register: 0.3 })
    pebbles(k, ellipse(0, GROUND + 26, 170, 30, 16), { n: 14, r: 7, ink: 'night' })
    for (const [x, y, h, w] of [[-178, 266, 70, 30], [-138, 254, 44, 22], [-226, 280, 54, 28], [-600, 262, 60, 30], [-520, 290, 40, 26]]) stone(k, x, y, h, w, false)
    for (const [x, y, h, w] of [[150, 258, 60, 28], [196, 270, 84, 34], [118, 250, 38, 20], [600, 262, 64, 30], [250, 282, 46, 26]]) stone(k, x, y, h, w, true)
    part(k, [[-22, 150], [22, 150], [18, GROUND + 22], [-18, GROUND + 22]], '#D9A9BC', { raw: true, w: 12, ink: 'night', lp: 0.5 })
    k.wax([[-8, 190], [-7, GROUND + 10]], { color: C.ivory, w: 7, p: 1 })
    k.pen([[8, 190], [6, GROUND + 14]], { color: M.magenta, body: 0.8, w: 2.4, p: 0.7 })
    glow(k, AT[0], AT[1], [{ r: 126, color: C.ivory, p: 0.85 }, { r: 160, color: M.mew, p: 0.55 }, { r: 196, color: C.rose, p: 0.35 }], { r0: 122, r1: 196, w: 16, mix: 22, len: 110 })
    petal(k, -2.44, 100, 296, 92)
    petal(k, -0.7, 100, 296, 92)
    petal(k, Math.PI / 2, 100, 236, 92)
    S.portal()
    ringVeil(S, 'heart', AT, BR, [M.magenta, C.rose, C.ivory])
    const rim = ringRim(S, 'heartrim', AT, BR, C.ivory, { ink: 'night' })
    rim.wax(arc(AT[0], AT[1], BR + 13, 3.5, 4.6, 8), { color: M.mew, w: 6, p: 0.9 })
    rim.wax(arc(AT[0], AT[1], BR + 13, 0.3, 1.3, 8), { color: M.magenta, w: 5, p: 0.7 })
    const XP = S.puppet('xerneas', { rho: 1.04, animate: (t, rig) => rig.set('root', { ty: 2 * Math.sin(t * 1.1), rot: 0.012 * Math.sin(t * 0.7) }) })
    XP.rig.bone('turn', { at: [X.x, X.y] })
    XP.rig.get('root').at = [X.x, X.y]
    XP.ink.hatch(ellipse(X.x, X.y + 2, 110, 12, 16), { angle: 8, gap: 5, p: 0.5, w: 2.2, ink: 'night' })
    XP.ink.at(X, () => xerneas(XP.ink))
    const bob = (t) => 9 * Math.sin(t * 1.3)
    for (const s of [-1, 1]) {
      const W = S.puppet(s < 0 ? 'ywl' : 'ywr', { rho: 1.04, animate: (t, rig) => rig.set('root', { ty: bob(t), rot: s * 0.13 * Math.sin(t * 1.3 + 0.6) }) })
      const sh = [Y.x + s * 16 * Y.s, Y.y - 20 * Y.s]
      W.rig.bone('turn', { at: sh })
      W.rig.get('root').at = sh
      W.ink.at(Y, () => yveltalWing(W.ink, s))
    }
    const YP = S.puppet('yveltal', { rho: 1.04, animate: (t, rig) => rig.set('root', { ty: bob(t) }) })
    YP.rig.bone('turn', { at: [Y.x, Y.y] })
    YP.rig.get('root').at = [Y.x, Y.y]
    YP.ink.at(Y, () => yveltal(YP.ink))
    S.live('power', { rho: 1 }, (q, t) => {
      const u = 0.5 + 0.5 * Math.sin(t * 3.2)
      const top = AT[1] - BR - 6
      q.wax([[0, top], [0, -830]], { color: M.mew, w: 60 + 16 * u, p: 0.55, hand: 0, seed: 1 })
      q.wax([[0, top], [0, -830]], { color: C.ivory, w: 26 + 14 * u, p: 1.15, hand: 0, seed: 2 })
      for (let i = 0; i < 5; i++) {
        const y = top - ((t * 240 + i * 130) % 650)
        q.wax(arc(0, y, 44 + 8 * u, 0.2, Math.PI - 0.2, 8, 12), { color: C.ivory, w: 6, p: 1, hand: 0.3, seed: 10 + i })
      }
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU + t * 0.5
        const r = BR + 20 + 8 * Math.sin(t * 2 + i)
        q.dot(AT[0] + Math.cos(a) * r, AT[1] + Math.sin(a) * r, 3 + (i % 3), { tool: 'wax', color: i % 2 ? C.ivory : M.mew, p: 0.9, seed: 20 + i })
      }
      twinkles(q, t, GEMS.map(([x, y]) => [X.x + x * X.s, X.y + y * X.s + 2 * Math.sin(t * 1.1), 12]), 40)
      for (let i = 0; i < 18; i++) {
        const F = rng('kalos-petal', i)
        const v = (t * (0.05 + 0.05 * F()) + F()) % 1
        q.dot(-680 + F() * 560 + Math.sin(t + i) * 16, 300 - 560 * v, 3 + F() * 2.4, { tool: 'wax', color: [C.rose, C.butter, C.leaf][i % 3], p: 1.1 * (1 - v * 0.6), seed: 70 + i })
      }
      for (let i = 0; i < 14; i++) {
        const F = rng('kalos-ash', i)
        const v = (t * (0.05 + 0.05 * F()) + F()) % 1
        q.dot(130 + F() * 560 + Math.sin(t + i) * 12, -260 + 540 * v, 2.6 + F() * 2, { tool: 'wax', color: i % 3 ? C.black : K.red, p: 0.9 * (1 - v * 0.5), seed: 100 + i })
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    for (const [x, y, h, w] of [[-700, 520, 190, 110], [-560, 560, 120, 80]]) stone(fr, x, y, h, w, false)
    for (const [x, y, h, w] of [[690, 520, 200, 110], [560, 570, 120, 80]]) stone(fr, x, y, h, w, true)
  }
}
