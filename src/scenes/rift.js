import { C } from '../kit/palette.js'
import { rng, TAU } from '../engine/rng.js'
import { ellipse } from '../engine/geom.js'
import { glow } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim, stars, NIGHT } from '../kit/space.js'
import { dialga, palkia, M } from '../kit/mon.js'

const AT = [0, -20]
const BR = 116
const hole = roundHole(AT, BR, 'rift')
const H = Math.PI / 2

function bolt(q, a, b, F, o) {
  const pts = [a]
  for (let i = 1; i < 5; i++) {
    const u = i / 5
    pts.push([a[0] + (b[0] - a[0]) * u + (F() - 0.5) * 34, a[1] + (b[1] - a[1]) * u + (F() - 0.5) * 34])
  }
  pts.push(b)
  q.wax(pts, { color: o.color, w: 6, p: 0.8, hand: 0, seed: o.seed })
  q.pen(pts, { ink: 'white', w: 2.4, p: 0.9, hand: 0, seed: o.seed + 1 })
}

export default {
  id: 'rift',
  name: 'Time and space',
  when: 'Sinnoh · time begins to flow',
  mood: 'clash',
  ma: 4000,
  ratio: 6,
  paper: NIGHT,
  alt: 'Two giants are born from the shining ball. On the left a steel-blue dragon with a diamond on its chest starts time flowing; on the right a pearl-pink dragon stretches space wide. Between them the world opens.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('halves', { rho: 1 })
    glow(k, AT[0], AT[1], [{ r: 130, color: C.sky, p: 0.85 }, { r: 200, color: C.dusk, p: 0.7 }, { r: 330, color: M.steel, p: 0.65 }, { r: 520, color: C.navy, p: 0.6 }, { r: 800, color: '#24345E', p: 0.5 }, { r: 1150, color: C.navy, p: 0.4 }], { a0: H, a1: 3 * H, r0: 124, r1: 1150, w: 30, mix: 50, len: 180 })
    glow(k, AT[0], AT[1], [{ r: 130, color: C.rose, p: 0.85 }, { r: 200, color: M.pearl, p: 0.6 }, { r: 330, color: M.magenta, p: 0.6 }, { r: 520, color: '#6B3558', p: 0.6 }, { r: 800, color: '#4A2A4A', p: 0.5 }, { r: 1150, color: '#3A2440', p: 0.4 }], { a0: -H, a1: H, r0: 124, r1: 1150, w: 30, mix: 50, len: 180 })
    for (let i = 0; i < 12; i++) {
      const a = H + ((i + 0.5) / 12) * Math.PI
      const r0 = i % 3 === 1 ? 250 : 270
      k.pen([[AT[0] + Math.cos(a) * r0, AT[1] + Math.sin(a) * r0], [AT[0] + Math.cos(a) * 300, AT[1] + Math.sin(a) * 300]], { ink: 'white', w: 3, p: 0.7, hand: 0.3 })
    }
    k.wax(ellipse(AT[0], AT[1], 304, 304, 40).slice(10, 31), { color: C.mist, w: 4, p: 0.6 })
    stars(k, 'rift', 130, { r: 3, skip: (x, y) => x < 40 || Math.hypot(x - AT[0], y - AT[1]) < 150, colors: [C.ivory, C.rose, M.pearl] })
    for (const x of [-330, 330]) {
      k.scribble(ellipse(x, 268, 210, 30, 24), { color: C.slate, w: 14, p: 1, angle: 3, register: 0.3 })
      k.scribble(ellipse(x, 290, 150, 40, 24), { color: '#3B4254', w: 14, p: 0.9, angle: -10, register: 0.3 })
    }
    S.portal()
    ringVeil(S, 'gate', AT, BR, [C.navy, C.sky, C.rose])
    ringRim(S, 'gaterim', AT, BR, C.ivory)
    const D = S.puppet('dialga', { rho: 1.04, animate: (t, rig) => rig.set('root', { ty: 4 * Math.sin(t * 1.1), rot: 0.015 * Math.sin(t * 0.7) }) })
    D.rig.bone('turn', { at: [-330, 250] })
    D.rig.get('root').at = [-330, 250]
    D.ink.at({ x: -350, y: 256, s: 0.95 }, () => dialga(D.ink))
    const P = S.puppet('palkia', { rho: 1.04, animate: (t, rig) => rig.set('root', { ty: 4 * Math.sin(t * 1.1 + 2), rot: 0.015 * Math.sin(t * 0.7 + 1) }) })
    P.rig.bone('turn', { at: [330, 250] })
    P.rig.get('root').at = [330, 250]
    P.ink.at({ x: 340, y: 262, s: 0.9 }, () => palkia(P.ink))
    S.live('power', { rho: 1 }, (q, t) => {
      const n = Math.floor(t * 6)
      const u = (t * 6) % 1
      if (n % 3 !== 2) {
        bolt(q, [-262, 146], [AT[0] - BR - 8, AT[1] + 30], rng('rift-b', n), { color: C.sky, seed: 0 })
        bolt(q, [270, 66], [AT[0] + BR + 8, AT[1] + 10], rng('rift-p', n), { color: C.rose, seed: 10 })
      }
      for (let i = 0; i < 20; i++) {
        const a = (i / 20) * TAU + t * (i % 2 ? 0.5 : -0.4)
        const r = BR + 22 + 10 * Math.sin(t * 2 + i)
        const left = Math.cos(a) < 0
        q.dot(AT[0] + Math.cos(a) * r, AT[1] + Math.sin(a) * r, 3 + (i % 3), { tool: 'wax', color: left ? C.sky : C.rose, p: 0.6 + 0.4 * u, seed: 30 + i })
      }
    })
  }
}
