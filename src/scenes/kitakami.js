import { C } from '../kit/palette.js'
import { rng, lerp, TAU } from '../engine/rng.js'
import { ellipse, arc } from '../engine/geom.js'
import { bands, ridge, glow, grassLine, streak } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim, stars, twinkles, NIGHT } from '../kit/space.js'
import { part } from '../kit/mon.js'
import { ogerpon, okidogi, munkidori, fezandipiti, pecharunt, K } from '../kit/mon-kitakami.js'
import { box } from '../kit/mon-ruin.js'

const AT = [0, -112]
const BR = 116
const hole = roundHole(AT, BR, 'kitakami')
const GROUND = 262
const TOP = 128
const OGER = { x: 0, y: TOP + 2, s: 0.95 }
const OKI = { x: -208, y: GROUND, s: 0.8 }
const MUNK = { x: -78, y: GROUND + 4, s: 0.9 }
const PECH = { x: 44, y: GROUND - 8, s: 1 }
const FEZ = { x: 204, y: GROUND, s: 0.8, flip: true }
const WATER = '#2F7F86'
const POLES = [[-486, 232, -74], [-168, 176, -8], [168, 176, -8], [486, 232, -74]]
const LAMPS = []
for (const [a, b] of [[0, 1], [3, 2]]) {
  const A = [POLES[a][0], POLES[a][2]]
  const B = [POLES[b][0], POLES[b][2]]
  for (let i = 1; i < 8; i++) LAMPS.push([lerp(A[0], B[0], i / 8), lerp(A[1], B[1], i / 8) + 46 * Math.sin((i / 8) * Math.PI) + 14])
}
for (const s of [-1, 1]) for (let i = 1; i < 5; i++) LAMPS.push([s * (486 + i * 70), -74 + 30 * Math.sin((i / 5) * Math.PI) + 14 - i * 6])

function house(k, x, y, w) {
  const o = { raw: true, ink: 'night', lp: 0.7 }
  part(k, box([[x - w / 2, y], [x - w / 2, y - 44], [x + w / 2, y - 44], [x + w / 2, y]]), '#8A6A4A', { ...o, w: 9, tint: C.bark, tp: 0.4 })
  k.scribble(box([[x - 12, y - 8], [x - 12, y - 32], [x + 12, y - 32], [x + 12, y - 8]]), { color: C.butter, w: 6, p: 1.15, register: 0 })
  k.pen([[x, y - 8], [x, y - 32]], { ink: 'night', w: 2, p: 0.6 })
  part(k, box([[x - w / 2 - 16, y - 42], [x - w / 4, y - 84], [x + w / 4, y - 84], [x + w / 2 + 16, y - 42]]), '#4A3A30', { ...o, w: 9, tint: C.umber, tp: 0.5, ink: 'white', lp: 0.4 })
}

function mochi(k, x, y, r) {
  k.scribble(ellipse(x, y, r, r * 0.8, 14), { color: K.peach, w: r * 0.5, p: 1.15, register: 0 })
  k.scribble(ellipse(x, y, r, r * 0.8, 14), { color: K.peach, w: r * 0.5, p: 1.15, angle: 80, register: 0 })
  k.wax(arc(x, y, r * 0.6, -2.4, -1, 5), { color: C.ivory, w: r * 0.28, p: 0.9 })
  k.ellipse(x, y, r, r * 0.8, { ink: 'night', w: 2, p: 0.6, n: 16 })
}

function actor(S, name, P, draw, bones, animate) {
  const A = S.puppet(name, { rho: 1.03, animate })
  const f = P.flip ? -1 : 1
  A.rig.bone('turn', { at: [P.x, P.y] })
  A.rig.get('root').at = [P.x, P.y]
  for (const [bn, lx, ly] of bones) A.rig.bone(bn, { at: [P.x + f * lx * P.s, P.y + ly * P.s] })
  A.ink.at(P, () => draw(A.ink, (bn, fn) => A.ink.bind(A.rig.rigid(bn), fn)))
}

export default {
  id: 'kitakami',
  name: 'The ogre and the liars',
  when: 'Paldea · Kitakami',
  mood: 'jungle',
  ma: 0,
  ratio: 6,
  paper: NIGHT,
  center: [0, -20],
  alt: 'A festival night in a mountain village of rice terraces and paper lanterns under a huge peach-colored moon, round as a rice cake. On the hilltop a small green ogre child in a teal mask raises her club. Below, honored as heroes, stand a muscular black dog, a purple monkey and a pink and black pheasant, each wearing a purple chain, and between them sits a little peach-shaped creature beside a pile of rice cakes.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('night', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -380, color: '#16243C', w: 54, p: 1, len: 420 },
      { y0: -410, y1: -180, color: '#1C4054', w: 48, p: 1, len: 380 },
      { y0: -210, y1: -20, color: '#266A6C', w: 42, p: 1, len: 340 },
      { y0: -40, y1: 90, color: '#4E9484', w: 34, p: 0.95, len: 300 }
    ])
    stars(k, 'kitakami', 110, { r: 3, skip: (x, y) => y > -30 || Math.hypot(x - AT[0], y - AT[1]) < 230 })
    glow(k, AT[0], AT[1], [{ r: 126, color: C.butter, p: 0.9 }, { r: 150, color: K.peach, p: 0.7 }, { r: 184, color: '#3E8A80', p: 0.5 }], { r0: 124, r1: 186, w: 16, mix: 14, len: 110 })
    for (const [x, y, l] of [[-520, -250, 220], [470, -300, 240], [-330, -360, 180], [600, -150, 200], [-640, -110, 180]]) streak(k, x, y, l, { color: '#5E8FA0', under: '#1C4054', n: 4, h: 8, p: 0.8 })
    ridge(k, [[-820, 20], [-640, -50], [-480, 0], [-330, -34], [-200, 30], [0, 50], [210, 24], [350, -40], [520, 4], [680, -56], [820, 10]], 200, { colors: ['#1F4A4A', '#16343C'], w: 30, p: 1.05, ps: [1.1, 0.5], line: false })
    for (const s of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        const y = 64 + i * 36
        const x0 = s * (118 + i * 8)
        const top = [[x0, y + 12], [s * 300, y - 8 + i * 2], [s * 560, y + 4], [s * 820, y - 10]]
        ridge(k, top, y + 44, { colors: [WATER, '#3E9A94'], w: 20, p: 1.1, ps: [1.15, 0.5], angle: 2, line: false })
        for (let j = 0; j < 3; j++) k.wax([[s * (200 + j * 190 + i * 30), y + 16], [s * (270 + j * 190 + i * 30), y + 14]], { color: j % 2 ? K.peach : C.butter, w: 4, p: 0.8, hand: 0.4 })
        k.wax(top.map(([x, yy]) => [x, yy - 2]), { color: C.leaf, w: 9, p: 1.15, hand: 0.6 })
        k.wax(top.map(([x, yy]) => [x, yy + 4]), { color: C.pine, w: 5, p: 1, hand: 0.6 })
        grassLine(k, top.map(([x, yy]) => [x, yy + 22]), { colors: [C.leaf, C.moss], h: 9, density: 0.5, step: 14, w: 3 })
      }
    }
    const hill = ridge(k, [[-330, 262], [-200, 200], [-90, 152], [0, TOP], [90, 152], [200, 200], [330, 262]], 300, { colors: [C.deep, C.pine, C.leaf], w: 26, p: 1.1, ps: [1.15, 0.6, 0.4], line: false })
    grassLine(k, hill.top.filter((p, i) => i % 2 === 0), { colors: [C.leaf, C.moss, C.butter], h: 15, density: 0.9 })
    for (const [x, y] of [[-60, 190], [40, 170], [-10, 220], [90, 216], [-120, 232]]) for (const dx of [-5, 5]) k.dot(x + dx, y, 3, { tool: 'wax', color: dx < 0 ? K.pink : C.ivory, p: 1.1 })
    house(k, -404, 244, 96)
    house(k, -540, 236, 74)
    house(k, 420, 244, 96)
    house(k, 556, 236, 74)
    ridge(k, [[-820, GROUND - 6], [-400, GROUND], [0, GROUND - 4], [400, GROUND], [820, GROUND - 6]], 900, { colors: ['#6A5440', C.bark, '#2E2A30'], w: 40, p: 1.1, ps: [1.1, 0.6, 0.4], angle: 4, line: false })
    const R = rng('kitakami-path')
    for (let i = 0; i < 20; i++) {
      const x = -800 + R() * 1600
      const y = 310 + R() * 470
      k.wax([[x, y], [x + 50 + R() * 70, y + (R() - 0.5) * 12]], { color: i % 3 ? '#3A3038' : '#8A6E52', w: 9 + R() * 8, p: 0.7, hand: 1.2 })
    }
    for (const [x, y] of [[-150, 380], [10, 430], [170, 372], [-60, 520], [120, 560]]) part(k, ellipse(x, y, 44, 14, 14), C.stone, { raw: true, w: 9, tint: C.slate, tp: 0.5, ink: 'night', lp: 0.6 })
    for (const [x, y, top] of POLES) {
      for (const w of [8, 5]) k.wax([[x, y], [x, top - 6]], { color: C.bark, w, p: 1.15, hand: 0.3 })
      k.wax([[x - 10, top], [x + 10, top]], { color: C.scarlet, w: 5, p: 1.15, hand: 0.2 })
    }
    for (const [a, b] of [[0, 1], [3, 2]]) {
      const pts = []
      for (let i = 0; i <= 8; i++) pts.push([lerp(POLES[a][0], POLES[b][0], i / 8), lerp(POLES[a][2], POLES[b][2], i / 8) + 46 * Math.sin((i / 8) * Math.PI)])
      k.pen(pts, { ink: 'white', w: 2, p: 0.5, hand: 0.3 })
    }
    for (const s of [-1, 1]) k.pen([0, 1, 2, 3, 4, 5].map((i) => [s * (486 + i * 70), -74 + 30 * Math.sin((i / 5) * Math.PI) - i * 6]), { ink: 'white', w: 2, p: 0.5, hand: 0.3 })
    LAMPS.forEach(([x, y], i) => {
      const c = i % 3 === 1 ? C.tangerine : C.scarlet
      k.scribble(ellipse(x, y, 11, 13, 12), { color: c, w: 6, p: 1.15, register: 0 })
      k.scribble(ellipse(x, y, 11, 13, 12), { color: c, w: 6, p: 1.15, angle: 80, register: 0 })
      k.wax([[x - 5, y - 13], [x + 5, y - 13]], { color: C.black, w: 3.5, p: 1.15, hand: 0 })
      k.wax([[x - 5, y + 13], [x + 5, y + 13]], { color: C.black, w: 3.5, p: 1.15, hand: 0 })
    })
    part(k, box([[PECH.x - 62, GROUND + 4], [PECH.x - 52, GROUND - 8], [PECH.x + 92, GROUND - 8], [PECH.x + 102, GROUND + 4]]), C.scarlet, { raw: true, w: 6, ink: 'night', lp: 0.6 })
    for (const [dx, dy] of [[58, -18], [82, -18], [70, -35]]) mochi(k, PECH.x + dx, GROUND + dy + 2, 13)
    for (const [x, w] of [[OKI.x, 62], [MUNK.x, 44], [FEZ.x, 50]]) k.scribble(ellipse(x, GROUND + 6, w, 7, 14), { color: '#221C22', w: 6, p: 1, angle: 2, register: 0.2 })
    S.portal()
    ringVeil(S, 'moon', AT, BR, ['#EC9478', K.peach, '#FBD9B8'])
    const v = S.layer('dust', { rho: 1, veil: true, undraw: [0.08, 0.3] })
    v.scribble(ellipse(AT[0], AT[1], 16, 16, 12), { color: '#FBD9B8', w: 8, p: 1.15, register: 0 })
    for (const [dx, dy, r] of [[-40, -30, 22], [34, 20, 28], [-20, 50, 16], [46, -50, 14]]) v.wax(arc(AT[0] + dx, AT[1] + dy, r, 0.4, 2.6, 8, r * 0.8), { color: C.ivory, w: 9, p: 0.7, hand: 0.6 })
    ringRim(S, 'moonrim', AT, BR, C.ivory)
    actor(S, 'oger', OGER, ogerpon, [['head', 0, -70], ['club', 30, -58]], (t, rig) => {
      rig.set('root', { ty: -5 * Math.abs(Math.sin(t * 2.2)), rot: 0.03 * Math.sin(t * 1.1) })
      rig.set('head', { rot: 0.07 * Math.sin(t * 1.4) })
      rig.set('club', { rot: 0.2 * Math.sin(t * 2.2) })
    })
    actor(S, 'oki', OKI, okidogi, [['head', 0, -116], ['arms', 0, -100]], (t, rig) => {
      rig.set('root', { sy: 1 + 0.02 * Math.sin(t * 1.6) })
      rig.set('arms', { sy: 1 + 0.07 * Math.sin(t * 3.2), ty: -2 * Math.sin(t * 3.2) })
      rig.set('head', { rot: 0.05 * Math.sin(t * 0.9) })
    })
    actor(S, 'munk', MUNK, munkidori, [['head', 0, -64], ['tail', -22, -8]], (t, rig) => {
      rig.set('root', { ty: -3 * Math.abs(Math.sin(t * 1.8 + 1)) })
      rig.set('head', { rot: 0.12 * Math.sin(t * 1.3) })
      rig.set('tail', { rot: 0.14 * Math.sin(t * 2.1) })
    })
    actor(S, 'fez', FEZ, fezandipiti, [['head', 28, -66], ['tail', -30, -46]], (t, rig) => {
      rig.set('root', { ty: 1.5 * Math.sin(t * 1.5) })
      rig.set('head', { rot: 0.08 * Math.sin(t * 2.6), tx: 3 * Math.sin(t * 2.6) })
      rig.set('tail', { rot: 0.07 * Math.sin(t * 1.2) })
    })
    actor(S, 'pech', PECH, pecharunt, [], (t, rig) => rig.set('root', { rot: 0.09 * Math.sin(t * 1.7), ty: -2 * Math.abs(Math.sin(t * 1.7)) }))
    S.live('festival', { rho: 1 }, (q, t) => {
      LAMPS.forEach(([x, y], i) => {
        const s = 0.75 + 0.25 * Math.sin(t * 3 + i * 1.9)
        q.dot(x, y, 5 * s, { tool: 'wax', color: C.butter, p: 1.15, seed: i })
        if (i % 2 === 0) q.ellipse(x, y, 17 + 3 * s, 19 + 3 * s, { tool: 'wax', color: C.marigold, w: 3, p: 0.5 * s, n: 12, start: 0, seed: 40 + i })
      })
      for (let i = 0; i < 14; i++) {
        const F = rng('kitakami-fly', i)
        const x = -480 + F() * 960 + Math.sin(t * 0.6 + i * 2) * 30
        const y = 40 + F() * 200 + Math.cos(t * 0.8 + i) * 16
        const s = 0.5 + 0.5 * Math.sin(t * 2.4 + i * 2.3)
        if (s > 0.3) q.dot(x, y, 2 + 2 * s, { tool: 'wax', color: i % 3 ? C.butter : C.leaf, p: s * 1.1, seed: 80 + i })
      }
      for (let i = 0; i < 10; i++) {
        const F = rng('kitakami-rip', i)
        const sgn = i % 2 ? 1 : -1
        const x = sgn * (180 + F() * 560) + Math.sin(t * 0.7 + i) * 14
        const y = 84 + Math.floor(F() * 5) * 36
        const u = 0.5 + 0.5 * Math.sin(t * 1.5 + i * 2)
        q.wax([[x - 18, y], [x, y - 2], [x + 18, y]], { color: C.ivory, w: 3, p: 0.3 + 0.6 * u, hand: 0.3, seed: 100 + i })
      }
      ;[[OKI.x, GROUND - 96], [MUNK.x, GROUND - 90], [FEZ.x - 30, GROUND - 76], [PECH.x, GROUND - 50]].forEach(([x, y], d) => {
        for (let i = 0; i < 3; i++) {
          const F = rng('kitakami-tox', d, i)
          const u = (t * (0.12 + 0.06 * F()) + F()) % 1
          const px = x + (F() - 0.5) * 70
          const py = y - u * 70
          const sw = Math.sin(t * 2 + i * 2 + d) * 6
          q.wax([[px + sw, py + 18], [px - sw, py + 9], [px + sw * 0.6, py]], { color: i % 2 ? K.chain : K.chainD, w: 3.5, p: Math.sin(u * Math.PI), hand: 0.3, seed: 120 + d * 4 + i })
        }
      })
      twinkles(q, t, [[-300, -300, 11], [260, -330, 10], [-470, -180, 9], [430, -200, 10], [-180, -420, 9], [140, -460, 10], [-232, -180, 8], [226, -150, 8]], 140)
      for (let i = 0; i < 8; i++) {
        const F = rng('kitakami-petal', i)
        const u = (t * (0.05 + 0.04 * F()) + F()) % 1
        const x = -420 + F() * 840 + Math.sin(t + i * 2) * 20 + u * 60
        const a = t * 1.3 + i
        q.wax([[x - 5 * Math.cos(a), -240 + u * 480 - 3 * Math.sin(a)], [x + 5 * Math.cos(a), -240 + u * 480 + 3 * Math.sin(a)]], { color: i % 2 ? K.pink : C.ivory, w: 4, p: 1 - u * 0.5, hand: 0.2, seed: 170 + i })
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 430], [-720, 384], [-560, 440], [-430, 600]], 900, { colors: [C.pine, '#16343C'], w: 34, p: 1.1, ps: [1.15, 0.5], line: false })
    ridge(fr, [[430, 610], [560, 446], [720, 396], [900, 436]], 900, { colors: [C.pine, '#16343C'], w: 34, p: 1.1, ps: [1.15, 0.5], line: false })
  }
}
