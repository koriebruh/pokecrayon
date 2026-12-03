import { C } from '../kit/palette.js'
import { rng, TAU } from '../engine/rng.js'
import { glow, sunRays, cloud } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim } from '../kit/space.js'
import { arceus } from '../kit/mon.js'

const AT = [-150, 10]
const BR = 116
const hole = roundHole(AT, BR, 'arceus')
const PLATES = [C.scarlet, C.tangerine, C.marigold, C.leaf, C.teal, C.sky, C.dusk, C.rose, C.umber, C.stone, C.pine, C.butter, C.navy, C.clay, C.lagoon, C.ash]

export default {
  id: 'arceus',
  name: 'The first one wakes',
  when: 'The first day',
  mood: 'holy',
  ma: 5000,
  ratio: 6,
  center: [-40, 0],
  alt: 'The egg has hatched. A great white creature with a golden wheel around its body stands on the first clouds, and with a thousand unseen arms it shapes a shining ball that will become time and space.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('light', { rho: 1 })
    glow(k, AT[0], AT[1], [{ r: 126, color: C.ivory, p: 0.9 }, { r: 190, color: C.butter, p: 0.85 }, { r: 300, color: C.peach, p: 0.7 }, { r: 440, color: C.mist, p: 0.75 }, { r: 640, color: C.sky, p: 0.7 }, { r: 900, color: C.dusk, p: 0.6 }, { r: 1200, color: C.dusk, p: 0.65 }], { r0: 122, r1: 1200, w: 30, mix: 60, len: 190 })
    sunRays(k, AT[0], AT[1], 140, 420, 26, { color: C.butter, w: 8, p: 0.7 })
    sunRays(k, AT[0], AT[1], 150, 700, 18, { color: C.ivory, w: 5, p: 0.6, turn: 0.12 })
    const R = rng('arceus-cloud')
    for (let i = 0; i < 12; i++) cloud(k, -760 + i * 140 + R() * 40, 290 + (i % 3) * 60 + R() * 30, 100 + R() * 60, { color: C.ivory, shade: C.mist, p: 0.95, n: 5 })
    S.portal()
    ringVeil(S, 'orb', AT, BR, [C.sky, C.rose, C.ivory])
    ringRim(S, 'orbrim', AT, BR, C.butter, { ink: 'blue' })
    const A = S.puppet('arceus', { rho: 1.03, animate: (t, rig) => rig.set('root', { ty: 7 * Math.sin(t * 0.9) }) })
    A.rig.bone('turn', { at: [260, 100] })
    A.rig.get('root').at = [260, 100]
    A.ink.at({ x: 270, y: 270, s: 1.05 }, () => arceus(A.ink))
    S.live('plates', { rho: 1 }, (q, t) => {
      PLATES.forEach((color, i) => {
        const a = (i / 16) * TAU + t * 0.25
        const r = 196 + 14 * Math.sin(t * 0.8 + i)
        const x = AT[0] + Math.cos(a) * r
        const y = AT[1] + Math.sin(a) * r
        const b = a + Math.PI / 2 + 0.4 * Math.sin(t + i)
        q.wax([[x - Math.cos(b) * 11, y - Math.sin(b) * 11], [x + Math.cos(b) * 11, y + Math.sin(b) * 11]], { color, w: 13, p: 1.1, hand: 0, seed: i, boil: 0.1 })
      })
      for (let i = 0; i < 10; i++) {
        const u = (t * 0.5 + i / 10) % 1
        const y = 60 + (i - 5) * 22
        q.wax([[80 - u * 110, y * 0.4 + AT[1]], [60 - u * 110, y * 0.4 + AT[1]]], { color: C.ivory, w: 3, p: 0.8 * (1 - u), hand: 0, seed: 40 + i })
      }
    })
    const fr = S.layer('front', { rho: 1.3 })
    for (let i = 0; i < 9; i++) cloud(fr, -800 + i * 200 + R() * 50, 470 + R() * 60, 150 + R() * 60, { color: C.ivory, shade: C.mist, p: 1, n: 5 })
  }
}
