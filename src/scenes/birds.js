import { C } from '../kit/palette.js'
import { rng, lerp } from '../engine/rng.js'
import { arc, ellipse } from '../engine/geom.js'
import { bands, cloud, glow, streak } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim } from '../kit/space.js'
import { part } from '../kit/mon.js'
import { articuno, zapdos, moltres, SHOULDER, B } from '../kit/mon-birds.js'

const AT = [0, -124]
const BR = 116
const hole = roundHole(AT, BR, 'birds')
const SEA = 214
const GLOOM = '#4A5568'
const DEEP = '#2C3246'
const A0 = 0.524
const A1 = 2.618
const A2 = 4.712
const A3 = 6.807
const ART = { x: -244, y: -120, s: 0.82, rot: -0.2 }
const ZAP = { x: 240, y: -132, s: 0.82, rot: 0.26 }
const MOL = { x: 10, y: 166, s: 0.8, flip: true }
const CRATER = [246, SEA - 78]
const PLANT = [460, SEA - 84]

const P = (a, r) => [AT[0] + Math.cos(a) * r, AT[1] + Math.sin(a) * r]
const zone = (x, y) => {
  const a = Math.atan2(y - AT[1], x - AT[0])
  return a > A1 || a < -1.571 ? 0 : a < A0 ? 1 : 2
}
const world = (T, [x, y]) => {
  const fx = T.flip ? -x : x
  const c = Math.cos(T.rot ?? 0)
  const n = Math.sin(T.rot ?? 0)
  return [T.x + (fx * c - y * n) * T.s, T.y + (fx * n + y * c) * T.s]
}

function fly(S, name, T, draw, ph) {
  const d = T.flip ? -1 : 1
  const F = S.puppet(name, {
    rho: 1.03,
    animate: (t, rig) => {
      const f = Math.sin(t * 2.6 + ph)
      rig.set('root', { tx: 7 * Math.sin(t * 0.6 + ph), ty: 8 * Math.sin(t * 2.6 + ph - 1.2), rot: 0.035 * Math.sin(t * 1.3 + ph) })
      rig.set('near', { rot: d * 0.24 * f, sy: 1 - 0.12 * (f + 1) })
      rig.set('far', { rot: d * (-0.2 * f - 0.1), sy: 1 - 0.1 * (f + 1) })
    }
  })
  const sh = world(T, SHOULDER)
  F.rig.get('root').at = [T.x, T.y]
  F.rig.bone('near', { at: sh })
  F.rig.bone('far', { at: sh })
  F.ink.at(T, () => draw(F.ink, (n, fn) => F.ink.bind(F.rig.rigid(n), fn)))
}

export default {
  id: 'birds',
  name: 'The winged mirages',
  when: 'Kanto · Seafoam, the Power Plant, Mt. Ember',
  mood: 'storm',
  ma: 0,
  ratio: 6,
  center: [0, -20],
  alt: 'Three great birds circle the calm eye of a storm above a small sea with islands. The sky around the eye is split in three: snow on the left, where a blue bird trails a long ribbon tail; black thunderclouds on the right, where a spiky yellow bird dives; and a fiery glow below, where a bird with wings of flame flies over a volcano.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('sky', { rho: 1 })
    const o = { r0: 118, r1: 1190, w: 36, mix: 50, len: 240 }
    const SNOW = [{ r: 170, color: C.ivory, p: 1 }, { r: 300, color: B.frost, p: 1 }, { r: 520, color: C.sky, p: 1 }, { r: 860, color: C.dusk, p: 1 }]
    const DARK = [{ r: 170, color: C.mist, p: 1 }, { r: 280, color: C.slate, p: 1 }, { r: 470, color: GLOOM, p: 1 }, { r: 800, color: DEEP, p: 1 }]
    const FIRE = [{ r: 170, color: C.butter, p: 1 }, { r: 260, color: C.marigold, p: 1 }, { r: 400, color: C.tangerine, p: 1 }, { r: 640, color: C.scarlet, p: 1 }, { r: 900, color: '#7A2A2A', p: 1 }]
    glow(k, AT[0], AT[1], SNOW, { ...o, a0: A1, a1: A2 })
    glow(k, AT[0], AT[1], DARK, { ...o, a0: A2, a1: A3 })
    glow(k, AT[0], AT[1], FIRE, { ...o, a0: A0, a1: A1 })
    for (const [a, one, two] of [[A1, FIRE, SNOW], [A2, SNOW, DARK], [A0, DARK, FIRE]]) {
      glow(k, AT[0], AT[1], one, { ...o, a0: a - 0.04, a1: a + 0.16, pitch: 1.5, len: 70, w: 15 })
      glow(k, AT[0], AT[1], two, { ...o, a0: a - 0.2, a1: a, pitch: 1.5, len: 70, w: 15, r0: 132 })
    }
    const R = rng('birds-sky')
    for (let i = 0; i < 9; i++) cloud(k, 110 + (i % 4) * 190 + R() * 60, -330 - Math.floor(i / 4) * 170 + R() * 50, 96 + R() * 50, { color: i % 2 ? GLOOM : DEEP, shade: C.navy, p: 0.95, n: 5 })
    for (const [x, y, s] of [[470, -130, 80], [560, 10, 90], [420, 40, 60], [640, -250, 110]]) cloud(k, x, y, s, { color: i2(x) ? GLOOM : C.slate, shade: C.navy, p: 0.95, n: 4 })
    for (let i = 0; i < 8; i++) cloud(k, -760 + (i % 4) * 180 + R() * 60, -340 - Math.floor(i / 4) * 170 + R() * 50, 96 + R() * 50, { color: i % 2 ? C.ivory : C.mist, shade: C.sky, p: 0.95, n: 5 })
    for (const [x, y, s] of [[-520, -40, 80], [-640, 90, 90], [-430, 110, 54]]) cloud(k, x, y, s, { color: C.ivory, shade: C.sky, p: 0.95, n: 4 })
    for (const [x, y, l] of [[-330, 150, 170], [330, 150, 170], [-120, 70, 110], [150, 60, 120]]) streak(k, x, y, l, { color: C.butter, under: C.scarlet, n: 4, h: 7, p: 0.85 })
    for (let i = 0; i < 9; i++) {
      const a = A0 + 0.1 + (i / 9) * 6.283
      const z = zone(...P(a + 0.3, 200))
      const pts = []
      for (let j = 0; j <= 10; j++) pts.push(P(a + (j / 10) * 1.05, 150 + (j / 10) * (70 + (i % 3) * 30)))
      k.wax(pts, { color: [C.ivory, C.mist, C.butter][z], w: 20, p: 0.85, hand: 0.8 })
    }
    for (let i = 0; i < 13; i++) {
      const a = (i / 13) * 6.283 + 0.2
      const [x, y] = P(a, 152 + (i % 2) * 10)
      const z = zone(x, y)
      cloud(k, x, y, 36 + (i % 3) * 6, { color: [C.ivory, '#DDE3E6', '#FBEBC4'][z], shade: [C.sky, C.slate, C.peach][z], p: 1.05, n: 3 })
    }
    bands(k, -820, 820, [
      { y0: SEA, y1: SEA + 40, color: C.dusk, w: 20, p: 1, len: 320 },
      { y0: SEA + 30, y1: 800, color: '#2B5FA8', w: 40, p: 1, len: 380 },
      { y0: SEA + 50, y1: 800, color: C.navy, w: 26, p: 0.55, len: 280, n: 9 }
    ])
    bands(k, -820, -240, [{ y0: SEA + 4, y1: 620, color: C.mist, w: 7, p: 0.85, len: 150, n: 10 }])
    bands(k, -260, 300, [
      { y0: SEA + 4, y1: 560, color: C.tangerine, w: 9, p: 0.9, len: 150, n: 10 },
      { y0: SEA + 8, y1: 420, color: C.butter, w: 6, p: 0.9, len: 100, n: 7 }
    ])
    bands(k, 300, 820, [{ y0: SEA + 10, y1: 700, color: DEEP, w: 16, p: 0.6, len: 220, n: 9 }])
    const N = { ink: 'night', lp: 0.65 }
    part(k, [[-418, SEA + 8], [-392, SEA - 30], [-360, SEA - 54], [-330, SEA - 24], [-300, SEA - 42], [-266, SEA - 16], [-240, SEA + 8]], '#8DB9D6', { w: 9, tint: C.dusk, tp: 0.5, cover: 0.4, ...N })
    for (const pts of [[[-384, SEA - 34], [-360, SEA - 52], [-338, SEA - 30]], [[-314, SEA - 30], [-300, SEA - 40], [-280, SEA - 26]]]) k.wax(pts, { color: C.ivory, w: 8, p: 1.15 })
    k.scribble(ellipse(-336, SEA - 4, 10, 9, 10), { color: C.navy, w: 5, p: 1.1, register: 0 })
    part(k, [[150, SEA + 8], [204, SEA - 46], [228, SEA - 78], [264, SEA - 78], [286, SEA - 44], [340, SEA + 8]], '#5A3430', { w: 10, tint: C.black, tp: 0.4, cover: 0.4, ...N })
    k.wax([[236, SEA - 76], [246, SEA - 70], [258, SEA - 76]], { color: C.marigold, w: 6, p: 1.15 })
    k.wax([[250, SEA - 72], [262, SEA - 40], [252, SEA - 16], [270, SEA + 4]], { color: C.scarlet, w: 5, p: 1.1, hand: 1.4 })
    k.wax([[240, SEA - 72], [226, SEA - 44], [232, SEA - 20]], { color: C.tangerine, w: 4, p: 1.1, hand: 1.4 })
    part(k, [[390, SEA + 8], [404, SEA - 12], [500, SEA - 14], [520, SEA + 8]], '#4E5660', { raw: true, w: 7, ...N })
    part(k, [[408, SEA - 12], [408, SEA - 36], [468, SEA - 36], [468, SEA - 12]], C.stone, { raw: true, w: 7, ...N })
    part(k, [[452, SEA - 36], [454, SEA - 84], [466, SEA - 84], [468, SEA - 36]], C.ivory, { raw: true, w: 5, ...N })
    k.wax([[454, SEA - 70], [466, SEA - 70]], { color: C.scarlet, w: 5, p: 1.15, hand: 0 })
    for (const x of [420, 438]) k.scribble([[x - 5, SEA - 30], [x + 5, SEA - 30], [x + 5, SEA - 20], [x - 5, SEA - 20]], { color: C.marigold, w: 5, p: 1.15, register: 0 })
    k.pen([[490, SEA - 14], [494, SEA - 60], [498, SEA - 14]], { ink: 'night', w: 2.2, p: 0.7, hand: 0.2 })
    k.pen([[484, SEA - 44], [504, SEA - 44]], { ink: 'night', w: 2.2, p: 0.7, hand: 0.2 })
    S.portal()
    ringVeil(S, 'eye', AT, BR, ['#4E86C4', C.sky, C.mist])
    ringRim(S, 'eyerim', AT, BR, C.ivory)
    fly(S, 'articuno', ART, articuno, 0)
    fly(S, 'zapdos', ZAP, zapdos, 2.1)
    fly(S, 'moltres', MOL, moltres, 4.2)
    S.live('weather', { rho: 1.06 }, (q, t) => {
      for (let i = 0; i < 46; i++) {
        const F = rng('birds-snow', i)
        const u = (F() + t * (0.05 + 0.05 * F())) % 1
        const x = -780 + F() * 760 + Math.sin(t * 0.9 + i) * 16
        const y = -600 + u * 820
        if (zone(x, y) !== 0 || y > SEA - 6) continue
        q.dot(x, y, 3.6 + F() * 3, { tool: 'wax', color: '#FFFFFF', p: 1.15, seed: i })
      }
      const frame = Math.floor(t * 12)
      for (let i = 0; i < 30; i++) {
        const F = rng('birds-line', i)
        const D = rng('birds-drop', i, frame)
        const x = 40 + F() * 760 + (D() - 0.5) * 50
        const y = -600 + D() * 800
        if (zone(x, y) !== 1) continue
        const len = 30 + 36 * F()
        q.wax([[x + len * 0.3, y - len], [x, y]], { color: F() < 0.6 ? C.mist : C.ivory, w: 2 + F(), p: 0.5 + 0.3 * F(), hand: 0, seed: 50 + i, boil: 0 })
      }
      const fl = (t / 4.5) % 1
      if (fl < 0.05 || (fl > 0.08 && fl < 0.11)) {
        const F = rng('birds-bolt', Math.floor(t / 4.5))
        let x = PLANT[0] - 70 + F() * 150
        let y = -330
        const pts = [[x, y]]
        for (let i = 0; i < 6; i++) {
          x = lerp(x, PLANT[0], 0.3) + (i % 2 ? 1 : -1) * (24 + F() * 30)
          y += (PLANT[1] + 330) / 7
          pts.push([x, y])
        }
        pts.push(PLANT)
        for (let i = 1; i < pts.length; i++) {
          q.wax([pts[i - 1], pts[i]], { color: C.butter, w: 7, p: 0.8, hand: 0, seed: 90 + i * 2 })
          q.pen([pts[i - 1], pts[i]], { ink: 'white', w: 3.4, p: 1, hand: 0, seed: 91 + i * 2 })
        }
      }
      for (let i = 0; i < 18; i++) {
        const F = rng('birds-ember', i)
        const u = (t * (0.14 + 0.16 * F()) + F()) % 1
        const src = i % 3 ? CRATER : [MOL.x + 60, MOL.y + 10]
        q.dot(src[0] + (F() - 0.5) * 30 + u * (i % 3 ? 40 : 90) + Math.sin(t * 2 + i) * 8, src[1] - u * (i % 3 ? 130 : 40), 2.4 + F() * 2.2, { tool: 'wax', color: i % 2 ? C.marigold : C.scarlet, p: 1.1 - u, seed: 110 + i })
      }
      for (let i = 0; i < 4; i++) {
        const a = t * 0.8 + (i / 4) * 6.283
        q.wax(arc(AT[0], AT[1], BR + 24 + i * 7, a, a + 1.2, 8), { color: i % 2 ? C.mist : C.ivory, w: 6, p: 0.9, hand: 0.3, seed: 130 + i })
      }
      for (let i = 0; i < 9; i++) {
        const F = rng('birds-wave', i)
        const x = -500 + F() * 1000 + Math.sin(t * 0.7 + i) * 22
        const y = SEA + 14 + F() * 60
        const u = 0.5 + 0.5 * Math.sin(t * 1.4 + i * 2)
        q.wax([[x - 22, y], [x - 8, y - 4 - 2 * u], [x + 8, y - 4 - 2 * u], [x + 22, y]], { color: C.ivory, w: 4, p: 0.4 + 0.6 * u, hand: 0.3, seed: 140 + i })
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    for (const s of [-1, 1]) {
      const pts = [[s * 900, 440], [s * 730, 392], [s * 580, 446], [s * 440, 620]]
      if (s > 0) pts.reverse()
      part(fr, [...pts, [s * 440, 900], [s * 900, 900]], s < 0 ? '#3F6E9A' : '#232838', { w: 30, line: false })
      fr.wax(pts, { color: s < 0 ? C.ivory : C.slate, w: 8, p: 0.9, hand: 1.4 })
    }
  }
}

function i2(x) {
  return Math.round(x) % 20 === 0
}
