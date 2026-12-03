import { C } from '../kit/palette.js'
import { rng, lerp, TAU } from '../engine/rng.js'
import { arc, ellipse } from '../engine/geom.js'
import { bands, ridge, cloud, grassLine, heightAt, streak } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim, twinkles } from '../kit/space.js'
import { M } from '../kit/mon.js'
import { heatran, manaphy, phione, shaymin, shayminSky, H } from '../kit/mon-hidden.js'

const AT = [16, -112]
const BR = 116
const hole = roundHole(AT, BR, 'hidden')
const SEA = 96
const ROCK = '#6A5650'
const ROCKD = '#463A3C'
const HEAT = { x: -212, y: 56, s: 0.64 }
const MANA = { x: 26, y: 232, s: 0.84 }
const PHI = { x: 118, y: 272, s: 0.54 }
const SHAY = { x: 240, y: 214, s: 0.92 }
const SKY = { x: 230, y: -120, s: 0.8 }
const WAVES = [[-20, 128], [96, 144], [200, 116], [40, 178], [-40, 300], [70, 330], [10, 392], [50, 470], [330, 104], [-10, 520], [120, 190], [30, 600]]
const GL = [[-112, -84, 9], [126, 72, 8], [-114, 92, 7], [118, -78, 9], [0, -140, 8]]
const MTOP = [[146, 250], [196, 180], [300, 142], [480, 114], [820, 98]]

export default {
  id: 'hidden',
  name: 'The hidden ones',
  when: 'Sinnoh · volcano, sea and meadow',
  mood: 'meadow',
  ma: 0,
  ratio: 6,
  center: [0, -20],
  alt: 'A bright bay between a small smoking volcano and a flower meadow. A red-brown, steel-plated beast with glowing orange spots stands on the crater. In the water a small blue sea sprite with long antennae plays beside a tinier pale one, and a great pearly bubble rises above them. In the flowers sits a little white hedgehog with a grassy back, while its winged form flies overhead.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('bay', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -330, color: '#6FA6D6', w: 54, p: 0.95, len: 400 },
      { y0: -360, y1: -120, color: C.sky, w: 46, p: 0.95, len: 360 },
      { y0: -150, y1: SEA + 10, color: C.mist, w: 40, p: 0.95, len: 340 }
    ])
    const R = rng('hidden-sky')
    for (const [x, y, s] of [[430, -300, 90], [620, -120, 70], [-80, -400, 80], [330, 20, 46], [-560, -420, 100]]) cloud(k, x, y, s, { color: C.ivory, shade: C.sky, p: 1, n: 4 })
    ridge(k, [[-820, 10], [-720, -120], [-650, -214], [-590, -220], [-530, -130], [-440, 0], [-380, SEA]], SEA + 40, { colors: ['#9A8FA8', C.dusk], w: 30, p: 0.95, ps: [1, 0.5], line: false })
    for (const [x, y, s] of [[-610, -270, 50], [-560, -340, 66], [-470, -410, 80]]) cloud(k, x, y, s, { color: C.ash, shade: C.slate, p: 0.9, n: 3 })
    ridge(k, [[380, SEA], [470, 70], [560, 52], [660, 74], [820, 60]], SEA + 20, { colors: ['#8FB0A8', C.lagoon], w: 22, p: 0.9, ps: [1, 0.5], line: false })
    bands(k, -820, 820, [
      { y0: SEA, y1: 146, color: C.lagoon, w: 24, p: 1.05, len: 320 },
      { y0: 136, y1: 340, color: '#3E9CC0', w: 34, p: 1.05, len: 320 },
      { y0: 320, y1: 820, color: '#2F78A8', w: 44, p: 1.05, len: 360 },
      { y0: SEA + 6, y1: 320, color: C.mist, w: 6, p: 0.8, len: 120, n: 9 }
    ])
    for (const [x, y, l] of [[10, 110, 150], [150, 132, 110], [40, 350, 120]]) streak(k, x, y, l, { color: C.ivory, n: 3, h: 5, p: 0.9 })
    ridge(k, [[-420, 100], [-356, -70], [-340, -94], [-294, -94], [-280, -70], [-240, 60]], 110, { colors: [ROCKD, '#2E2628'], w: 22, p: 1.1, ps: [1.15, 0.5], line: false })
    k.scribble(ellipse(-317, -92, 26, 6, 12), { color: H.lava, w: 6, p: 1.15, angle: 2, register: 0 })
    k.wax([[-330, -90], [-350, -30], [-372, 40]], { color: H.lava, w: 6, p: 1.1, hand: 0.9 })
    ridge(k, [[-820, 170], [-600, 150], [-440, 122], [-336, 58], [-300, 50], [-130, 50], [-102, 64], [-78, 150], [-66, 240], [-88, 330], [-140, 500], [-190, 820]], 900, { colors: [ROCK, ROCKD, C.bark], w: 34, p: 1.1, ps: [1.1, 0.6, 0.35], line: false })
    for (let i = 0; i < 16; i++) {
      const x = -780 + R() * 640
      const y = 200 + R() * 560
      if (x + 100 > -90 - Math.max(0, y - 330) * 0.2) continue
      k.wax([[x, y], [x + 40 + R() * 50, y + 10 + R() * 14]], { color: i % 2 ? '#2E2628' : '#7C6860', w: 9 + R() * 6, p: 0.7, hand: 1.1 })
    }
    k.scribble(ellipse(-214, 50, 82, 9, 16), { color: H.lava, w: 7, p: 1.15, angle: 2, register: 0 })
    k.scribble(ellipse(-214, 49, 58, 5, 14), { color: C.butter, w: 4, p: 1.1, angle: 2, register: 0 })
    for (const pts of [[[-134, 54], [-124, 104], [-140, 170], [-112, 250], [-130, 330]], [[-300, 54], [-350, 104], [-420, 150], [-470, 220]], [[-330, 60], [-320, 130], [-360, 210], [-340, 300], [-380, 420]]]) {
      k.wax(pts, { color: C.scarlet, w: 13, p: 1.1, hand: 0.9 })
      k.wax(pts, { color: H.lava, w: 8, p: 1.15, hand: 0.9 })
      k.wax(pts, { color: C.butter, w: 3, p: 1, hand: 0.9 })
    }
    ridge(k, [[230, 820], [190, 500], [140, 330], [146, 250], [196, 180], [300, 142], [480, 114], [820, 98]], 900, { colors: [C.leaf, C.moss, C.deep], w: 36, p: 1.1, ps: [1.1, 0.5, 0.3], line: false })
    for (const pts of [[[-76, 150], [-62, 240], [-84, 330], [-136, 500]], [[146, 252], [136, 330], [184, 500]], [[150, 240], [200, 176], [300, 138]]]) k.wax(pts, { color: C.ivory, w: 5, p: 1, hand: 1 })
    grassLine(k, [[196, 178], [300, 140], [480, 112], [820, 96]], { h: 18, colors: [C.leaf, C.deep], density: 0.9 })
    for (let i = 0; i < 130; i++) {
      const x = 160 + R() * 660
      const y = heightAt(MTOP, x) + 14 + R() * R() * 620
      if (x < 160 + Math.max(0, y - 330) * 0.19) continue
      const r = 3.4 + R() * 3 + (y - 100) * 0.006
      const c = R.pick([H.pink, C.ivory, C.butter, H.pink, C.rose])
      k.wax([[x, y + r * 2.4], [x + 1, y]], { color: C.deep, w: 2.6, p: 0.9, hand: 0.3 })
      k.scribble(ellipse(x, y, r, r * 0.9, 8), { color: c, w: Math.max(2.5, r * 0.7), p: 1.15, register: 0 })
      if (r > 5) k.dot(x, y, 1.8, { tool: 'wax', color: C.marigold, p: 1.15 })
    }
    k.hatch(ellipse(SHAY.x, SHAY.y + 2, 52, 7, 12), { angle: 6, gap: 4, p: 0.5, w: 2.2, ink: 'deep' })
    k.hatch(ellipse(HEAT.x, HEAT.y + 2, 76, 7, 12), { angle: 6, gap: 4, p: 0.6, w: 2.2, ink: 'night' })
    k.ellipse(AT[0], AT[1], BR + 13, BR + 13, { tool: 'wax', color: C.ivory, w: 7, p: 0.7, n: 40 })
    S.portal()
    const veil = ringVeil(S, 'pearl', AT, BR, [C.mist, M.pearl, C.ivory])
    veil.wax(arc(AT[0], AT[1], BR - 26, 3.5, 4.5, 8), { color: C.ivory, w: 13, p: 1.15, hand: 0.5 })
    veil.wax(arc(AT[0], AT[1], BR - 20, 0.5, 1.3, 8), { color: C.lagoon, w: 8, p: 0.8, hand: 0.5 })
    ringRim(S, 'pearlrim', AT, BR, C.ivory, { ink: 'blue' })
    const pup = (name, P, draw, animate) => {
      const B = S.puppet(name, { rho: 1.03, animate })
      B.rig.bone('turn', { at: [P.x, P.y - 40 * P.s] })
      B.rig.get('root').at = [P.x, P.y - 40 * P.s]
      B.ink.at(P, () => draw(B.ink))
    }
    pup('heatran', HEAT, heatran, (t, rig) => rig.set('root', { ty: 1.6 * Math.sin(t * 1.4), rot: 0.012 * Math.sin(t * 0.7) }))
    pup('manaphy', MANA, manaphy, (t, rig) => rig.set('root', { ty: -22 * Math.abs(Math.sin(t * 1.5)), rot: 0.09 * Math.sin(t * 1.5) }))
    pup('phione', PHI, phione, (t, rig) => rig.set('root', { ty: 4 * Math.sin(t * 2 + 1), rot: 0.08 * Math.sin(t * 1.3 + 2) }))
    pup('shaymin', SHAY, shaymin, (t, rig) => rig.set('root', { ty: -6 * Math.abs(Math.sin(t * 2.2)), rot: 0.03 * Math.sin(t * 2.2) }))
    pup('sky', SKY, shayminSky, (t, rig) => rig.set('root', { tx: 12 * Math.sin(t * 0.7), ty: 14 * Math.sin(t * 1.4), rot: 0.1 * Math.cos(t * 1.4) }))
    S.live('life', { rho: 1 }, (q, t) => {
      for (let i = 0; i < 7; i++) {
        const u = (t * 0.07 + i / 7) % 1
        const r = 12 + u * 40
        q.wax(arc(-317 - u * 120 + Math.sin(t + i * 2) * 10, -100 - u * 300, r * 0.5, 0, TAU, 9), { color: i % 2 ? C.ash : '#B9B2AC', w: r, p: 0.95 * (1 - u * u), hand: 0.6, seed: i })
      }
      for (let i = 0; i < 5; i++) {
        const x = -337 + i * 10
        const h = 12 + 9 * Math.sin(t * 5 + i * 2.1)
        q.wax([[x, -92], [x + 3 * Math.sin(t * 4 + i), -92 - h]], { color: i % 2 ? C.marigold : H.lava, w: 6, p: 1.1, hand: 0.3, seed: 10 + i })
      }
      for (let i = 0; i < 9; i++) {
        const F = rng('hidden-spark', i)
        const u = (t * (0.2 + 0.2 * F()) + F()) % 1
        q.dot(-345 + F() * 56 + Math.sin(t * 2 + i) * 14, -96 - u * 170, 2.2 + F() * 2, { tool: 'wax', color: i % 2 ? C.marigold : C.scarlet, p: 1.1 - u, seed: 20 + i })
      }
      WAVES.forEach(([x, y], i) => {
        const u = 0.5 + 0.5 * Math.sin(t * 1.4 + i * 2)
        const dx = Math.sin(t * 0.7 + i) * 12
        q.wax([[x + dx - 22, y], [x + dx - 8, y - 4 - 2 * u], [x + dx + 8, y - 4 - 2 * u], [x + dx + 22, y]], { color: C.ivory, w: 4, p: 0.4 + 0.6 * u, hand: 0.3, seed: 30 + i })
      })
      for (const [P, w, ph, n] of [[MANA, 46, 0, 60], [PHI, 24, 1, 64]]) {
        for (let j = 0; j < 2; j++) {
          const u = (t * 0.5 + j / 2 + ph) % 1
          q.ellipse(P.x, P.y + 6, w * (0.6 + u), 5 + 5 * u, { tool: 'wax', color: C.ivory, w: 3.4, p: 1 - u, n: 14, start: 0, seed: n + j })
        }
      }
      for (let i = 0; i < 8; i++) {
        const F = rng('hidden-bub', i)
        const u = (t * (0.1 + 0.05 * F()) + i / 8) % 1
        const r = 4 + 7 * F() + 3 * u
        q.ellipse(AT[0] + (F() - 0.5) * 90 * (1 - u * 0.4) + Math.sin(t * 2 + i * 2.4) * 8, lerp(124, AT[1] + BR + 14, u), r, r, { tool: 'wax', color: i % 3 ? C.ivory : M.pearl, w: 2.8, p: Math.min(1, u * 5), n: 10, start: 0, seed: 70 + i })
      }
      for (let i = 0; i < 9; i++) {
        const F = rng('hidden-petal', i)
        const u = (t * (0.05 + 0.03 * F()) + F()) % 1
        q.dot(520 - u * 560, 90 - F() * 330 + Math.sin(t * 1.6 + i * 2) * 16 + u * 40, 3 + F() * 2, { tool: 'wax', color: i % 3 ? H.pink : C.ivory, p: 1.1 * Math.sin(Math.PI * u), seed: 80 + i })
      }
      twinkles(q, t, GL.map(([x, y, s]) => [AT[0] + x, AT[1] + y, s]), 100)
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 440], [-720, 400], [-560, 450], [-430, 600]], 900, { colors: [ROCKD, '#2E2628'], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
    ridge(fr, [[430, 600], [560, 450], [720, 400], [900, 440]], 900, { colors: [C.deep, C.pine], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
    for (const [x, y] of [[600, 470], [700, 430], [780, 470], [660, 520]]) fr.scribble(ellipse(x, y, 12, 11, 10), { color: H.pink, w: 7, p: 1.15, register: 0 })
  }
}
