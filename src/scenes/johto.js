import { C } from '../kit/palette.js'
import { rng, lerp } from '../engine/rng.js'
import { arc, ellipse } from '../engine/geom.js'
import { bands, ridge, cloud, glow } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim } from '../kit/space.js'
import { part } from '../kit/mon.js'
import { hooh, raikou, entei, suicune, J } from '../kit/mon-johto.js'

const AT = [-40, -100]
const BR = 116
const hole = roundHole(AT, BR, 'johto')
const TX = -392
const TY = 212
const WOOD = '#6E4630'
const ROOF = '#33303E'
const GLOOM = '#4C4660'
const INDIGO = '#3C3560'
const BOW = [C.scarlet, C.tangerine, C.marigold, C.leaf, C.sky, J.purple]
const FIRES = [[TX, TY - 318, 96], [TX - 78, TY - 72, 56], [TX + 70, TY - 150, 56], [TX - 56, TY - 228, 50], [TX + 30, TY - 20, 40], [TX - 20, TY - 176, 38], [TX + 52, TY - 300, 44], [TX - 108, TY + 6, 34]]
const BEASTS = [[raikou, -200, 264, 0], [entei, -6, 244, 1.3], [suicune, 186, 264, 2.6]]

function tower(k) {
  const o = { ink: 'night', lp: 0.7, raw: true }
  for (let i = 0; i < 4; i++) {
    const hw = 64 - 11 * i
    const y = TY - 78 * i
    part(k, [[TX - hw, y + 4], [TX - hw, y - 56], [TX + hw, y - 56], [TX + hw, y + 4]], WOOD, { ...o, w: 12, tint: C.black, tp: 0.5, cover: 0.45 })
    for (const dx of [-0.5, 0, 0.5]) {
      const wx = TX + dx * hw * 1.1
      k.scribble([[wx - 8, y - 12], [wx - 8, y - 42], [wx + 8, y - 42], [wx + 8, y - 12]], { color: dx === 0 ? C.tangerine : C.marigold, w: 6, p: 1.15, register: 0 })
    }
    k.pen([[TX - hw, y - 8], [TX + hw, y - 8]], { ink: 'night', w: 2.4, p: 0.6 })
    part(k, [[TX - hw - 40, y - 68], [TX - hw - 18, y - 52], [TX + hw + 18, y - 52], [TX + hw + 40, y - 68], [TX + hw + 8, y - 66], [TX + hw - 10, y - 80], [TX - hw + 10, y - 80], [TX - hw - 8, y - 66]], ROOF, { ...o, w: 9, ink: 'white', lp: 0.35 })
    k.wax([[TX - hw - 34, y - 64], [TX - hw - 12, y - 56], [TX + hw + 12, y - 56], [TX + hw + 34, y - 64]], { color: C.tangerine, w: 4, p: 0.9, hand: 0.4 })
  }
  k.wax([[TX, TY - 312], [TX + 4, TY - 372]], { color: ROOF, w: 7, p: 1.15, hand: 0.6 })
  k.wax([[TX - 10, TY - 340], [TX + 14, TY - 344]], { color: ROOF, w: 5, p: 1.15 })
}

export default {
  id: 'johto',
  name: 'The tower that burned',
  when: 'Johto · Ecruteak',
  mood: 'fire',
  ma: 0,
  ratio: 6,
  center: [0, -20],
  alt: 'At dusk a wooden pagoda burns as the first rain falls. A great red and gold bird flies away over the low sun, trailing a rainbow, and at the foot of the tower three reborn beasts run off: a yellow tiger with a storm-cloud mane, a brown lion crowned with smoke, and a blue one with white ribbons.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('dusk', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -270, color: INDIGO, w: 54, p: 1, len: 400 },
      { y0: -300, y1: -150, color: '#7A4770', w: 46, p: 0.95, len: 360 },
      { y0: -170, y1: -50, color: '#C4574F', w: 40, p: 0.95, len: 340 },
      { y0: -70, y1: 50, color: C.tangerine, w: 38, p: 0.95, len: 320 },
      { y0: 30, y1: 140, color: C.marigold, w: 36, p: 0.95, len: 300 },
      { y0: 120, y1: 200, color: C.butter, w: 30, p: 0.9, len: 300 }
    ])
    glow(k, AT[0], AT[1], [{ r: 124, color: C.butter, p: 0.9 }, { r: 170, color: C.marigold, p: 0.75 }, { r: 210, color: C.tangerine, p: 0.45 }], { r0: 124, r1: 214, w: 18, mix: 30, len: 110 })
    const R = rng('johto-sky')
    for (let i = 0; i < 10; i++) cloud(k, -780 + (i % 5) * 170 + R() * 60, -250 - Math.floor(i / 5) * 190 - R() * 60, 110 + R() * 60, { color: i % 2 ? GLOOM : '#5B5470', shade: C.navy, p: 0.95, n: 5 })
    for (let i = 0; i < 4; i++) cloud(k, 300 + i * 150 + R() * 40, -330 - R() * 200, 100 + R() * 50, { color: GLOOM, shade: C.navy, p: 0.9, n: 4 })
    for (const [x, y, s] of [[TX - 20, TY - 400, 46], [TX - 60, TY - 460, 60], [TX - 130, TY - 520, 78], [TX - 230, TY - 560, 90]]) cloud(k, x, y, s, { color: C.ash, shade: C.black, p: 0.95, n: 3 })
    BOW.forEach((c, i) => k.wax(arc(AT[0], AT[1], 136 + i * 8.5, -Math.PI - 0.5, 0.3, 30), { color: c, w: 9.5, p: 1.1, hand: 0.7 }))
    ridge(k, [[-820, 150], [-600, 120], [-430, 150], [-200, 132], [0, 160], [200, 128], [420, 150], [620, 116], [820, 150]], 320, { colors: ['#5A4A72', INDIGO], w: 30, p: 1.05, ps: [1.1, 0.5], line: false })
    for (let i = 0; i < 16; i++) {
      const x = -780 + i * 104 + R() * 40
      if (Math.abs(x - TX) < 130) continue
      const y = 138 + R() * 14
      k.scribble(ellipse(x, y - 22, 26 + R() * 14, 30 + R() * 10, 12), { color: i % 3 ? '#8E3B3A' : C.clay, w: 12, p: 1.05, register: 0.3 })
      k.wax([[x, y + 14], [x, y - 10]], { color: C.bark, w: 5, p: 1 })
    }
    ridge(k, [[-820, 214], [-500, 204], [-200, 214], [100, 206], [400, 214], [820, 204]], 900, { colors: ['#4A3A40', C.bark, '#2E2838'], w: 40, p: 1.1, ps: [1.1, 0.55, 0.45], angle: 4, line: false })
    for (let i = 0; i < 9; i++) k.wax([[TX - 150 + i * 44 + R() * 20, TY + 20 + R() * 40], [TX - 110 + i * 44 + R() * 30, TY + 24 + R() * 40]], { color: i % 2 ? C.tangerine : C.marigold, w: 7, p: 0.8, hand: 0.8 })
    for (let i = 0; i < 26; i++) {
      const x = -800 + R() * 1600
      const y = 300 + R() * 480
      k.wax([[x, y], [x + 60 + R() * 80, y + (R() - 0.5) * 14]], { color: i % 3 ? '#3A2E38' : C.umber, w: 10 + R() * 8, p: 0.7, hand: 1.2 })
    }
    for (const [, x, y] of BEASTS) k.scribble(ellipse(x, y + 6, 80, 9, 14), { color: '#2A2230', w: 7, p: 1, angle: 2, register: 0.2 })
    tower(k)
    S.portal()
    ringVeil(S, 'sun', AT, BR, [C.tangerine, C.marigold, C.butter])
    ringRim(S, 'sunrim', AT, BR, C.ivory)
    BEASTS.forEach(([draw, x, y, ph], i) => {
      const B = S.puppet(`beast${i}`, { rho: 1.03, animate: (t, rig) => rig.set('root', { ty: -7 * Math.abs(Math.sin(t * 4 + ph)), rot: 0.07 * Math.sin(t * 4 + ph + 0.6) }) })
      B.rig.bone('turn', { at: [x, y - 40] })
      B.rig.get('root').at = [x, y - 40]
      B.ink.at({ x, y, s: 0.92 }, () => draw(B.ink))
    })
    const HX = 192
    const HY = -6
    const H = S.puppet('hooh', {
      rho: 1.02,
      animate: (t, rig) => {
        const f = Math.sin(t * 2.4)
        rig.set('root', { ty: 9 * Math.sin(t * 2.4 - 1.2), rot: 0.03 * Math.sin(t * 1.2) })
        rig.set('near', { rot: 0.24 * f, sy: 1 - 0.12 * (f + 1) })
        rig.set('far', { rot: -0.2 * f - 0.1, sy: 1 - 0.1 * (f + 1) })
      }
    })
    H.rig.get('root').at = [HX, HY]
    H.rig.bone('near', { at: [HX + 6, HY - 11] })
    H.rig.bone('far', { at: [HX + 6, HY - 11] })
    H.ink.at({ x: HX, y: HY, s: 0.6 }, () => hooh(H.ink, (name, fn) => H.ink.bind(H.rig.rigid(name), fn)))
    S.live('fire', { rho: 1 }, (q, t) => {
      FIRES.forEach(([x, y, s], i) => {
        const a = Math.sin(t * 3.1 + i * 1.7)
        const b = Math.sin(t * 4.3 + i * 2.9)
        const h = s * (1 + 0.18 * Math.sin(t * 5 + i))
        const tongue = (dx, k1, color, w, seed) => q.wax([[x + dx, y], [x + dx + a * s * 0.22 - 6, y - h * 0.45 * k1], [x + dx * 0.4 + b * s * 0.3 + 8, y - h * 0.8 * k1], [x + a * s * 0.2 - 10, y - h * 1.15 * k1]], { color, w, p: 1.1, hand: 0.8, seed })
        tongue(-s * 0.2, 0.8, C.scarlet, s * 0.42, i * 5)
        tongue(s * 0.2, 1, C.scarlet, s * 0.4, i * 5 + 1)
        tongue(0, 0.8, C.tangerine, s * 0.34, i * 5 + 2)
        tongue(s * 0.05, 0.55, C.marigold, s * 0.22, i * 5 + 3)
        tongue(0, 0.32, C.butter, s * 0.12, i * 5 + 4)
      })
      for (let i = 0; i < 26; i++) {
        const F = rng('johto-ember', i)
        const u = (t * (0.12 + 0.16 * F()) + F()) % 1
        q.dot(TX - 120 + F() * 260 - u * 90 + Math.sin(t * 2 + i) * 12, lerp(TY - 60 - F() * 240, TY - 560, u), 2.4 + F() * 2.4, { tool: 'wax', color: i % 3 ? C.marigold : C.scarlet, p: 1.1 - u, seed: 60 + i })
      }
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI - 0.4 + ((i + 0.5) / 10) * (Math.PI + 0.6)
        const s = 0.5 + 0.5 * Math.sin(t * 2 + i * 2.2)
        if (s < 0.45) continue
        const r = 196 + 8 * Math.sin(i * 3.1)
        const x = AT[0] + Math.cos(a) * r
        const y = AT[1] + Math.sin(a) * r
        q.pen([[x - 9 * s, y], [x + 9 * s, y]], { ink: 'white', w: 2.2, p: s, hand: 0, seed: 100 + i * 2 })
        q.pen([[x, y - 9 * s], [x, y + 9 * s]], { ink: 'white', w: 2.2, p: s, hand: 0, seed: 101 + i * 2 })
      }
    })
    S.live('rain', { rho: 1.08 }, (q, t) => {
      const frame = Math.floor(t * 12)
      for (let i = 0; i < 56; i++) {
        const F = rng('johto-line', i)
        const D = rng('johto-drop', i, frame)
        const x = -760 + F() * 1520 + (D() - 0.5) * 50
        const y = -560 + D() * 1100
        const len = 26 + 34 * F()
        q.wax([[x + len * 0.25, y - len], [x, y]], { color: F() < 0.6 ? C.mist : C.ivory, w: 2 + F(), p: 0.45 + 0.3 * F(), hand: 0, seed: i, boil: 0 })
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 420], [-720, 372], [-560, 430], [-430, 600]], 900, { colors: ['#2A2230', C.bark], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
    ridge(fr, [[430, 620], [560, 440], [720, 392], [900, 430]], 900, { colors: ['#2A2230', C.bark], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
  }
}
