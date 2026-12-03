import { C } from '../kit/palette.js'
import { rng } from '../engine/rng.js'
import { ellipse, arc } from '../engine/geom.js'
import { bands } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim, twinkles } from '../kit/space.js'
import { part } from '../kit/mon.js'
import { silvally, typeNull, magearna, marshadow, zeraora, meltan, melmetal, Y } from '../kit/mon-alolamyth.js'

const AT = [0, -110]
const BR = 116
const hole = roundHole(AT, BR, 'alolamyth')
const FLOOR = 150
const FEET = 312
const WALL = '#34465F'
const WALL2 = '#415878'
const TILE = '#7397A8'
const BACK = 256
const SIL = { x: -153, y: BACK, s: 0.72, flip: true }
const NUL = { x: 140, y: BACK, s: 0.72 }
const MAR = { x: -140, y: FEET, s: 0.66 }
const MEL = { x: 204, y: FEET + 4, s: 0.8 }
const MAG = { x: -48, y: FEET, s: 0.66 }
const ZER = { x: 54, y: FEET, s: 0.66, flip: true }
const TUBES = [[-430, 0], [-560, 1], [-700, 2], [430, 3], [560, 4], [700, 5]]
const GLINT = [[-140, -196, 12], [96, -240, 10], [284, -106, 9], [-256, -112, 9], [-150, -40, 8], [262, -92, 8]]
const marBob = (t) => -9 * Math.abs(Math.sin(t * 3.2))
const magBob = (t) => 3 * Math.sin(t * 1.4)

function tube(k, x, i) {
  const y0 = -170
  const y1 = 96
  part(k, [[x - 40, y1], [x - 40, y0 + 30], [x - 28, y0], [x + 28, y0], [x + 40, y0 + 30], [x + 40, y1]], '#8FD6BE', { raw: true, w: 14, tint: C.ivory, tp: 0.35, cover: 0.5, ink: 'white', lp: 0.5 })
  k.wax([[x - 24, y0 + 30], [x - 24, y1 - 20]], { color: C.ivory, w: 7, p: 0.8, hand: 0.4 })
  k.scribble(ellipse(x + 4, 10 + (i % 3) * 14, 16, 30 + (i % 2) * 10, 12), { color: '#4E9E8E', w: 9, p: 0.7, register: 0.3 })
  part(k, [[x - 48, y1 + 34], [x - 44, y1], [x + 44, y1], [x + 48, y1 + 34]], Y.gold, { raw: true, w: 8, ink: 'night', lp: 0.6 })
  part(k, [[x - 34, y0 + 2], [x - 30, y0 - 22], [x + 30, y0 - 22], [x + 34, y0 + 2]], Y.gold, { raw: true, w: 7, ink: 'night', lp: 0.6 })
  k.wax([[x, y0 - 22], [x, -330]], { color: '#26324A', w: 12, p: 1.1, hand: 0.4 })
}

function actor(S, name, P, draw, animate) {
  const A = S.puppet(name, { rho: 1.03, animate })
  A.rig.bone('turn', { at: [P.x, P.y] })
  A.rig.get('root').at = [P.x, P.y]
  A.ink.at(P, () => draw(A.ink))
}

export default {
  id: 'alolamyth',
  name: 'Made, not born',
  when: 'Alola · the Aether lab',
  mood: 'lab',
  ma: 0,
  ratio: 6,
  center: [0, 18],
  alt: 'A dim laboratory lined with green specimen tubes. A giant of liquid silver rises from a pool on the floor, its head a golden hex nut with one dark round eye. In front of it stand a gray-white chimera with a tall crest and a fin tail, its twin with its head locked in a heavy brown helmet with an axe-blade crest, a small shadow imp with a green flame, a tiny silver blob with a nut for a head, a round metal girl in a pink bell skirt with a gem on her chest, and a yellow cat crackling with blue lightning.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('lab', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -330, color: '#222C40', w: 54, p: 1.1, len: 400 },
      { y0: -350, y1: FLOOR + 6, color: WALL, w: 46, p: 1.1, len: 360 },
      { y0: -330, y1: FLOOR, color: WALL2, w: 26, p: 0.55, len: 260, n: 7 }
    ])
    bands(k, -820, 820, [
      { y0: FLOOR, y1: 800, color: TILE, w: 44, p: 1.1, len: 380 },
      { y0: FLOOR + 20, y1: 800, color: '#8DB0BE', w: 22, p: 0.5, len: 240, n: 9 },
      { y0: 420, y1: 800, color: '#55788C', w: 40, p: 0.5, len: 300, n: 4 }
    ])
    for (let i = -5; i <= 5; i++) k.pen([[i * 150 + 75, -330], [i * 150 + 75, FLOOR - 40]], { ink: 'white', w: 2.2, p: 0.28, hand: 0.4 })
    for (const x of [-640, -320, 0, 320, 640]) {
      k.wax([[x - 90, -352], [x + 90, -352]], { color: C.ivory, w: 16, p: 1.15, hand: 0.3 })
      k.wax([[x - 80, -338], [x + 80, -338]], { color: C.mist, w: 7, p: 0.8, hand: 0.3 })
    }
    for (const y of [-420, -500, -600]) k.wax([[-820, y], [820, y + 6]], { color: '#34465F', w: 16, p: 0.9, hand: 0.6 })
    k.wax([[-820, FLOOR - 26], [820, FLOOR - 26]], { color: Y.gold, w: 7, p: 1.1, hand: 0.4 })
    k.wax([[-820, FLOOR - 6], [820, FLOOR - 6]], { color: '#26324A', w: 14, p: 1.15, hand: 0.4 })
    for (let i = -8; i <= 8; i++) k.pen([[i * 46, FLOOR + 4], [i * 250, 800]], { ink: 'white', w: 2.2, p: 0.35, hand: 0.3 })
    for (const y of [176, 214, 266, 340, 440, 560, 720]) k.pen([[-820, y], [820, y]], { ink: 'white', w: 2.2, p: 0.32, hand: 0.5 })
    TUBES.forEach(([x, i]) => tube(k, x, i))
    k.scribble(ellipse(0, 196, 318, 30, 26), { color: Y.metal, w: 12, p: 1.15, angle: 2, register: 0 })
    k.scribble(ellipse(-30, 192, 220, 14, 20), { color: C.ivory, w: 7, p: 0.8, angle: 0, register: 0.3 })
    k.ellipse(0, 196, 320, 31, { ink: 'night', w: 2.4, p: 0.5, n: 40 })
    melmetal(k, AT, BR)
    for (const [P, rx] of [[SIL, 110], [NUL, 110], [MAR, 38], [MEL, 26], [MAG, 54], [ZER, 60]]) k.scribble(ellipse(P.x, P.y + 4, rx, 8, 14), { color: '#3F5E70', w: 6, p: 1, angle: 2, register: 0.2 })
    S.portal()
    const veil = ringVeil(S, 'eye', AT, BR, [Y.steel, '#3A3D4A', C.black])
    veil.wax(arc(AT[0], AT[1], 78, 3.5, 4.5, 8), { color: C.ivory, w: 14, p: 1, hand: 0.6 })
    veil.scribble(ellipse(AT[0] + 44, AT[1] + 40, 12, 10, 10), { color: C.ivory, w: 6, p: 1, register: 0 })
    ringRim(S, 'eyerim', AT, BR, Y.nutD, { ink: 'night' })
    actor(S, 'silvally', SIL, silvally, (t, rig) => rig.set('root', { ty: 1.8 * Math.sin(t * 1.3), rot: 0.014 * Math.sin(t * 0.9) }))
    actor(S, 'typenull', NUL, typeNull, (t, rig) => rig.set('root', { ty: 1.6 * Math.sin(t * 1.1 + 2), rot: 0.012 * Math.sin(t * 0.8 + 1) }))
    actor(S, 'meltan', MEL, meltan, (t, rig) => rig.set('root', { ty: -5 * Math.abs(Math.sin(t * 2.1 + 1)), rot: 0.12 * Math.sin(t * 2.1 + 1) }))
    actor(S, 'marshadow', MAR, marshadow, (t, rig) => rig.set('root', { ty: marBob(t), rot: 0.05 * Math.sin(t * 3.2) }))
    actor(S, 'magearna', MAG, magearna, (t, rig) => rig.set('root', { ty: magBob(t), rot: 0.05 * Math.sin(t * 1.4 + 0.8) }))
    actor(S, 'zeraora', ZER, zeraora, (t, rig) => rig.set('root', { ty: 2 * Math.sin(t * 2.6), rot: 0.02 * Math.sin(t * 2.6 + 1) }))
    S.live('life', { rho: 1.03 }, (q, t) => {
      const mx = MAR.x
      const my = MAR.y - 186 * MAR.s + marBob(t)
      for (let i = 0; i < 3; i++) {
        const a = Math.sin(t * 5 + i * 2.1)
        const h = (22 + 8 * Math.sin(t * 7 + i)) * (i === 1 ? 1.3 : 1)
        q.wax([[mx + (i - 1) * 9, my + 12], [mx + (i - 1) * 9 + a * 5, my - h * 0.5], [mx + (i - 1) * 6 - a * 4, my - h]], { color: i === 1 ? '#B8F0A0' : Y.flame, w: 5, p: 1.1, hand: 0.5, seed: i })
      }
      const u = 0.5 + 0.5 * Math.sin(t * 2.4)
      q.ellipse(MAG.x, MAG.y - 144 * MAG.s + magBob(t), 9 + 7 * u, 9 + 7 * u, { ink: 'white', w: 2.2, p: 1 - u * 0.7, seed: 10 })
      const frame = Math.floor(t * 6)
      for (let i = 0; i < 4; i++) {
        const F = rng('myth-zap', i, frame)
        if (F() < 0.35) continue
        const a = F() * 6.28
        const r = 52 + F() * 26
        const x = ZER.x + Math.cos(a) * r
        const y = ZER.y - 76 + Math.sin(a) * r * 1.1
        q.pen([[x, y], [x + 8, y - 9], [x + 2, y - 11], [x + 11, y - 22]], { color: Y.bolt, body: 1, w: 2.8, p: 1, hand: 0, seed: 20 + i })
      }
      for (let i = 0; i < 12; i++) {
        const F = rng('myth-bub', i)
        const x = TUBES[i % 6][0] - 22 + F() * 44
        const v = (t * (0.1 + 0.12 * F()) + F()) % 1
        q.ellipse(x + Math.sin(t * 2 + i) * 3, 84 - v * 220, 3 + F() * 3, 3 + F() * 3, { ink: 'white', w: 2, p: 0.9 - v * 0.5, seed: 40 + i })
      }
      for (let i = 0; i < 6; i++) {
        const F = rng('myth-drip', i)
        const x = -250 + i * 100 + F() * 30
        const v = (t * (0.35 + 0.2 * F()) + F()) % 1
        const y0 = 60 + F() * 40
        if (v < 0.6) q.wax([[x, y0 + v * 190], [x, y0 + v * 190 + 10]], { color: C.ivory, w: 5, p: 1.1, hand: 0, seed: 60 + i })
        else q.ellipse(x, 196, (v - 0.6) * 70, (v - 0.6) * 12, { ink: 'white', w: 2, p: 1.6 - v * 1.6, seed: 70 + i })
      }
      twinkles(q, t, GLINT, 90)
    })
    const fr = S.layer('front', { rho: 1.35 })
    for (const s of [-1, 1]) {
      part(fr, [[s * 900, 900], [s * 900, 380], [s * 640, 400], [s * 520, 520], [s * 470, 900]], '#26324A', { raw: true, w: 30, ink: 'white', lp: 0.3 })
      for (let i = 0; i < 4; i++) fr.dot(s * (600 + i * 50), 470 + i * 6, 7, { tool: 'wax', color: i % 2 ? Y.flame : Y.bolt, p: 1.1 })
      fr.wax(arc(s * 700, 440, 60, s > 0 ? 3.4 : -0.3, s > 0 ? 6 : 2.3, 8, 20), { color: Y.gold, w: 6, p: 1 })
    }
  }
}
