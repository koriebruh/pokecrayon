import { C } from '../kit/palette.js'
import { rng, TAU } from '../engine/rng.js'
import { ellipse } from '../engine/geom.js'
import { bands, ridge, cloud, glow, grassLine } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim } from '../kit/space.js'
import { part } from '../kit/mon.js'
import { treeFern, bush, cycad } from '../kit/plants.js'
import { urshifu, kubfu, zarude, D } from '../kit/mon-dojo.js'

const AT = [0, -110]
const BR = 116
const hole = roundHole(AT, BR, 'dojo')
const SEA = 62
const LAND = 150
const URS = { x: -52, y: 276, s: 0.62 }
const KUB = { x: 150, y: 280, s: 0.66, flip: true }
const PIV = [-258, -96]
const ZS = 0.6
const LEN = 190
const hit = (t) => {
  const u = (t * 0.7) % 1
  return u < 0.12 ? u / 0.12 : Math.max(0, 1 - (u - 0.12) / 0.3)
}

function tower(k, x, y, body, dark, roof, trim, glass) {
  const o = { ink: 'night', lp: 0.7, raw: true, lw: 2.2 }
  part(k, [[x - 44, y + 10], [x - 38, y - 8], [x + 38, y - 8], [x + 44, y + 10]], C.stone, { ...o, w: 7 })
  for (let i = 0; i < 4; i++) {
    const hw = 30 - 4.5 * i
    const yy = y - 8 - 56 * i
    part(k, [[x - hw, yy], [x - hw + 2, yy - 42], [x + hw - 2, yy - 42], [x + hw, yy]], body, { ...o, w: 9, tint: dark, tp: 0.5, cover: 0.5 })
    k.scribble([[x + hw * 0.2, yy], [x + hw * 0.2, yy - 42], [x + hw - 2, yy - 42], [x + hw, yy]], { color: dark, w: 7, p: 0.6, angle: 80, register: 0.2 })
    for (const dx of [-0.45, 0.4]) k.scribble([[x + dx * hw - 4, yy - 12], [x + dx * hw - 4, yy - 30], [x + dx * hw + 4, yy - 30], [x + dx * hw + 4, yy - 12]], { color: glass, w: 4, p: 1.15, register: 0 })
    part(k, [[x - hw - 22, yy - 50], [x - hw - 8, yy - 40], [x + hw + 8, yy - 40], [x + hw + 22, yy - 50], [x + hw - 2, yy - 54], [x + hw - 8, yy - 62], [x - hw + 8, yy - 62], [x - hw + 2, yy - 54]], roof, { ...o, w: 7 })
    k.wax([[x - hw - 16, yy - 46], [x + hw + 16, yy - 46]], { color: trim, w: 3.4, p: 1, hand: 0.4 })
  }
  k.wax([[x, y - 236], [x, y - 268]], { color: roof, w: 6, p: 1.15, hand: 0.4 })
  k.dot(x, y - 272, 5, { tool: 'wax', color: trim, p: 1.15 })
}

function tree(k) {
  const trunk = [[-470, 420], [-452, 200], [-436, 20], [-420, -120], [-400, -240]]
  k.wax(trunk, { color: C.bark, w: 46, p: 1.15, hand: 0.6 })
  k.wax(trunk.map(([x, y]) => [x - 10, y]), { color: C.umber, w: 14, p: 0.8, hand: 0.8 })
  k.pen(trunk.map(([x, y]) => [x + 24, y]), { ink: 'night', w: 2.6, p: 0.5 })
  const br = [[-428, -60], [-370, -100], [-300, -106], [-236, -98]]
  k.wax(br, { color: C.bark, w: 20, p: 1.15, hand: 0.5 })
  k.wax(br.map(([x, y]) => [x, y - 5]), { color: C.umber, w: 6, p: 0.8, hand: 0.6 })
  k.pen(br.map(([x, y]) => [x, y + 11]), { ink: 'night', w: 2.4, p: 0.5 })
  for (const [x, y, r] of [[-470, -250, 150], [-350, -190, 60], [-580, -120, 120], [-640, -330, 130]]) bush(k, x, y + r * 0.5, r, { colors: [C.pine, C.deep, C.leaf], n: 6, p: 1.05, amp: 4 })
  for (const x of [-390, -350, -322]) k.wax([[x, -100], [x + 6, -40 - (x % 40)], [x - 2, 10 - (x % 30)]], { color: D.vine, w: 4, p: 1, hand: 0.8 })
}

export default {
  id: 'dojo',
  name: 'Two towers',
  when: 'Galar · the Isle of Armor',
  mood: 'jungle',
  ma: 0,
  ratio: 6,
  center: [0, -10],
  alt: 'A jungle island at sunrise. The big round sun sits between two pagoda towers on far hills, one dark and one blue. In a sandy clearing a tall gray and black bear with a long white headband throws a punch with a white fist, a small gray bear cub copies it, and a black monkey wrapped in green vines swings from a tree on a vine.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('isle', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -420, color: C.dusk, w: 54, p: 0.9, len: 400 },
      { y0: -450, y1: -230, color: C.sky, w: 46, p: 1, len: 360 },
      { y0: -250, y1: -90, color: C.mist, w: 40, p: 1, len: 340 },
      { y0: -110, y1: SEA + 6, color: C.butter, w: 34, p: 0.95, len: 300 },
      { y0: 0, y1: SEA, color: C.peach, w: 20, p: 0.7, len: 260, n: 3 }
    ])
    glow(k, AT[0], AT[1], [{ r: 124, color: C.ivory, p: 1 }, { r: 160, color: C.butter, p: 0.95 }, { r: 204, color: C.peach, p: 0.5 }], { r0: 122, r1: 208, w: 18, mix: 28, len: 110 })
    const R = rng('dojo-sky')
    for (let i = 0; i < 9; i++) {
      const x = -760 + i * 190 + R() * 60
      const y = -300 - R() * 320
      if (Math.hypot(x - AT[0], y - AT[1]) < 250) continue
      cloud(k, x, y, 80 + R() * 50, { color: C.ivory, shade: C.mist, p: 0.95, n: 4 })
    }
    bands(k, -820, 820, [
      { y0: SEA, y1: LAND + 20, color: C.lagoon, w: 26, p: 1.05, len: 320 },
      { y0: SEA + 30, y1: LAND + 20, color: C.teal, w: 18, p: 0.6, len: 240, n: 3 },
      { y0: SEA + 4, y1: SEA + 40, color: C.butter, w: 6, p: 0.8, len: 120, n: 3 }
    ])
    ridge(k, [[-560, SEA + 14], [-400, 40], [-200, 22], [-90, 48], [-44, SEA + 14]], SEA + 22, { colors: ['#7FB07A', C.deep], w: 18, p: 1.05, ps: [1.1, 0.5], line: false })
    ridge(k, [[44, SEA + 14], [90, 48], [200, 22], [400, 40], [560, SEA + 14]], SEA + 22, { colors: ['#7FB07A', C.deep], w: 18, p: 1.05, ps: [1.1, 0.5], line: false })
    for (const s of [-1, 1]) for (let i = 0; i < 7; i++) k.scribble(ellipse(s * (110 + i * 62 + R() * 20), 44 - Math.sin(i * 0.5) * 16 + R() * 8, 20 + R() * 8, 14 + R() * 6, 10), { color: i % 2 ? C.deep : C.pine, w: 9, p: 1, register: 0.3 })
    tower(k, -184, 28, '#4A4252', '#2A2630', '#26222C', C.scarlet, C.marigold)
    tower(k, 184, 28, '#4F86C8', '#2F5FA0', '#2A4A86', C.ivory, C.butter)
    ridge(k, [[-820, LAND + 4], [-420, LAND - 8], [0, LAND + 4], [420, LAND - 8], [820, LAND + 4]], 900, { colors: [C.leaf, C.deep, C.moss], w: 40, p: 1.1, ps: [1.1, 0.5, 0.35], line: false })
    k.scribble(ellipse(50, 284, 268, 50, 26), { color: C.sand, w: 16, p: 1.15, angle: 3, register: 0.4 })
    k.scribble(ellipse(40, 290, 220, 34, 22), { color: C.peach, w: 10, p: 0.5, angle: -6, register: 0.5 })
    grassLine(k, [[-240, 250], [-60, 232], [140, 232], [330, 252]], { h: 14, colors: [C.deep, C.pine] })
    grassLine(k, [[-820, 420], [-300, 380], [200, 400], [820, 380]], { h: 22, colors: [C.deep, C.pine], pen: 'blue' })
    grassLine(k, [[-820, 600], [0, 560], [820, 620]], { h: 26, colors: [C.pine, C.deep] })
    for (const [P, rx] of [[URS, 80], [KUB, 40]]) k.scribble(ellipse(P.x, P.y + 4, rx, 8, 14), { color: C.umber, w: 6, p: 0.9, angle: 2, register: 0.2 })
    k.scribble(ellipse(PIV[0], 268, 60, 8, 14), { color: C.pine, w: 6, p: 0.9, angle: 2, register: 0.2 })
    tree(k)
    treeFern(k, 470, 300, 250, { lean: -0.1 })
    treeFern(k, 620, 240, 300, { lean: 0.12 })
    cycad(k, 380, 330, 1)
    bush(k, 560, 380, 90, { colors: [C.deep, C.pine, C.leaf], p: 1 })
    bush(k, -620, 400, 100, { colors: [C.deep, C.pine, C.leaf], p: 1 })
    cycad(k, -350, 350, 0.9)
    S.portal()
    ringVeil(S, 'sun', AT, BR, [C.tangerine, C.marigold, C.butter])
    ringRim(S, 'sunrim', AT, BR, C.ivory, { ink: 'sepia' })
    const Zp = S.puppet('zarude', { rho: 1.03, animate: (t, rig) => rig.set('root', { rot: -0.11 + 0.15 * Math.sin(t * 1.5) }) })
    Zp.rig.bone('turn', { at: PIV })
    Zp.rig.get('root').at = PIV
    Zp.ink.at({ x: PIV[0], y: PIV[1] + LEN, s: ZS }, () => zarude(Zp.ink, LEN / ZS))
    const U = S.puppet('urshifu', {
      rho: 1.03,
      animate: (t, rig) => {
        const h = hit(t)
        rig.set('root', { tx: 6 * h, ty: 1.5 * Math.sin(t * 1.4), rot: 0.03 * h })
        rig.set('punch', { tx: -20 + 24 * h, ty: 4 - 4 * h })
      }
    })
    U.rig.get('root').at = [URS.x, URS.y]
    U.rig.bone('punch', { at: [URS.x + 34 * URS.s, URS.y - 178 * URS.s] })
    U.ink.at(URS, () => urshifu(U.ink, (name, fn) => U.ink.bind(U.rig.rigid(name), fn)))
    const K = S.puppet('kubfu', { rho: 1.03, animate: (t, rig) => rig.set('root', { ty: -12 * hit(t - 0.35), rot: -0.1 * hit(t - 0.35) }) })
    K.rig.bone('turn', { at: [KUB.x, KUB.y] })
    K.rig.get('root').at = [KUB.x, KUB.y]
    K.ink.at(KUB, () => kubfu(K.ink))
    S.live('air', { rho: 1 }, (q, t) => {
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU + t * 0.12
        const u = 0.5 + 0.5 * Math.sin(t * 1.8 + i * 1.9)
        const r0 = BR + 16
        const r1 = BR + 30 + 26 * u
        q.wax([[AT[0] + Math.cos(a) * r0, AT[1] + Math.sin(a) * r0], [AT[0] + Math.cos(a) * r1, AT[1] + Math.sin(a) * r1]], { color: i % 2 ? C.marigold : C.butter, w: 6, p: 0.6 + 0.4 * u, hand: 0.2, seed: i })
      }
      for (let i = 0; i < 9; i++) {
        const F = rng('dojo-wave', i)
        const x = -520 + F() * 1040 + Math.sin(t * 0.7 + i) * 24
        const y = SEA + 14 + F() * 66
        const u = 0.5 + 0.5 * Math.sin(t * 1.4 + i * 2)
        q.wax([[x - 22, y], [x - 8, y - 4 - 2 * u], [x + 8, y - 4 - 2 * u], [x + 22, y]], { color: C.ivory, w: 4, p: 0.4 + 0.6 * u, hand: 0.3, seed: 20 + i })
      }
      for (let i = 0; i < 3; i++) {
        const x = ((t * 26 + i * 420) % 1300) - 650
        const y = -250 + i * 34 + Math.sin(t * 0.9 + i) * 10
        const f = Math.sin(t * 7 + i * 2) * 7
        q.wax([[x - 16, y - f], [x - 6, y - 3], [x, y + 2], [x + 6, y - 3], [x + 16, y - f]], { color: C.ivory, w: 4, p: 1.1, hand: 0.2, seed: 40 + i })
      }
      for (let i = 0; i < 8; i++) {
        const F = rng('dojo-leaf', i)
        const u = (t * (0.07 + 0.05 * F()) + F()) % 1
        const x = -520 + F() * 420 + Math.sin(t * 1.6 + i * 2) * 22 + u * 70
        const y = -120 + u * 420
        q.wax([[x - 6, y - 3], [x + 6, y + 3]], { color: i % 2 ? D.vineL : C.deep, w: 5, p: 1 - u * 0.4, hand: 0.2, seed: 50 + i })
      }
      const h = hit(t)
      if (h > 0.35) {
        const fx = URS.x + 164 * URS.s
        const fy = URS.y - 180 * URS.s
        for (let i = 0; i < 5; i++) {
          const a = -0.9 + i * 0.45
          q.pen([[fx + Math.cos(a) * 10, fy + Math.sin(a) * 10], [fx + Math.cos(a) * (16 + 16 * h), fy + Math.sin(a) * (16 + 16 * h)]], { ink: 'white', w: 2.6, p: h, hand: 0, seed: 70 + i })
        }
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 440], [-720, 400], [-560, 450], [-430, 620]], 900, { colors: [C.pine, C.deep], w: 34, p: 1.1, ps: [1.15, 0.5], line: false })
    ridge(fr, [[430, 620], [560, 450], [720, 400], [900, 440]], 900, { colors: [C.pine, C.deep], w: 34, p: 1.1, ps: [1.15, 0.5], line: false })
  }
}
