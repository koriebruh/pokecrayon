import { C } from './palette.js'
import { TAU } from '../engine/rng.js'
import { ellipse, arc } from '../engine/geom.js'
import { part } from './mon.js'

export const T = {
  blue: '#3F9BE8',
  deep: '#2867B8',
  pale: '#BFE6F8',
  crystal: '#8FE8F4',
  cyan: '#6FE0F0',
  lilac: '#B79AE0',
  violet: '#7A5AC8',
  pink: '#F0A8C8'
}

export const OUTER = ['#F0803A', '#DDBB66', '#F8D548', '#A8B830', '#74C860', '#9ADCE0', '#5A9BF0', '#7048F0', '#705898', '#A860B8', '#F86090', '#D05048']
export const INNER = ['#F0A8C8', '#A8A0F0', '#B8C8E0', '#E8E0C8', '#D8B870', '#6A5A8A']
export const GEMS = [...OUTER, ...INNER]

const W = { ink: 'white', lp: 0.6 }
const plain = (name, fn) => fn()
const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.7), p: 1.15, register: 0 })

export function domeFacets(at, r) {
  const P = (a, d) => [at[0] + Math.cos(a) * d, at[1] + Math.sin(a) * d]
  const r0 = r * 0.3
  const r1 = r * 0.66
  const out = []
  for (let i = 0; i < 12; i++) {
    const a = -Math.PI / 2 + (i * TAU) / 12
    const b = a + TAU / 12
    out.push({ poly: [P(a, r1), ...arc(at[0], at[1], r, a, b, 5), P(b, r1)], color: OUTER[i], angle: (a * 180) / Math.PI + 20 })
  }
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + (i * TAU) / 6
    const b = a + TAU / 6
    out.push({ poly: [P(a, r0), P(a, r1), P((a + b) / 2, r1), P(b, r1), P(b, r0)], color: INNER[i], angle: (a * 180) / Math.PI + 50 })
  }
  const hex = []
  for (let i = 0; i < 6; i++) hex.push(P(-Math.PI / 2 + (i * TAU) / 6, r0))
  out.push({ poly: hex, color: C.ivory, angle: 30 })
  return out
}

export function terapagos(k, at, r, bind = plain) {
  const toes = (x, y, w) => {
    for (let i = 0; i < 3; i++) {
      const tx = x - w / 2 + (i + 0.5) * (w / 3)
      part(k, [[tx - w / 6, y], [tx, y - 13], [tx + w / 6, y]], T.crystal, { raw: true, w: 4, ...W })
    }
  }
  k.at({ x: at[0], y: at[1], s: r / 116 }, () => {
    bind('tail', () => part(k, [[110, 92], [148, 94], [176, 114], [142, 120], [112, 114]], T.blue, { raw: true, w: 6, ...W }))
    for (const x of [-12, 46]) {
      part(k, [[x - 18, 128], [x + 18, 128], [x + 20, 168], [x - 20, 168]], T.deep, { raw: true, w: 7, ...W })
      toes(x, 170, 36)
    }
    part(k, [[-120, 72], [-72, 104], [0, 118], [72, 104], [120, 72], [128, 104], [86, 136], [0, 148], [-86, 136], [-128, 104]], T.blue, { w: 11, ...W })
    k.wax([[-84, 126], [0, 138], [84, 126]], { color: T.pale, w: 8, p: 0.9, hand: 0.6 })
    for (const [x, w] of [[-58, 44], [90, 42]]) {
      part(k, [[x - w / 2, 118], [x + w / 2, 116], [x + w / 2 + 4, 168], [x - w / 2 - 4, 168]], T.blue, { raw: true, w: 8, ...W })
      toes(x, 170, w + 6)
    }
    k.wax(arc(0, 0, 118, 0.42, Math.PI - 0.42, 22), { color: T.crystal, w: 13, p: 1.15, hand: 0.4 })
    k.wax(arc(0, 0, 121, 0.5, Math.PI - 0.5, 20), { color: C.ivory, w: 3.6, p: 0.9, hand: 0.4 })
    k.pen(arc(0, 0, 126, 0.42, Math.PI - 0.42, 22), { ink: 'white', w: 2.2, p: 0.6 })
    bind('head', () => {
      part(k, [[-82, 82], [-104, 66], [-126, 100], [-96, 124]], T.blue, { w: 8, line: false })
      for (const [a, b, c] of [[[-116, 58], [-104, 22], [-92, 60]], [[-100, 66], [-78, 36], [-80, 72]]]) part(k, [a, b, c], T.crystal, { raw: true, w: 5, ...W })
      part(k, [[-98, 58], [-128, 42], [-162, 50], [-180, 80], [-170, 110], [-138, 124], [-104, 114], [-88, 86]], T.blue, { w: 9, ...W })
      spot(k, -154, 100, 20, 13, T.pale)
      part(k, [[-134, 48], [-123, 42], [-112, 48], [-112, 60], [-123, 66], [-134, 60]], T.crystal, { raw: true, w: 4, ...W })
      spot(k, -142, 78, 10, 11, C.ivory)
      spot(k, -144, 79, 6.5, 7.5, '#1B2A5A')
      k.dot(-146, 76, 2.2, { ink: 'white' })
      k.pen([[-174, 100], [-162, 108], [-148, 106]], { ink: 'night', w: 2.4, p: 0.8 })
      k.dot(-172, 88, 1.6, { ink: 'night' })
    })
  })
}
