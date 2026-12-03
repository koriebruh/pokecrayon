import { C } from '../kit/palette.js'
import { rng, TAU, lerp } from '../engine/rng.js'
import { ellipse, arc } from '../engine/geom.js'
import { bands, ridge, cloud, glow } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim } from '../kit/space.js'
import { part } from '../kit/mon.js'
import { charizard, venusaur, blastoise, K, MOUTH, BLOOM, CANNONS, TAIL } from '../kit/mon-starters.js'

const AT = [0, -150]
const BR = 116
const hole = roundHole(AT, BR, 'starters')
const HOR = 46
const CH = { x: -50, y: 240, s: 0.84 }
const VE = { x: -214, y: 258, s: 0.78 }
const BL = { x: 212, y: 258, s: 0.86 }
const FANS = [C.scarlet, C.marigold, C.ivory, C.sky, C.rose, C.tangerine, C.lagoon, C.navy]
const mouth = [CH.x + MOUTH[0] * CH.s, CH.y + MOUTH[1] * CH.s]
const bloom = [VE.x + BLOOM[0] * VE.s, VE.y + BLOOM[1] * VE.s]
const guns = CANNONS.map(([x, y]) => [BL.x - x * BL.s, BL.y + y * BL.s])
const tailTip = [CH.x + TAIL[0] * CH.s, CH.y + TAIL[1] * CH.s]

function stand(k) {
  const R = rng('starters-crowd')
  part(k, [[-470, HOR + 6], [-440, -92], [440, -92], [470, HOR + 6]], C.slate, { raw: true, w: 16, tint: C.dusk, tp: 0.5, line: false })
  for (let r = 0; r < 4; r++) {
    const y = -70 + r * 28
    k.wax([[-448 - r * 6, y + 12], [448 + r * 6, y + 12]], { color: C.stone, w: 5, p: 0.9, hand: 0.4 })
    for (let i = 0; i < 44; i++) {
      const x = -436 + i * 20 + (R() - 0.5) * 8 + (r % 2) * 9
      if (Math.hypot(x - AT[0], y - AT[1]) < BR + 16) continue
      k.scribble(ellipse(x, y + 2, 6, 7, 8), { color: R.pick(FANS), w: 5, p: 1.15, register: 0 })
      k.dot(x, y - 8, 3.6, { tool: 'wax', color: R() < 0.7 ? C.peach : C.umber, p: 1.15 })
    }
  }
  part(k, [[-500, -92], [-470, -124], [470, -124], [500, -92]], C.scarlet, { raw: true, w: 10, tint: C.clay, tp: 0.5, line: false })
  k.pen([[-470, -124], [470, -124]], { ink: 'night', w: 2.6, p: 0.6, hand: 0.3 })
  k.wax([[-486, -96], [486, -96]], { color: C.ivory, w: 5, p: 1.1, hand: 0.3 })
  for (const x of [-420, -250, 250, 420]) {
    k.wax([[x, -124], [x, -176]], { color: C.stone, w: 5, p: 1.1, hand: 0.3 })
    part(k, [[x + 2, -176], [x + 40, -166], [x + 2, -154]], x < 0 ? C.marigold : C.sky, { raw: true, w: 5, ink: 'night', lp: 0.5 })
  }
  part(k, [[-474, HOR + 14], [-474, HOR - 6], [474, HOR - 6], [474, HOR + 14]], C.ivory, { raw: true, w: 8, line: false })
  k.pen([[-474, HOR + 14], [474, HOR + 14]], { ink: 'night', w: 2.4, p: 0.5, hand: 0.3 })
}

function field(k) {
  const R = rng('starters-field')
  bands(k, -820, 820, [
    { y0: HOR, y1: 150, color: C.leaf, w: 34, p: 1.05, len: 360 },
    { y0: 130, y1: 820, color: C.leaf, w: 46, p: 1.05, len: 420 },
    { y0: HOR + 4, y1: 110, color: C.moss, w: 20, p: 0.5, len: 300, n: 3 },
    { y0: 120, y1: 800, color: C.deep, w: 40, p: 0.45, len: 380, n: 10 }
  ])
  const line = (pts, w = 8) => {
    k.wax(pts, { color: C.ivory, w, p: 1.15, hand: 0.5 })
    k.wax(pts, { color: C.ivory, w: w * 0.7, p: 1.15, hand: 0.5 })
  }
  line([[-350, 86], [350, 86]], 6)
  line([[-350, 86], [-600, 380]], 9)
  line([[350, 86], [600, 380]], 9)
  line([[-600, 380], [600, 380]], 11)
  line([[-446, 200], [446, 200]], 7)
  line(ellipse(0, 200, 150, 40, 30).concat([[150, 200]]), 7)
  k.scribble(ellipse(0, 200, 30, 9, 12), { color: C.ivory, w: 6, p: 1.15, register: 0 })
  for (let i = 0; i < 46; i++) {
    const x = -780 + R() * 1560
    const y = 110 + R() * 660
    k.wax([[x, y], [x + 3 - R() * 6, y - 10 - R() * 8]], { color: R() < 0.5 ? C.deep : C.pine, w: 4, p: 0.8, hand: 0.4 })
  }
}

export default {
  id: 'starters',
  name: 'The first choice',
  when: 'Kanto · the first choice',
  mood: 'clash',
  ma: 0,
  ratio: 6,
  center: [0, -20],
  alt: 'A grassy battle arena with white boundary lines and a crowd in a small stand. In the middle an orange dragon with blue-green wings breathes fire upward; on the left a blue-green toad with a great pink flower on its back fires a beam of sunlight; on the right a blue turtle with a brown shell shoots water from two cannons. Fire, water and light meet in one bright ball above the field.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('arena', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -330, color: C.dusk, w: 54, p: 0.9, len: 440 },
      { y0: -360, y1: -150, color: C.sky, w: 46, p: 0.95, len: 400 },
      { y0: -180, y1: HOR + 10, color: C.mist, w: 40, p: 0.95, len: 380 }
    ])
    const R = rng('starters-sky')
    for (const [x, y, s] of [[-520, -330, 90], [-300, -250, 60], [330, -300, 80], [560, -210, 70], [-640, -160, 60], [120, -420, 70], [-120, -470, 90]]) cloud(k, x, y, s, { color: C.ivory, shade: C.mist, p: 0.95, n: 4 })
    glow(k, AT[0], AT[1], [{ r: 126, color: C.ivory, p: 1 }, { r: 150, color: C.butter, p: 0.95 }, { r: 186, color: C.marigold, p: 0.5 }], { r0: 122, r1: 190, w: 16, mix: 22, len: 100 })
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU + R() * 0.2
      const r1 = 176 + R() * 50
      k.wax([[AT[0] + Math.cos(a) * 132, AT[1] + Math.sin(a) * 132], [AT[0] + Math.cos(a) * r1, AT[1] + Math.sin(a) * r1]], { color: [C.tangerine, C.sky, C.butter][i % 3], w: 6, p: 0.95, hand: 0.4 })
    }
    for (let i = 0; i < 9; i++) {
      const x = (i < 5 ? -800 : -160) + i * 96 + R() * 30
      k.scribble(ellipse(x, HOR - 60 - R() * 30, 44 + R() * 16, 50 + R() * 16, 14), { color: i % 2 ? C.deep : C.pine, w: 14, p: 1.05, register: 0.3 })
    }
    stand(k)
    field(k)
    for (const [o, rx] of [[CH, 96], [VE, 100], [BL, 86]]) k.scribble(ellipse(o.x, o.y + 4, rx, 11, 14), { color: C.pine, w: 8, p: 1.05, angle: 3, register: 0.2 })
    S.portal()
    ringVeil(S, 'ball', AT, BR, [C.tangerine, K.blue, C.butter])
    ringRim(S, 'ballrim', AT, BR, C.ivory, { ink: 'night' })
    const CP = S.puppet('charizard', {
      rho: 1.02,
      animate: (t, rig) => {
        const f = Math.sin(t * 2.2)
        rig.set('root', { ty: 2.5 * Math.sin(t * 2.2 - 1), sy: 1 + 0.012 * Math.sin(t * 2.2) })
        rig.set('wl', { rot: 0.12 * f })
        rig.set('wr', { rot: -0.12 * f })
      }
    })
    CP.rig.get('root').at = [CH.x, CH.y]
    CP.rig.bone('wl', { at: [CH.x - 14 * CH.s, CH.y - 134 * CH.s] })
    CP.rig.bone('wr', { at: [CH.x + 14 * CH.s, CH.y - 134 * CH.s] })
    CP.ink.at(CH, () => charizard(CP.ink, (name, fn) => CP.ink.bind(CP.rig.rigid(name), fn)))
    const VP = S.puppet('venusaur', { rho: 1.04, animate: (t, rig) => rig.set('root', { sy: 1 + 0.02 * Math.sin(t * 1.6), rot: 0.008 * Math.sin(t * 0.8) }) })
    VP.rig.bone('turn', { at: [VE.x, VE.y] })
    VP.rig.get('root').at = [VE.x, VE.y]
    VP.ink.at(VE, () => venusaur(VP.ink))
    const BP = S.puppet('blastoise', { rho: 1.04, animate: (t, rig) => rig.set('root', { sy: 1 + 0.014 * Math.sin(t * 1.9 + 1), tx: 1.6 * Math.sin(t * 9) }) })
    BP.rig.bone('turn', { at: [BL.x, BL.y] })
    BP.rig.get('root').at = [BL.x, BL.y]
    BP.ink.at({ ...BL, flip: true }, () => blastoise(BP.ink))
    S.live('clash', { rho: 1.03 }, (q, t) => {
      const edge = (a, d = 0) => [AT[0] + Math.cos(a) * (BR + d), AT[1] + Math.sin(a) * (BR + d)]
      const fe = edge(1.5, 6)
      for (let i = 0; i < 5; i++) {
        const a = Math.sin(t * 5 + i * 1.9) * 10
        const b = Math.sin(t * 7 + i * 2.7) * 8
        const dx = (i - 2) * 5
        q.wax([[mouth[0] + dx * 0.3, mouth[1]], [lerp(mouth[0], fe[0], 0.3) + 14 + a + dx, lerp(mouth[1], fe[1], 0.4)], [lerp(mouth[0], fe[0], 0.7) + 8 + b + dx * 1.6, lerp(mouth[1], fe[1], 0.75)], [fe[0] + dx * 4 + a * 0.5, fe[1]]], { color: [C.scarlet, C.scarlet, C.tangerine, C.marigold, C.butter][i], w: [26, 22, 17, 11, 6][i], p: 1.1, hand: 0.7, seed: i })
      }
      const sb = edge(2.45, 4)
      const fl = 0.75 + 0.25 * Math.sin(t * 11)
      q.wax([bloom, sb], { color: C.butter, w: 24 * fl, p: 1.05, hand: 0.2, seed: 10 })
      q.wax([bloom, sb], { color: C.ivory, w: 11 * fl, p: 1.15, hand: 0.2, seed: 11 })
      q.wax([[bloom[0] + 6, bloom[1] + 12], [sb[0] + 6, sb[1] + 12]], { color: C.leaf, w: 3.4, p: 0.9, hand: 0.3, seed: 12 })
      q.wax([[bloom[0] - 8, bloom[1] - 12], [sb[0] - 6, sb[1] - 12]], { color: C.marigold, w: 3.4, p: 0.9, hand: 0.3, seed: 13 })
      for (let i = 0; i < 6; i++) {
        const u = (t * 0.9 + i / 6) % 1
        const a = (i / 6) * TAU + t
        q.dot(bloom[0] + Math.cos(a) * 46 * (1 - u), bloom[1] + Math.sin(a) * 24 * (1 - u), 3, { tool: 'wax', color: C.butter, p: 1.1, seed: 14 + i })
      }
      guns.forEach((g, j) => {
        const we = edge(0.5 + j * 0.34, 4)
        const mid = [lerp(g[0], we[0], 0.5), lerp(g[1], we[1], 0.5) - 26 + Math.sin(t * 6 + j) * 5]
        q.wax([g, mid, we], { color: K.blue, w: 17, p: 1.1, hand: 0.5, seed: 20 + j * 4 })
        q.wax([g, [mid[0], mid[1] - 3], we], { color: C.sky, w: 9, p: 1.1, hand: 0.6, seed: 21 + j * 4 })
        q.wax([[g[0] - 4, g[1] - 4], [mid[0] - 2, mid[1] - 8 + Math.sin(t * 9 + j) * 3], [we[0], we[1] - 5]], { color: C.ivory, w: 3.4, p: 1, hand: 0.6, seed: 22 + j * 4 })
      })
      for (let i = 0; i < 14; i++) {
        const F = rng('starters-drop', i)
        const u = (t * (0.5 + 0.4 * F()) + F()) % 1
        const g = guns[i % 2]
        const we = edge(0.5 + (i % 2) * 0.34, 0)
        q.dot(lerp(g[0], we[0], u) + (F() - 0.5) * 30, lerp(g[1], we[1], u) - 26 * Math.sin(u * Math.PI) + 14 + 40 * u * F(), 2.6 + F() * 2, { tool: 'wax', color: i % 3 ? C.sky : C.ivory, p: 1.1 - u * 0.5, seed: 30 + i })
      }
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU + t * (i % 2 ? 1.1 : -0.8)
        const r = BR + 12 + 9 * Math.sin(t * 3 + i * 1.3)
        q.wax(arc(AT[0], AT[1], r, a, a + 0.32, 4), { color: [C.tangerine, K.blue, C.butter][i % 3], w: 6, p: 1.05, hand: 0.3, seed: 50 + i })
      }
      for (let i = 0; i < 10; i++) {
        const s = 0.5 + 0.5 * Math.sin(t * 4 + i * 2.2)
        if (s < 0.5) continue
        const a = (i / 10) * TAU + 0.3
        const [x, y] = edge(a, 44 + 10 * Math.sin(i * 3.1))
        q.pen([[x - 9 * s, y], [x + 9 * s, y]], { ink: 'white', w: 2.4, p: s, hand: 0, seed: 70 + i * 2 })
        q.pen([[x, y - 9 * s], [x, y + 9 * s]], { ink: 'white', w: 2.4, p: s, hand: 0, seed: 71 + i * 2 })
      }
      const [tx, ty] = tailTip
      const h = 44 + 8 * Math.sin(t * 6)
      const w = Math.sin(t * 4.3) * 6
      q.wax([[tx, ty + 6], [tx - 4 + w * 0.4, ty - h * 0.5], [tx + w, ty - h]], { color: C.scarlet, w: 17, p: 1.1, hand: 0.6, seed: 95 })
      q.wax([[tx, ty + 6], [tx + w * 0.3, ty - h * 0.36], [tx + w * 0.7, ty - h * 0.7]], { color: C.marigold, w: 10, p: 1.1, hand: 0.6, seed: 96 })
      q.wax([[tx, ty + 6], [tx + w * 0.2, ty - h * 0.3]], { color: C.butter, w: 5, p: 1.1, hand: 0.4, seed: 97 })
      for (let i = 0; i < 12; i++) {
        const F = rng('starters-fan', i)
        const x = -420 + F() * 840
        const y = -74 + Math.floor(F() * 4) * 28
        if (Math.hypot(x - AT[0], y - AT[1]) < BR + 50) continue
        const up = Math.max(0, Math.sin(t * 5 + i * 1.7))
        q.wax([[x - 5, y - 6], [x - 8, y - 14 - 8 * up]], { color: C.peach, w: 2.6, p: 1.1, hand: 0.2, seed: 100 + i * 2 })
        q.wax([[x + 5, y - 6], [x + 8, y - 14 - 8 * up]], { color: C.peach, w: 2.6, p: 1.1, hand: 0.2, seed: 101 + i * 2 })
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 430], [-720, 396], [-560, 446], [-430, 600]], 900, { colors: [C.pine, C.deep], w: 34, p: 1.1, ps: [1.1, 0.5], line: false })
    ridge(fr, [[430, 600], [560, 446], [720, 396], [900, 430]], 900, { colors: [C.pine, C.deep], w: 34, p: 1.1, ps: [1.1, 0.5], line: false })
  }
}
