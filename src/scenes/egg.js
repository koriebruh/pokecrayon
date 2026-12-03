import { C } from '../kit/palette.js'
import { rng, TAU } from '../engine/rng.js'
import { glow, spiral } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim, wash, VOID, EMBER } from '../kit/space.js'

const AT = [0, 0]
const RX = 118
const RY = 148
const SQ = RY / RX
const hole = roundHole(AT, RX, 'egg', RY)

export default {
  id: 'egg',
  name: 'An egg in the nothing',
  when: 'Before time',
  mood: 'void',
  ma: 6000,
  ratio: 6,
  paper: VOID,
  alt: 'Before there was anything there was only a churning dark, and in the middle of it a single pale egg, glowing.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('chaos', { rho: 1 })
    wash(k, [{ color: C.navy, p: 0.4, w: 64 }])
    const R = rng('egg-chaos')
    const cols = [C.navy, C.dusk, C.slate, EMBER, '#3A2A26', C.teal, C.dusk]
    for (let i = 0; i < 40; i++) {
      const a = R() * TAU
      const d = 200 + R() * 760
      k.wax(spiral(Math.cos(a) * d, Math.sin(a) * d, 60 + R() * 150, 1.4 + R() * 2, { start: R() * 6, dir: R() < 0.5 ? 1 : -1, squash: 0.6 + R() * 0.5 }), { color: R.pick(cols), w: 12 + R() * 22, p: 0.5, hand: 2 })
    }
    glow(k, 0, 0, [{ r: 152, color: C.butter, p: 0.75 }, { r: 205, color: C.sand, p: 0.5 }, { r: 280, color: C.umber, p: 0.3 }], { r0: 150, r1: 280, w: 22, mix: 30, len: 140, squash: SQ })
    S.portal()
    const v = ringVeil(S, 'shell', AT, RX, [C.sand, C.ivory, C.ivory], { squash: SQ })
    const RV = rng('egg-speck')
    for (let i = 0; i < 14; i++) {
      const a = RV() * TAU
      const d = Math.sqrt(RV()) * 0.7
      v.dot(Math.cos(a) * RX * d, Math.sin(a) * RY * d, 3 + RV() * 4, { tool: 'wax', color: i % 3 ? C.butter : C.sand, p: 0.9 })
    }
    v.pen([[-70, -10], [-44, -30], [-20, -6], [6, -32], [30, -8], [56, -30], [76, -12]], { ink: 'sepia', w: 3, p: 0.8 })
    ringRim(S, 'shellrim', AT, RX, C.sand, { squash: SQ })
    S.live('pulse', { rho: 1 }, (q, t) => {
      const beat = 0.5 + 0.5 * Math.sin(t * 1.6)
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * TAU + 0.1
        const c = Math.cos(a)
        const s = Math.sin(a)
        const r0 = 1.14
        const len = (i % 2 ? 30 : 60) * (0.4 + 0.6 * beat)
        q.wax([[c * RX * r0, s * RY * r0], [c * (RX * r0 + len), s * (RY * r0 + len)]], { color: i % 2 ? C.butter : C.ivory, w: 5, p: 0.5 + 0.4 * beat, hand: 0.3, seed: i })
      }
      for (let i = 0; i < 30; i++) {
        const F = rng('egg-mote', i)
        const a = F() * TAU + t * (0.05 + 0.1 * F())
        const d = 240 + F() * 560
        q.dot(Math.cos(a) * d, Math.sin(a) * d * 0.8, 2 + F() * 3, { tool: 'wax', color: i % 2 ? C.ivory : C.dusk, p: 0.8, seed: 100 + i })
      }
    })
  }
}
