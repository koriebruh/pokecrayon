import { C } from '../kit/palette.js'
import { rng, TAU } from '../engine/rng.js'
import { ellipse, arc } from '../engine/geom.js'
import { glow } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim } from '../kit/space.js'
import { part } from '../kit/mon.js'
import { giratina } from '../kit/mon-giratina.js'

const AT = [40, 0]
const BR = 116
const hole = roundHole(AT, BR, 'giratina')
const ROCK = '#7A7298'
const DARK = '#453E66'
const GRASS = '#4F9483'
const LEAF = '#2F6F6A'
const o = { ink: 'white', lp: 0.45 }

const ISLES = [
  { x: 350, y: 150, rot: -Math.PI / 2, w: 78, fall: 360, fx: 33, tree: 1 },
  { x: 380, y: -196, rot: Math.PI, w: 92, fall: 0, tree: 2 },
  { x: -420, y: 226, rot: 0, w: 92, fall: -330, fx: -84, tree: 2 },
  { x: 150, y: 262, rot: 0.12, w: 58, fall: 0, tree: 0 },
  { x: -462, y: -258, rot: Math.PI, w: 60, fall: 0, tree: 1 },
  { x: -640, y: -420, rot: 0.3, w: 170, fall: 0, tree: 2 },
  { x: 640, y: 470, rot: -0.2, w: 190, fall: 0, tree: 2 },
  { x: 620, y: -520, rot: Math.PI, w: 180, fall: 0, tree: 2 },
  { x: -600, y: 560, rot: Math.PI / 2, w: 180, fall: 0, tree: 1 },
  { x: 60, y: 560, rot: Math.PI, w: 150, fall: 0, tree: 2 },
  { x: 40, y: -600, rot: 0, w: 160, fall: 0, tree: 1 }
]

const world = (I, x, y) => [I.x + x * Math.cos(I.rot) - y * Math.sin(I.rot), I.y + x * Math.sin(I.rot) + y * Math.cos(I.rot)]

function tree(k, x, h) {
  k.wax([[x, 2], [x + 3, -h * 0.5]], { color: C.bark, w: h * 0.1, p: 1.15 })
  part(k, ellipse(x - h * 0.2, -h * 0.55, h * 0.26, h * 0.2, 12), LEAF, { raw: true, w: 7, ...o })
  part(k, ellipse(x + h * 0.22, -h * 0.6, h * 0.26, h * 0.2, 12), LEAF, { raw: true, w: 7, ...o })
  part(k, ellipse(x, -h * 0.82, h * 0.28, h * 0.24, 12), GRASS, { raw: true, w: 7, ...o })
}

function isle(k, I) {
  const w = I.w
  k.at({ x: I.x, y: I.y, rot: I.rot }, () => {
    if (I.fall) {
      for (let i = 0; i < 6; i++) k.wax([[I.fx + i * 7, 0], [I.fx + 2 + i * 7, I.fall * 0.5], [I.fx - 6 + i * 9, I.fall * (0.86 + 0.14 * ((i * 3) % 5) / 4)]], { color: i % 2 ? C.mist : C.sky, w: 9, p: 1, hand: 1.4 })
    }
    part(k, [[-w, 2], [w, 2], [w * 0.76, w * 0.5], [w * 0.3, w * 0.86], [0, w * 1.3], [-w * 0.36, w * 0.8], [-w * 0.82, w * 0.42]], ROCK, { raw: true, w: 11, tint: DARK, tp: 0.75, cover: 0.7, ...o })
    k.pen([[-w * 0.4, 14], [-w * 0.28, w * 0.5], [-w * 0.05, w * 0.9]], { ink: 'white', w: 2.2, p: 0.4 })
    k.pen([[w * 0.35, 14], [w * 0.3, w * 0.45]], { ink: 'white', w: 2.2, p: 0.4 })
    part(k, [[-w * 1.04, 0], [-w * 0.6, -10], [w * 0.6, -11], [w * 1.04, 0], [w * 0.7, 9], [-w * 0.7, 9]], GRASS, { w: 7, ...o })
    if (I.tree > 0) tree(k, -w * 0.3, w * 0.9)
    if (I.tree > 1) tree(k, w * 0.38, w * 0.62)
    if (I.fall) k.wax([[I.fx * 0.4, -4], [I.fx + 18, -5], [I.fx + 36, 0]], { color: C.sky, w: 7, p: 1 })
  })
}

export default {
  id: 'giratina',
  name: 'The banished one',
  when: 'Sinnoh · the Distortion World',
  mood: 'dark',
  ma: 0,
  ratio: 6,
  paper: '#1B1A33',
  alt: 'A world behind the world, where nothing obeys. Rock islands float in a violet void, trees grow downward and waterfalls run sideways. A long gray serpent with red and black stripes, gold ribs and black streamers coils around a swirling shadow gate.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('void', { rho: 1 })
    glow(k, AT[0], AT[1], [{ r: 130, color: '#8676CC', p: 0.85 }, { r: 240, color: '#5B4E9C', p: 0.8 }, { r: 400, color: '#3A3F86', p: 0.75 }, { r: 620, color: '#2E2A62', p: 0.65 }, { r: 900, color: '#262350', p: 0.55 }, { r: 1150, color: '#1F1C40', p: 0.45 }], { r0: 124, r1: 1150, w: 32, mix: 60, len: 200 })
    const R = rng('giratina-void')
    for (let i = 0; i < 9; i++) {
      const a = R() * TAU
      const r = 330 + R() * 420
      k.wax(arc(AT[0], AT[1], r, a, a + 0.5 + R() * 0.5, 10, r * 0.8), { color: i % 2 ? '#8676CC' : C.dusk, w: 10 + R() * 8, p: 0.35, hand: 1.6 })
    }
    for (let i = 0; i < 40; i++) {
      const x = (R() - 0.5) * 1500
      const y = (R() - 0.5) * 1500
      if (Math.hypot(x - AT[0], y - AT[1]) < 230) continue
      const r = 5 + R() * 9
      k.scribble(ellipse(x, y, r, r * 0.7, 8, R() * 3), { color: R() < 0.5 ? ROCK : DARK, w: 4, p: 1, register: 0.2 })
    }
    for (const I of ISLES) isle(k, I)
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * TAU
      k.wax(arc(AT[0], AT[1], BR + 12, a, a + 0.7, 8), { color: i % 2 ? '#15122A' : '#3A2F78', w: 7, p: 0.9, hand: 1.2 })
    }
    S.portal()
    ringVeil(S, 'shadow', AT, BR, ['#15122A', '#4A3D94', '#231C4A'])
    ringRim(S, 'shadowrim', AT, BR, '#B3A6E6')
    const D = S.puppet('giratina', { rho: 1, animate: (t, rig) => rig.set('root', { ty: 7 * Math.sin(t * 0.8), tx: 3 * Math.sin(t * 0.5), rot: 0.03 * Math.sin(t * 0.6) }) })
    D.rig.bone('turn', { at: AT })
    D.rig.get('root').at = AT
    giratina(D.ink, AT, 152, 276)
    S.live('drift', { rho: 1 }, (q, t) => {
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * TAU + t * 0.9
        const r = BR + 4 + 5 * Math.sin(t * 1.7 + i * 2)
        q.wax(arc(AT[0], AT[1], r, a, a + 0.22, 4), { color: i % 3 ? '#B3A6E6' : '#15122A', w: 4, p: 0.8, hand: 0.3, seed: i })
      }
      for (let i = 0; i < 26; i++) {
        const F = rng('gira-mote', i)
        const u = (t * (0.08 + 0.08 * F()) + F()) % 1
        const a = F() * TAU + u * 3
        const r = 520 - 380 * u
        q.dot(AT[0] + Math.cos(a) * r, AT[1] + Math.sin(a) * r * 0.8, 2.4 + 2 * F(), { tool: 'wax', color: i % 2 ? '#B3A6E6' : C.mist, p: 0.3 + 0.6 * u, seed: 40 + i })
      }
      let s = 100
      for (const I of ISLES) {
        if (!I.fall) continue
        for (let i = 0; i < 12; i++) {
          const F = rng('gira-fall', i, I.x)
          const u = (t * 0.45 + F()) % 1
          const x = I.fx + F() * 36
          const y = u * I.fall
          q.wax([world(I, x, y), world(I, x, y + Math.sign(I.fall) * 26)], { color: C.ivory, w: 3, p: 0.85 * (1 - u * 0.6), hand: 0.2, seed: s++ })
        }
      }
      ISLES.slice(0, 4).forEach((I, j) => {
        for (let i = 0; i < 3; i++) {
          const b = world(I, (i - 1) * I.w * 0.5, I.w * 1.5 + i * 14)
          const y = 5 * Math.sin(t * 1.1 + j + i)
          q.scribble(ellipse(b[0], b[1] + y, 6, 4.5, 8), { color: ROCK, w: 3, p: 1, register: 0, seed: s++ })
        }
      })
    })
  }
}
