import { C } from '../kit/palette.js'
import { rng, TAU } from '../engine/rng.js'
import { arc } from '../engine/geom.js'
import { bands, glow } from '../kit/paint.js'
import { fern, treeFern, bush, cycad } from '../kit/plants.js'
import { roundHole, ringVeil, ringRim, twinkles } from '../kit/space.js'
import { mew, M } from '../kit/mon.js'

const AT = [0, -40]
const BR = 116
const hole = roundHole(AT, BR, 'mew')
const TW = [[-70, -110, 12], [84, -96, 10], [-96, 0, 9], [70, 40, 12], [0, -150, 10]]

export default {
  id: 'mew',
  name: 'The first life',
  when: 'Long, long ago',
  mood: 'jungle',
  ma: 2000,
  ratio: 6,
  center: [0, -10],
  alt: 'The world has grown quiet and green. In a jungle of giant ferns a small pink creature with a long tail floats inside a bubble, the ancestor every other creature will come from.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('jungle', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -440, color: C.mist, w: 50, p: 0.9, len: 420 },
      { y0: -480, y1: -330, color: C.butter, w: 30, p: 0.75, len: 340 },
      { y0: -350, y1: 250, color: C.deep, w: 50, p: 0.95, len: 420 },
      { y0: -340, y1: 220, color: C.pine, w: 40, p: 0.5, len: 320, n: 7 },
      { y0: -300, y1: 100, color: C.leaf, w: 26, p: 0.4, len: 240, n: 6 },
      { y0: 230, y1: 800, color: C.leaf, w: 50, p: 0.95, len: 420 },
      { y0: 260, y1: 800, color: C.moss, w: 36, p: 0.5, len: 300, n: 7 }
    ])
    const R = rng('mew-jungle')
    for (const x of [-700, -520, -360, 350, 500, 690]) treeFern(k, x + R() * 30, 300 + R() * 40, 430 + R() * 180, { lean: (R() - 0.5) * 0.2 })
    for (let i = 0; i < 16; i++) bush(k, -780 + i * 104 + R() * 30, 250 + R() * 40, 54 + R() * 40, { colors: [C.deep, C.pine, C.leaf], n: 3, p: 0.9 })
    for (let i = 0; i < 26; i++) {
      const x = (R() - 0.5) * 1500
      const y = 300 + R() * 380
      if (R() < 0.6) fern(k, x, y, 0.7 + R() * 0.6, { amp: 4, colors: [C.deep, C.leaf] })
      else for (let j = 0; j < 5; j++) k.dot(x + (R() - 0.5) * 40, y + (R() - 0.5) * 20, 4 + R() * 3, { tool: 'wax', color: R.pick([C.rose, C.butter, C.ivory, C.tangerine]), p: 1 })
    }
    glow(k, AT[0], AT[1], [{ r: 126, color: C.ivory, p: 0.7 }, { r: 160, color: C.butter, p: 0.45 }, { r: 210, color: C.leaf, p: 0.35 }], { r0: 122, r1: 210, w: 16, mix: 22, len: 110 })
    S.portal()
    ringVeil(S, 'bubble', AT, BR, [C.rose, C.peach, C.ivory])
    const P = S.puppet('mew', { rho: 1, veil: true, undraw: [0.08, 0.3], animate: (t, rig) => rig.set('root', { ty: 6 * Math.sin(t * 1.2), rot: 0.07 * Math.sin(t * 0.7) }) })
    P.rig.bone('turn', { at: AT })
    P.rig.get('root').at = AT
    P.ink.at({ x: AT[0] - 26, y: AT[1] + 14, s: 1.25 }, () => mew(P.ink))
    const rim = ringRim(S, 'bubblerim', AT, BR, M.mew, { ink: 'blue' })
    rim.wax(arc(AT[0], AT[1], BR + 12, 3.5, 4.5, 8), { color: C.ivory, w: 6, p: 0.9 })
    S.live('air', { rho: 1.06 }, (q, t) => {
      twinkles(q, t, TW.map(([x, y, s]) => [AT[0] + x * 1.5, AT[1] + y * 1.5, s]))
      for (let i = 0; i < 26; i++) {
        const F = rng('mew-pollen', i)
        const x = (F() - 0.5) * 1300 + Math.sin(t * 0.5 + i) * 30
        const y = 380 - ((t * (10 + 14 * F()) + F() * 800) % 800)
        q.dot(x, y, 2.4 + F() * 2.4, { tool: 'wax', color: i % 3 ? C.butter : C.ivory, p: 0.9, seed: i })
      }
      for (let i = 0; i < 4; i++) {
        const F = rng('mew-fly', i)
        const a = t * (0.25 + 0.1 * F()) + F() * TAU
        const x = (i % 2 ? 380 : -380) + Math.cos(a) * 160
        const y = 60 + Math.sin(a * 1.3) * 120
        const f = Math.abs(Math.sin(t * 9 + i)) * 12 + 3
        const color = [C.rose, C.butter, C.sky, C.tangerine][i]
        q.wax([[x, y], [x - 12, y - f], [x - 4, y + 2]], { color, w: 6, p: 1, hand: 0, seed: 100 + i * 3 })
        q.wax([[x, y], [x + 12, y - f], [x + 4, y + 2]], { color, w: 6, p: 1, hand: 0, seed: 101 + i * 3 })
        q.pen([[x, y - 5], [x, y + 6]], { ink: 'blue', w: 2.2, p: 0.8, hand: 0, seed: 102 + i * 3 })
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    cycad(fr, -560, 520, 1.5)
    cycad(fr, 580, 530, 1.4)
    for (let i = 0; i < 12; i++) fern(fr, (i < 6 ? -760 + i * 70 : 400 + (i - 6) * 70) + R() * 20, 560 + R() * 80, 1.4 + R() * 0.5, { amp: 5, colors: [C.pine, C.deep] })
  }
}
