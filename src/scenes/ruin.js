import { C } from '../kit/palette.js'
import { rng, lerp, TAU } from '../engine/rng.js'
import { ellipse, arc } from '../engine/geom.js'
import { bands, ridge, halo } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim, stars, twinkles, VOID } from '../kit/space.js'
import { part, M } from '../kit/mon.js'
import { woChien, chienPao, tingLu, chiYu, box, U } from '../kit/mon-ruin.js'

const AT = [0, -96]
const BR = 116
const hole = roundHole(AT, BR, 'ruin')
const LEDGE = -26
const GROUND = 252
const IRON = '#2A2630'
const ROCK = '#4E4A66'
const PALE = '#8A84A0'
const PAO = { x: -238, y: LEDGE, s: 0.7 }
const CHI = { x: 184, y: -100, s: 0.78, flip: true }
const WO = { x: -196, y: GROUND, s: 0.95 }
const TING = { x: 200, y: GROUND, s: 0.8, flip: true }
const DOORS = [
  [-278, LEDGE, 124, 160, U.yellow],
  [278, LEDGE, 124, 160, U.blue],
  [-286, GROUND, 136, 204, U.purple],
  [286, GROUND, 136, 204, U.green]
]
const FIRES = [[-462, LEDGE], [462, LEDGE], [-476, GROUND + 6], [476, GROUND + 6]]
const GEMS = [[-0.75 * Math.PI, U.yellow], [-0.25 * Math.PI, U.blue], [0.75 * Math.PI, U.purple], [0.25 * Math.PI, U.green]]
const gem = (a, r = 137) => [AT[0] + Math.cos(a) * r, AT[1] + Math.sin(a) * r]

function chain(k, a, b, r = 8) {
  const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / (r * 1.45))
  const rot = Math.atan2(b[1] - a[1], b[0] - a[0])
  for (let i = 0; i <= n; i++) {
    const x = lerp(a[0], b[0], i / n)
    const y = lerp(a[1], b[1], i / n)
    k.ellipse(x, y, r, i % 2 ? r * 0.3 : r * 0.66, { tool: 'wax', color: IRON, w: r * 0.55, p: 1.15, rot, n: 10, hand: 0.3 })
    if (i % 2 === 0) k.pen([[x - r * 0.5, y - r * 0.5], [x + r * 0.4, y - r * 0.6]], { ink: 'white', w: 1.8, p: 0.6, hand: 0.2 })
  }
}

function shrine(k, [x, base, w, h, color]) {
  const hw = w / 2
  const o = { raw: true, ink: 'night', lp: 0.7 }
  part(k, box([[x - hw - 16, base], [x - hw - 16, base - h - 8], [x + hw + 16, base - h - 8], [x + hw + 16, base]]), C.stone, { ...o, w: 11, tint: C.slate, tp: 0.5 })
  part(k, box([[x - hw - 30, base - h - 8], [x - hw - 22, base - h - 28], [x + hw + 22, base - h - 28], [x + hw + 30, base - h - 8]]), C.stone, { ...o, w: 7, tint: C.ivory, tp: 0.5 })
  part(k, box([[x - hw, base], [x - hw, base - h + 8], [x + hw, base - h + 8], [x + hw, base]]), color, { ...o, w: 12, tint: C.black, tp: 0.12, cover: 0.3 })
  k.pen([[x, base], [x, base - h + 8]], { ink: 'night', w: 2.6, p: 0.7, hand: 0.3 })
  k.wax([[x - hw + 8, base - h + 18], [x + hw - 8, base - h + 18]], { color: C.ivory, w: 4, p: 0.7, hand: 0.3 })
  chain(k, [x - hw - 6, base - h + 14], [x + hw + 6, base - h * 0.42], 7)
  chain(k, [x + hw + 6, base - h + 14], [x - hw - 6, base - h * 0.42], 7)
  const cy = base - h * 0.71 + 7
  k.scribble(ellipse(x, cy, 13, 13, 12), { color: IRON, w: 6, p: 1.15, register: 0 })
  k.scribble(ellipse(x, cy, 8, 8, 12), { color: M.gold, w: 4, p: 1.15, register: 0 })
}

function stake(k, x, y, color, lean) {
  const top = [x + lean * 38, y - 38]
  k.scribble(ellipse(x + 8, y + 2, 16, 4, 10), { color: '#1C1A22', w: 4, p: 1, register: 0 })
  for (const w of [10, 7]) k.wax([[x, y], top], { color, w, p: 1.15, hand: 0.2 })
  k.wax([[top[0] - 6, top[1] + 9], [top[0] + 6, top[1] + 8]], { color: C.ivory, w: 3.5, p: 1.15, hand: 0.2 })
  k.pen([[x - 5, y], [top[0] - 5, top[1]], [top[0], top[1] - 6], [top[0] + 5, top[1]], [x + 5, y]], { ink: 'white', w: 2, p: 0.55, hand: 0.3 })
}

function brazier(k, x, y) {
  part(k, box([[x - 9, y], [x - 6, y - 58], [x + 6, y - 58], [x + 9, y]]), C.stone, { raw: true, w: 7, tint: C.slate, tp: 0.5, ink: 'night', lp: 0.6 })
  part(k, box([[x - 24, y - 58], [x - 30, y - 78], [x + 30, y - 78], [x + 24, y - 58]]), IRON, { raw: true, w: 7, ink: 'white', lp: 0.5 })
  part(k, box([[x - 20, y + 4], [x - 14, y - 8], [x + 14, y - 8], [x + 20, y + 4]]), C.stone, { raw: true, w: 6, ink: 'night', lp: 0.6 })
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
  id: 'ruin',
  name: 'Four cursed treasures',
  when: 'Paldea · the four shrines',
  mood: 'dark',
  ma: 0,
  ratio: 6,
  paper: VOID,
  center: [0, -20],
  alt: 'A dark cliff with a great round stone door in the middle, sealed with crossed chains. Around it stand four smaller chained doors, yellow, blue, purple and green, each guarded by a creature: a white snow leopard with two broken sword fangs, a little goldfish made of fire with blue bead eyes, a snail of dead leaves carrying wooden tablets, and a dark moose with a bronze cauldron on its head. Colored stakes are driven into the ground.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('cliff', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -400, color: '#1E1B2E', w: 54, p: 1, len: 420 },
      { y0: -420, y1: 10, color: ROCK, w: 50, p: 1.05, len: 380 },
      { y0: -10, y1: 280, color: '#3E3A54', w: 50, p: 1.05, len: 380 },
      { y0: -380, y1: -40, color: '#646082', w: 30, p: 0.5, len: 220, n: 5 },
      { y0: 20, y1: 240, color: '#2C2940', w: 34, p: 0.55, len: 240, n: 4 }
    ])
    stars(k, 'ruin', 70, { r: 3, skip: (x, y) => y > -420 })
    ridge(k, [[-820, -400], [-640, -436], [-470, -396], [-300, -428], [-120, -404], [60, -432], [240, -398], [430, -430], [620, -400], [820, -426]], -360, { colors: [ROCK, '#646082'], w: 26, p: 1.05, ps: [1.1, 0.4], line: false })
    const R = rng('ruin-wall')
    for (let i = 0; i < 16; i++) {
      const x = -780 + R() * 1560
      const y = -360 + R() * 560
      if (Math.hypot(x - AT[0], y - AT[1]) < 170) continue
      k.wax([[x, y], [x + 14 - R() * 28, y + 30], [x + 10 - R() * 40, y + 52], [x + 20 - R() * 40, y + 88]], { color: '#211E30', w: 4, p: 0.8, hand: 0.6 })
    }
    for (const s of [-1, 1]) {
      part(k, box([[s * 132, LEDGE], [s * 820, LEDGE], [s * 820, LEDGE + 24], [s * 132, LEDGE + 24]], 14), PALE, { raw: true, w: 12, tint: C.stone, tp: 0.4, ink: 'night', lp: 0.6 })
      k.wax([[s * 136, LEDGE + 34], [s * 500, LEDGE + 36], [s * 820, LEDGE + 34]], { color: '#211E30', w: 14, p: 0.9, hand: 0.5 })
    }
    for (let i = 0; i < 7; i++) {
      const y0 = 50 + i * 29
      const hw = 78 + i * 6
      part(k, [[-hw, y0], [hw, y0], [hw + 3, y0 + 13], [-hw - 3, y0 + 13]], PALE, { raw: true, w: 7, tint: C.ivory, tp: 0.3, cover: 0.5, line: false })
      part(k, [[-hw - 3, y0 + 13], [hw + 3, y0 + 13], [hw + 6, y0 + 29], [-hw - 6, y0 + 29]], '#5A5674', { raw: true, w: 8, line: false })
      k.pen([[-hw - 3, y0 + 13], [hw + 3, y0 + 13]], { ink: 'night', w: 2.2, p: 0.55, hand: 0.4 })
    }
    halo(k, AT[0], AT[1], [{ r: 138, color: C.stone, w: 32, p: 1.1, passes: 3, span: 0.7 }, { r: 144, color: PALE, w: 12, p: 0.6, passes: 1, span: 0.5 }])
    k.ellipse(AT[0], AT[1], 156, 156, { ink: 'night', w: 2.8, p: 0.7, n: 44 })
    for (let i = 0; i < 16; i++) {
      const a = (i + 0.5) * (TAU / 16)
      k.pen([gem(a, 122), gem(a, 155)], { ink: 'night', w: 2.4, p: 0.6, hand: 0.3 })
    }
    for (const [a, color] of GEMS) {
      const [x, y] = gem(a)
      k.scribble(ellipse(x, y, 15, 15, 12), { color: IRON, w: 6, p: 1.15, register: 0 })
      k.scribble(ellipse(x, y, 10, 10, 12), { color, w: 5, p: 1.15, register: 0 })
      k.dot(x - 3, y - 3, 2, { ink: 'white' })
    }
    DOORS.forEach((d) => shrine(k, d))
    FIRES.forEach(([x, y]) => brazier(k, x, y))
    ridge(k, [[-820, GROUND - 4], [-400, GROUND + 2], [0, GROUND - 2], [400, GROUND + 2], [820, GROUND - 4]], 900, { colors: ['#3C3644', '#26222C', C.bark], w: 40, p: 1.1, ps: [1.1, 0.6, 0.3], angle: 4, line: false })
    for (let i = 0; i < 22; i++) {
      const x = -800 + R() * 1600
      const y = 300 + R() * 480
      k.wax([[x, y], [x + 60 + R() * 80, y + (R() - 0.5) * 14]], { color: i % 3 ? '#1C1A22' : '#5A5060', w: 10 + R() * 8, p: 0.7, hand: 1.2 })
    }
    for (const [x, y, color, lean] of [[-352, LEDGE + 2, U.yellow, -0.15], [-150, LEDGE + 2, U.yellow, 0.1], [352, LEDGE + 2, U.blue, 0.12], [152, LEDGE + 2, U.blue, -0.1], [-368, GROUND + 14, U.purple, -0.12], [-96, GROUND + 22, U.purple, 0.14], [372, GROUND + 14, U.green, 0.1], [58, GROUND + 24, U.green, -0.14], [-30, GROUND + 44, U.yellow, 0.06], [34, GROUND + 50, U.blue, -0.05], [-210, 372, U.green, 0.1], [-90, 440, U.blue, -0.12], [70, 400, U.purple, 0.08], [214, 356, U.yellow, -0.1], [-250, 500, U.yellow, 0.05], [180, 500, U.green, -0.06]]) stake(k, x, y, color, lean)
    chain(k, [-170, 330], [-20, 350], 8)
    chain(k, [40, 470], [150, 440], 8)
    for (const [x, w] of [[WO.x, 96], [TING.x, 100], [PAO.x, 66]]) k.scribble(ellipse(x, (x === PAO.x ? LEDGE : GROUND) + 5, w, 8, 14), { color: '#16141C', w: 6, p: 1, angle: 2, register: 0.2 })
    S.portal()
    ringVeil(S, 'door', AT, BR, ['#6F7C86', C.stone, C.ivory])
    const v = S.layer('seal', { rho: 1, veil: true, undraw: [0.08, 0.34] })
    for (const r of [44, 84]) v.ellipse(AT[0], AT[1], r, r, { ink: 'night', w: 2.6, p: 0.55, n: 36 })
    for (let i = 0; i < 8; i++) v.pen([gem(i * (TAU / 8) + 0.39, 46), gem(i * (TAU / 8) + 0.39, 82)], { ink: 'night', w: 2.4, p: 0.5, hand: 0.3 })
    chain(v, gem(GEMS[0][0], 128), gem(GEMS[3][0], 128), 9.5)
    chain(v, gem(GEMS[1][0], 128), gem(GEMS[2][0], 128), 9.5)
    v.scribble(ellipse(AT[0], AT[1], 26, 26, 16), { color: IRON, w: 9, p: 1.15, register: 0 })
    v.scribble(ellipse(AT[0], AT[1], 19, 19, 14), { color: M.gold, w: 7, p: 1.15, register: 0 })
    v.scribble(ellipse(AT[0], AT[1] - 2, 6, 6, 10), { color: IRON, w: 3, p: 1.15, register: 0 })
    v.wax([[AT[0], AT[1]], [AT[0], AT[1] + 11]], { color: IRON, w: 4, p: 1.15, hand: 0 })
    ringRim(S, 'doorrim', AT, BR, C.ivory)
    actor(S, 'pao', PAO, chienPao, [['tail', -58, -52], ['head', 56, -72]], (t, rig) => {
      rig.set('root', { ty: 1.6 * Math.sin(t * 1.6) })
      rig.set('tail', { rot: 0.16 * Math.sin(t * 1.9) })
      rig.set('head', { rot: 0.06 * Math.sin(t * 1.1 + 1) })
    })
    actor(S, 'chi', CHI, chiYu, [['tail', -30, 4]], (t, rig) => {
      rig.set('root', { ty: 9 * Math.sin(t * 1.5), tx: 6 * Math.sin(t * 0.7), rot: 0.08 * Math.sin(t * 1.5 + 1.2) })
      rig.set('tail', { rot: 0.24 * Math.sin(t * 5), sx: 1 + 0.08 * Math.sin(t * 7) })
    })
    actor(S, 'wo', WO, woChien, [['head', 60, -24]], (t, rig) => {
      rig.set('root', { sx: 1 + 0.02 * Math.sin(t * 1.2), tx: 3 * Math.sin(t * 0.6) })
      rig.set('head', { rot: 0.1 * Math.sin(t * 0.9) })
    })
    actor(S, 'ting', TING, tingLu, [['head', 70, -150]], (t, rig) => {
      rig.set('root', { sy: 1 + 0.012 * Math.sin(t * 1.3) })
      rig.set('head', { rot: 0.05 * Math.sin(t * 0.8), ty: 2 * Math.sin(t * 0.8 + 1) })
    })
    S.live('curse', { rho: 1 }, (q, t) => {
      DOORS.forEach(([x, base, w, h, color], d) => {
        for (let i = 0; i < 5; i++) {
          const F = rng('ruin-wisp', d, i)
          const u = (t * (0.1 + 0.06 * F()) + F()) % 1
          const px = x + (F() - 0.5) * w * 1.1
          const py = base - h * 0.5 - u * (h * 0.5 + 90)
          const sw = Math.sin(t * 2 + i * 2 + d) * 8
          q.wax([[px + sw, py + 26], [px - sw, py + 12], [px + sw * 0.6, py]], { color, w: 4.5, p: Math.sin(u * Math.PI), hand: 0.3, seed: d * 10 + i })
        }
      })
      GEMS.forEach(([a], i) => {
        const [x, y] = gem(a)
        const s = 0.5 + 0.5 * Math.sin(t * 1.8 + i * 1.6)
        if (s < 0.35) return
        q.pen([[x - 13 * s, y], [x + 13 * s, y]], { ink: 'white', w: 2.2, p: s, hand: 0, seed: 50 + i * 2 })
        q.pen([[x, y - 13 * s], [x, y + 13 * s]], { ink: 'white', w: 2.2, p: s, hand: 0, seed: 51 + i * 2 })
      })
      FIRES.forEach(([x, y], i) => {
        const a = Math.sin(t * 3.1 + i * 1.7)
        const h = 44 * (1 + 0.18 * Math.sin(t * 5 + i))
        const tongue = (dx, k1, color, w, seed) => q.wax([[x + dx, y - 78], [x + dx + a * 6 - 3, y - 78 - h * 0.5 * k1], [x + a * 8, y - 78 - h * k1]], { color, w, p: 1.1, hand: 0.6, seed })
        tongue(-7, 0.8, C.scarlet, 15, 150 + i * 4)
        tongue(7, 1, C.scarlet, 14, 151 + i * 4)
        tongue(0, 0.75, C.tangerine, 11, 152 + i * 4)
        tongue(1, 0.45, C.marigold, 7, 153 + i * 4)
      })
      twinkles(q, t, [[-420, -500, 10], [300, -470, 9], [-120, -520, 8], [520, -520, 10]], 60)
      for (let i = 0; i < 10; i++) {
        const F = rng('ruin-ember', i)
        const u = (t * (0.2 + 0.2 * F()) + F()) % 1
        q.dot(CHI.x + 30 + F() * 90 + Math.sin(t * 2 + i) * 8, CHI.y + 9 * Math.sin(t * 1.5) - 10 - u * 110, 2.2 + 2 * F(), { tool: 'wax', color: i % 3 ? C.marigold : C.scarlet, p: 1.1 - u, seed: 80 + i })
      }
      for (let i = 0; i < 9; i++) {
        const F = rng('ruin-snow', i)
        const u = (t * (0.08 + 0.06 * F()) + F()) % 1
        q.dot(PAO.x - 110 + F() * 220 + Math.sin(t + i * 2) * 10, LEDGE - 170 + u * 170, 2 + 1.6 * F(), { tool: 'wax', color: i % 2 ? C.ivory : U.ice, p: 1 - u * 0.7, seed: 100 + i })
      }
      for (let i = 0; i < 6; i++) {
        const F = rng('ruin-leaf', i)
        const u = (t * (0.06 + 0.05 * F()) + F()) % 1
        const x = WO.x - 100 + F() * 200 + Math.sin(t * 1.4 + i * 2) * 16
        const y = GROUND - 190 + u * 190
        const a = t * 1.5 + i
        q.wax([[x - 7 * Math.cos(a), y - 4 * Math.sin(a)], [x + 7 * Math.cos(a), y + 4 * Math.sin(a)]], { color: [C.clay, C.umber, '#A8842E'][i % 3], w: 5, p: 1.1 - u * 0.6, hand: 0.2, seed: 120 + i })
      }
      for (let i = 0; i < 3; i++) {
        const u = (t * 0.25 + i / 3) % 1
        q.wax(arc(TING.x - 124, GROUND - 50, 8 + u * 22, 2.2, 4.1, 6), { color: C.stone, w: 3, p: 0.8 * (1 - u), hand: 0.2, seed: 140 + i })
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 430], [-720, 384], [-560, 440], [-430, 600]], 900, { colors: ['#16141C', '#2C2940'], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
    ridge(fr, [[430, 610], [560, 446], [720, 396], [900, 436]], 900, { colors: ['#16141C', '#2C2940'], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
  }
}
