import { C } from '../kit/palette.js'
import { rng, TAU } from '../engine/rng.js'
import { ellipse } from '../engine/geom.js'
import { bands, ridge } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim, stars, twinkles, NIGHT } from '../kit/space.js'
import { part } from '../kit/mon.js'
import { reshiram, zekrom } from '../kit/mon-unova.js'
import { kyurem, K } from '../kit/mon-kyurem.js'

const AT = [0, 96]
const RX = 142
const RY = 114
const SQ = RY / RX
const hole = roundHole(AT, RX, 'kyurem', RY)
const FLOOR = -40
const KY = { x: 30, y: -16, s: 0.84 }
const GS = 0.36
const WALL = '#2A3658'
const SPIKES = [[-470, 70, 250, 90, 20], [-390, 110, 150, 70, -14], [-530, 170, 190, 84, 10], [-320, 160, 96, 46, 8], [460, 60, 260, 96, -22], [386, 120, 160, 70, 12], [534, 176, 180, 84, -8], [314, 166, 90, 44, -6], [-236, 236, 70, 36, 5], [240, 250, 64, 32, -5], [-290, 300, 110, 54, -8], [300, 320, 120, 56, 8], [-150, 440, 96, 46, 6], [176, 470, 104, 50, -6], [16, 520, 76, 38, 4], [-420, 420, 150, 70, 10], [430, 450, 160, 72, -10]]
const TW = [[-450, -176, 11], [438, -196, 11], [-404, -36, 9], [398, -36, 9], [-312, 68, 8], [308, 80, 8], [-232, 170, 8], [236, 190, 8], [-150, 60, 8], [164, 40, 8], [-520, -14, 9], [526, 0, 9]]

function spike(k, x, y, h, w, lean, far) {
  const tip = [x + lean, y - h]
  const l = [x - w * 0.34 + lean * 0.3, y - h * 0.5]
  const r = [x + w * 0.26 + lean * 0.5, y - h * 0.36]
  const mid = [x - w * 0.06, y]
  part(k, [[x - w / 2, y], l, tip, r, [x + w / 2, y]], far ? '#4E76A6' : K.ice, { raw: true, w: far ? 8 : 10, line: false })
  k.scribble([[x - w / 2, y], l, tip, mid], { color: far ? '#7FA6CE' : K.pale, w: far ? 6 : 8, p: 1, angle: 70, register: 0.1 })
  if (!far) k.scribble([mid, tip, r, [x + w / 2, y]], { color: K.deep, w: 7, p: 0.7, angle: -60, register: 0.1 })
  const o = { ink: 'white', w: 2.2, p: far ? 0.3 : 0.7, hand: 0.25 }
  k.pen([[x - w / 2, y], l, tip], o)
  k.pen([tip, r, [x + w / 2, y]], o)
  k.pen([tip, mid], { ...o, p: o.p * 0.7 })
}

const ghost = (k, fill, line, fp) => ({
  at: (t, fn) => k.at(t, fn),
  scribble: (poly, o) => o.angle === 20 && k.scribble(poly, { color: fill, w: 9, p: fp, angle: 30, register: 0.3 }),
  pen: (pts, o) => o.closed && k.pen(pts, { color: line, body: 0.85, w: 2.2, p: 0.7, closed: true }),
  wax: () => {},
  dot: () => {},
  ellipse: () => {}
})

export default {
  id: 'kyurem',
  name: 'What was left behind',
  when: 'Unova · the Giant Chasm',
  mood: 'dark',
  ma: 0,
  ratio: 6,
  paper: NIGHT,
  center: [0, -20],
  alt: 'A frozen crater at night, ringed with ice spikes and mist. A hunched gray dragon with an ice-blue head, a yellow crest and broken wings of jagged ice stands at the edge of a round frozen pool. Above it hang the faint ghostly outlines of a white dragon and a black dragon.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('crater', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -420, color: '#10162C', w: 54, p: 1, len: 400 },
      { y0: -450, y1: -230, color: '#1A2340', w: 46, p: 1, len: 360 }
    ])
    stars(k, 'kyurem', 190, { r: 3, skip: (x, y) => y > -280 })
    ridge(k, [[-820, -300], [-600, -252], [-400, -286], [-200, -264], [0, -292], [200, -260], [420, -288], [620, -248], [820, -300]], FLOOR + 30, { colors: [WALL, '#1F2A4A', '#3B4E78'], w: 36, p: 1.05, ps: [1.1, 0.6, 0.35], line: false })
    const R = rng('kyurem-wall')
    for (let i = 0; i < 20; i++) {
      const x = -800 + i * 84 + R() * 30
      if (Math.abs(x) > 430 || i % 4 === 0) spike(k, x, -262 + R() * 16, 30 + R() * 40, 26 + R() * 12, (R() - 0.5) * 14, true)
    }
    for (let i = 0; i < 16; i++) {
      const x = -780 + i * 104 + R() * 40
      k.wax([[x, -250 + R() * 30], [x + 20 - R() * 40, -160], [x - 10 + R() * 30, FLOOR - 10]], { color: i % 2 ? '#3B4E78' : '#4E6A9A', w: 5 + R() * 4, p: 0.5, hand: 1 })
    }
    for (let i = 0; i < 24; i++) {
      const x = -810 + i * 70 + R() * 30
      if (Math.abs(x) < 150) continue
      spike(k, x, FLOOR + 6 + R() * 10, 50 + R() * 70, 30 + R() * 16, (R() - 0.5) * 20, true)
    }
    bands(k, -820, 820, [
      { y0: FLOOR, y1: 60, color: '#3C5A88', w: 34, p: 1.05, len: 340 },
      { y0: 40, y1: 270, color: '#5680AE', w: 40, p: 1.05, len: 360 },
      { y0: 250, y1: 800, color: '#3A5684', w: 50, p: 1.05, len: 400 },
      { y0: 300, y1: 800, color: '#2E4670', w: 44, p: 0.5, len: 520, n: 9 },
      { y0: FLOOR + 10, y1: 420, color: C.mist, w: 5, p: 0.4, len: 90, n: 7 }
    ])
    for (const [x, l, y] of [[-150, 240, FLOOR - 24], [160, 220, FLOOR - 40], [0, 300, FLOOR - 6]]) k.wax([[x - l / 2, y], [x, y - 8], [x + l / 2, y + 2]], { color: C.mist, w: 30, p: 0.3, hand: 0.8 })
    SPIKES.forEach(([x, y, h, w, lean]) => spike(k, x, y, h, w, lean))
    k.ellipse(AT[0], AT[1], RX + 30, RY + 26, { tool: 'wax', color: K.ice, w: 16, p: 0.7, n: 44 })
    k.ellipse(AT[0], AT[1], RX + 15, RY + 13, { tool: 'wax', color: C.ivory, w: 16, p: 1.05, n: 44 })
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * TAU + R() * 0.3
      if (Math.sin(a) < -0.5 && Math.abs(Math.cos(a)) < 0.6) continue
      const P = (r, d) => [AT[0] + Math.cos(a + d) * (RX + r), AT[1] + Math.sin(a + d) * (RY + r * 0.8)]
      const l = 50 + R() * 60
      k.pen([P(26, 0), P(26 + l * 0.4, 0.06), P(26 + l * 0.7, -0.04), P(26 + l, 0.03)], { ink: 'white', w: 2.2, p: 0.7, hand: 0.4 })
      k.pen([P(26 + l * 0.4, 0.06), P(26 + l * 0.7, 0.16)], { ink: 'white', w: 2, p: 0.5, hand: 0.4 })
    }
    k.scribble(ellipse(KY.x + 16, KY.y + 2, 120, 8, 18), { color: '#24345C', w: 7, p: 0.8, angle: 2, register: 0.2 })
    S.portal()
    ringVeil(S, 'pool', AT, RX, ['#3F7FB8', K.ice, K.pale], { squash: SQ })
    ringRim(S, 'poolrim', AT, RX, C.ivory, { squash: SQ })
    S.live('mist', { rho: 1 }, (q, t) => {
      for (let i = 0; i < 8; i++) {
        const F = rng('kyurem-mist', i)
        const x = ((F() * 1700 + t * (14 + 14 * F())) % 1700) - 850
        const y = i < 4 ? FLOOR - 30 + F() * 50 : 250 + F() * 140
        const l = 150 + F() * 120
        q.wax([[x - l, y + 4], [x, y - 6 + 4 * Math.sin(t * 0.8 + i)], [x + l, y + 2]], { color: C.mist, w: 22 + 10 * F(), p: 0.26, hand: 0.6, seed: 10 + i, boil: 0 })
      }
    })
    for (const [name, draw, x, fill, line, fp, ph] of [['reshiram', reshiram, -214, '#DDE2EE', '#F3EAD3', 0.6, 0], ['zekrom', zekrom, 208, '#0C0D14', '#8E9AC8', 0.6, 2]]) {
      const G = S.puppet(name, { rho: 1, animate: (t, rig) => rig.set('root', { ty: 6 * Math.sin(t * 0.7 + ph), rot: 0.02 * Math.sin(t * 0.5 + ph) }) })
      G.rig.bone('turn', { at: [x, -210] })
      G.rig.get('root').at = [x, -210]
      G.ink.at({ x, y: -120, s: GS }, () => draw(ghost(G.ink, fill, line, fp)))
    }
    const P = (x, y) => [KY.x + x * KY.s, KY.y + y * KY.s]
    const B = S.puppet('kyurem', {
      rho: 1.02,
      animate: (t, rig) => {
        rig.set('root', { sy: 1 + 0.012 * Math.sin(t * 1.4), rot: 0.008 * Math.sin(t * 0.7) })
        rig.set('head', { rot: 0.07 * Math.sin(t * 0.9) - 0.02, ty: 2 * Math.sin(t * 1.4 - 0.6) })
        rig.set('tail', { rot: 0.09 * Math.sin(t * 1.2 + 1) })
      }
    })
    B.rig.bone('turn', { at: P(0, -110) })
    B.rig.get('root').at = [KY.x, KY.y]
    B.rig.bone('head', { at: P(-120, -190) })
    B.rig.bone('tail', { at: P(54, -80) })
    B.ink.at(KY, () => kyurem(B.ink, (name, fn) => B.ink.bind(B.rig.rigid(name), fn)))
    const MO = P(-222, -180)
    S.live('cold', { rho: 1 }, (q, t) => {
      for (let i = 0; i < 6; i++) {
        const u = (t * 0.22 + i / 6) % 1
        const x = MO[0] - 6 - u * 96
        const y = MO[1] + 6 + u * 34 + Math.sin(t * 2 + i) * 4
        const r = 6 + u * 18
        q.wax([[x - r, y + 2], [x - r * 0.3, y - r * 0.5], [x + r * 0.4, y + r * 0.3], [x + r, y - 2]], { color: i % 2 ? C.mist : C.ivory, w: 5 + u * 10, p: (1 - u) * 0.6, hand: 0.6, seed: i })
      }
      for (let i = 0; i < 44; i++) {
        const F = rng('kyurem-snow', i)
        const u = (t * (0.05 + 0.05 * F()) + F()) % 1
        q.dot(-800 + F() * 1600 + Math.sin(t * 0.9 + i) * 14, -560 + u * 1100, 2 + F() * 2, { tool: 'wax', color: i % 3 ? C.ivory : C.mist, p: 0.9, seed: 20 + i })
      }
      twinkles(q, t, TW, 70)
    })
    const fr = S.layer('front', { rho: 1.35 })
    for (const [x, y, h, w, lean] of [[-700, 760, 400, 220, 40], [-540, 760, 290, 170, -20], [700, 760, 410, 220, -40], [540, 760, 280, 170, 24]]) {
      part(fr, [[x - w / 2, y], [x + lean, y - h], [x + w / 2, y]], '#22304E', { raw: true, w: 20, ink: 'white', lp: 0.4 })
      fr.scribble([[x - w / 2, y], [x + lean, y - h], [x - w * 0.1, y]], { color: '#3E5C86', w: 14, p: 0.9, angle: 70, register: 0.2 })
    }
  }
}
