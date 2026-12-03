import { C } from './palette.js'
import { ellipse } from '../engine/geom.js'
import { part } from './mon.js'

export const X = {
  wake: '#3E8CCB',
  wakeDark: '#2A66A0',
  mane: '#8A4FB8',
  lilac: '#C29AE6',
  fire: '#B8632E',
  fireDark: '#6E3A22',
  cream: '#EBCB8E',
  bolt: '#F2C83A',
  boltDark: '#C7962A',
  mask: '#3A3340',
  steel: '#EEF2EA',
  leaf: '#58B85A',
  pink: '#FF5FA8',
  rock: '#9AA0AC',
  rockDark: '#4E525E',
  amber: '#FF8A2A',
  crown: '#3F82D8',
  crownDark: '#2A5AA6',
  gold: '#F5C83A'
}

const N = { ink: 'night', lp: 0.75 }
const W = { ink: 'white', lp: 0.6 }
const p = (k, pts, color, o = {}) => part(k, pts, color, { raw: true, w: 6, lw: 2.2, ...N, ...o })
const spot = (k, x, y, r, color) => k.scribble(ellipse(x, y, r, r, 10), { color, w: Math.max(2.5, r * 0.7), p: 1.15, register: 0 })
const line = (k, pts, color, w, o = {}) => k.wax(pts, { color, w, p: 1.15, hand: 0.4, ...o })
const leg = (k, x0, x1, top, color, o = {}) => p(k, [[x0, top], [x1, top], [x1 - 2, top * 0.45], [x1 + (o.toe ?? 3), 0], [x0 - 1, 0], [x0 + 2, top * 0.45]], color, o)

export function walkingWake(k) {
  const B = X.wake
  line(k, [[-50, -66], [-62, -86], [-52, -104]], C.ivory, 4.5)
  line(k, [[-52, -60], [-66, -70], [-64, -92]], C.ivory, 4.5)
  p(k, [[-18, -72], [-58, -72], [-60, -58], [-20, -48]], B, { w: 7 })
  leg(k, 2, 16, -52, X.wakeDark, { toe: 8 })
  p(k, [[-26, -70], [0, -86], [26, -80], [36, -58], [16, -40], [-18, -46]], B, { raw: false, w: 10 })
  k.scribble([[-12, -50], [18, -44], [32, -58], [10, -54]], { color: C.ivory, w: 5, p: 1.1, register: 0.2 })
  for (const [x, y] of [[-8, -68], [8, -62]]) p(k, [[x, y - 6], [x + 5, y], [x, y + 6], [x - 5, y]], C.ivory, { line: false, w: 3 })
  p(k, [[-20, -60], [2, -62], [0, -28], [14, 0], [-8, 0], [-10, -24]], B, { w: 7 })
  for (const x of [0, 6, 12]) k.pen([[x, 0], [x + 3, -5]], { ink: 'night', w: 2, p: 0.8 })
  p(k, [[18, -78], [28, -106], [44, -106], [38, -60]], B, { w: 7 })
  line(k, [[28, -62], [42, -52], [48, -56]], B, 5)
  p(k, [[34, -118], [10, -126], [-22, -110], [-46, -116], [-32, -94], [0, -92], [24, -90]], X.mane, { raw: false, w: 9 })
  k.wax([[24, -110], [0, -112], [-26, -104]], { color: X.lilac, w: 3.4, p: 0.9, hand: 0.6 })
  k.wax([[18, -98], [-6, -100], [-26, -98]], { color: X.lilac, w: 3, p: 0.8, hand: 0.6 })
  p(k, [[28, -114], [52, -118], [67, -107], [64, -97], [44, -95], [30, -98]], B, { w: 7 })
  k.wax([[42, -98], [62, -100]], { color: C.ivory, w: 3.4, p: 1.15, hand: 0.2 })
  p(k, [[40, -116], [46, -137], [54, -116]], '#7FD4EA', { w: 4 })
  spot(k, 51, -109, 3, C.scarlet)
  k.dot(52, -109, 1.4, { ink: 'night' })
}

export function gougingFire(k) {
  const B = X.fire
  p(k, [[-48, -52], [-68, -42], [-62, -28], [-44, -34]], B, { w: 6 })
  p(k, [[-66, -44], [-72, -62], [-58, -50]], C.tangerine, { w: 3.4 })
  leg(k, -34, -20, -34, X.fireDark)
  leg(k, 20, 34, -34, X.fireDark)
  p(k, [[-54, -58], [-20, -72], [24, -68], [42, -50], [30, -26], [-42, -26]], B, { raw: false, w: 11 })
  for (const x of [-36, -16, 4]) p(k, [[x - 8, -66], [x + 2, -86], [x + 8, -68]], X.fireDark, { w: 4 })
  k.scribble([[-36, -32], [26, -32], [20, -26], [-34, -26]], { color: X.cream, w: 5, p: 1, register: 0.2 })
  leg(k, -48, -28, -36, B)
  leg(k, 12, 32, -34, B)
  for (const x of [-48, 12]) k.wax([[x, -8], [x + 21, -8]], { color: X.cream, w: 4, p: 1.15, hand: 0.2 })
  const cx = 40
  const cy = -60
  const cols = [C.scarlet, C.tangerine, C.marigold]
  for (let i = 0; i < 8; i++) {
    const a = -Math.PI * 1.08 + (i / 7) * Math.PI * 1.06
    const r = i % 2 ? 40 : 50
    p(k, [[cx + Math.cos(a - 0.28) * 16, cy + Math.sin(a - 0.28) * 16], [cx + Math.cos(a) * r, cy + Math.sin(a) * r], [cx + Math.cos(a + 0.28) * 16, cy + Math.sin(a + 0.28) * 16]], cols[i % 3], { w: 5 })
  }
  p(k, [[28, -76], [54, -72], [70, -54], [62, -40], [40, -40], [26, -54]], X.cream, { w: 8 })
  k.scribble([[28, -76], [54, -72], [58, -62], [30, -62]], { color: B, w: 5, p: 1.1, register: 0.2 })
  p(k, [[58, -64], [70, -86], [67, -56]], C.ivory, { w: 3.4 })
  spot(k, 48, -58, 3, C.scarlet)
  k.dot(49, -58, 1.4, { ink: 'night' })
  k.pen([[68, -46], [56, -46], [50, -48]], { ink: 'night', w: 2, p: 0.8 })
}

export function ragingBolt(k) {
  const Y = X.bolt
  const puff = (x, y, r) => {
    k.scribble(ellipse(x, y, r, r * 0.9, 12), { color: X.mane, w: Math.max(4, r * 0.6), p: 1.15, register: 0 })
    k.scribble(ellipse(x, y, r, r * 0.9, 12), { color: X.mane, w: Math.max(4, r * 0.6), p: 1.15, angle: 80, register: 0 })
    k.wax([[x - r * 0.5, y - r * 0.3], [x, y - r * 0.6]], { color: X.lilac, w: 3, p: 0.9, hand: 0.4 })
    k.pen(ellipse(x, y, r, r * 0.9, 12), { closed: true, ink: 'white', w: 1.8, p: 0.4 })
  }
  line(k, [[-36, -60], [-58, -72], [-64, -52]], Y, 9)
  k.pen([[-36, -66], [-60, -78], [-70, -52]], { ink: 'night', w: 2, p: 0.6 })
  p(k, [[-70, -56], [-58, -46], [-64, -38], [-54, -30], [-62, -52]], '#6FB8F0', { w: 3.4 })
  leg(k, -30, -17, -40, X.boltDark)
  leg(k, 14, 27, -40, X.boltDark)
  for (const [x, y, r] of [[-32, -78, 12], [-12, -86, 13], [8, -90, 13], [16, -112, 12], [22, -136, 12], [28, -158, 11], [36, -176, 10]]) puff(x, y, r)
  p(k, [[-46, -66], [-10, -78], [24, -72], [36, -52], [20, -36], [-38, -36]], Y, { raw: false, w: 11 })
  k.scribble([[-32, -42], [18, -42], [12, -36], [-30, -36]], { color: C.ivory, w: 5, p: 1.1, register: 0.2 })
  p(k, [[10, -70], [24, -110], [32, -150], [42, -178], [54, -172], [48, -146], [42, -106], [36, -58]], Y, { raw: false, w: 8 })
  for (const [a, b, c] of [[[-30, -70], [-22, -56], [-28, -46]], [[-6, -74], [2, -58], [-4, -46]], [[32, -96], [38, -84], [32, -74]], [[38, -134], [44, -122], [38, -112]]]) k.pen([a, b, c], { ink: 'night', w: 2.6, p: 0.9, hand: 0.2 })
  leg(k, -42, -24, -42, Y)
  leg(k, 6, 24, -42, Y)
  p(k, [[38, -186], [58, -192], [71, -181], [67, -170], [44, -166]], Y, { w: 6 })
  p(k, [[52, -188], [60, -190], [70, -181], [66, -173], [56, -178]], X.mask, { line: false, w: 4 })
  p(k, [[40, -186], [36, -202], [48, -190]], '#6FB8F0', { w: 3 })
  k.dot(60, -182, 1.8, { tool: 'wax', color: C.scarlet, p: 1.15 })
  line(k, [[60, -172], [65, -152], [59, -134]], C.ivory, 3.4)
  line(k, [[52, -170], [54, -152], [48, -138]], C.ivory, 3)
}

function blade(k, pts, color) {
  p(k, pts, color, { ...W, w: 4.5 })
  k.wax([pts[0], pts[1], pts[2]].map(([x, y]) => [x + 1, y + 2]), { color: C.ivory, w: 2.2, p: 0.9, hand: 0.2 })
}

export function ironLeaves(k) {
  const S = X.steel
  const G = X.leaf
  p(k, [[-40, -60], [-62, -74], [-50, -50]], G, { ...W, w: 4 })
  leg(k, -26, -18, -46, '#9FB8A4', W)
  leg(k, 22, 30, -46, '#9FB8A4', W)
  p(k, [[-42, -62], [-10, -70], [26, -64], [34, -48], [10, -40], [-36, -44]], S, { ...W, w: 9 })
  p(k, [[-42, -62], [-10, -70], [26, -64], [8, -57], [-30, -54]], G, { w: 6, line: false })
  k.pen([[-30, -54], [8, -57], [26, -64]], { ink: 'night', w: 2, p: 0.7 })
  leg(k, -38, -28, -46, S, W)
  leg(k, 10, 20, -44, S, W)
  for (const x of [-38, 10]) {
    k.wax([[x - 1, -3], [x + 13, -3]], { color: G, w: 5, p: 1.15, hand: 0.2 })
    k.wax([[x + 1, -24], [x + 9, -24]], { color: X.pink, w: 2.6, p: 1.15, hand: 0 })
  }
  p(k, [[16, -62], [24, -98], [38, -98], [38, -52]], G, { ...W, w: 6 })
  for (const y of [-70, -82]) k.pen([[20, y], [38, y - 2]], { ink: 'night', w: 2, p: 0.6 })
  blade(k, [[30, -106], [20, -132], [4, -144], [22, -122], [38, -106]], X.pink)
  blade(k, [[34, -108], [38, -134], [30, -148], [46, -128], [44, -106]], X.pink)
  p(k, [[24, -108], [44, -110], [59, -99], [44, -92], [26, -94]], S, { ...W, w: 6 })
  k.wax([[42, -102], [53, -100]], { color: X.pink, w: 3, p: 1.15, hand: 0 })
}

export function ironBoulder(k) {
  const G = X.rock
  const D = X.rockDark
  p(k, [[-48, -54], [-56, -64], [-55, -42]], D, { ...W, w: 4 })
  leg(k, -34, -18, -36, D, W)
  leg(k, 20, 34, -36, D, W)
  p(k, [[-52, -56], [-30, -76], [20, -80], [44, -62], [42, -36], [-46, -32]], G, { ...W, w: 11 })
  p(k, [[0, -80], [20, -80], [44, -62], [38, -48], [8, -56]], D, { ...W, w: 6 })
  k.pen([[-40, -50], [-10, -56], [8, -56]], { ink: 'night', w: 2, p: 0.7 })
  leg(k, -46, -24, -38, G, W)
  leg(k, 12, 36, -38, G, W)
  for (const x of [-46, 12]) {
    k.wax([[x, -20], [x + 23, -20]], { color: X.amber, w: 4.5, p: 1.15, hand: 0.1 })
    k.wax([[x - 1, -3], [x + 26, -3]], { color: D, w: 5, p: 1.15, hand: 0.1 })
  }
  blade(k, [[50, -66], [70, -76], [84, -84], [72, -66], [58, -56]], X.amber)
  blade(k, [[40, -72], [58, -90], [72, -100], [64, -80], [52, -68]], X.amber)
  p(k, [[34, -72], [58, -68], [67, -53], [56, -42], [38, -46]], D, { ...W, w: 7 })
  k.wax([[50, -58], [62, -55]], { color: X.amber, w: 3, p: 1.15, hand: 0 })
}

export function ironCrown(k) {
  const B = X.crown
  p(k, [[-40, -58], [-62, -78], [-52, -50]], B, { ...W, w: 4 })
  leg(k, -26, -17, -46, X.crownDark, W)
  leg(k, 20, 29, -46, X.crownDark, W)
  p(k, [[-42, -60], [-8, -68], [26, -62], [32, -46], [8, -38], [-36, -42]], B, { ...W, w: 9 })
  k.wax([[-34, -50], [-6, -54], [16, -50]], { color: '#8FC0F4', w: 3, p: 0.9, hand: 0.3 })
  leg(k, -38, -27, -46, B, W)
  leg(k, 8, 19, -44, B, W)
  for (const x of [-38, 8]) {
    k.wax([[x - 1, -3], [x + 14, -3]], { color: X.steel, w: 5, p: 1.15, hand: 0.2 })
    k.wax([[x + 1, -24], [x + 10, -24]], { color: X.gold, w: 2.6, p: 1.15, hand: 0 })
  }
  p(k, [[14, -60], [22, -100], [36, -102], [38, -52]], X.steel, { ...W, w: 6 })
  for (const y of [-68, -80, -92]) k.pen([[19, y], [37, y - 2]], { ink: 'night', w: 2, p: 0.6 })
  spot(k, 20, -54, 7, X.gold)
  k.pen(ellipse(20, -54, 7, 7, 10), { closed: true, ink: 'night', w: 1.8, p: 0.7 })
  blade(k, [[28, -112], [14, -136], [-8, -144], [14, -126], [36, -110]], X.gold)
  blade(k, [[34, -114], [32, -138], [20, -152], [42, -134], [44, -112]], X.gold)
  p(k, [[22, -112], [42, -114], [59, -102], [44, -96], [24, -98]], B, { ...W, w: 6 })
  k.wax([[42, -106], [53, -104]], { color: X.gold, w: 3, p: 1.15, hand: 0 })
}
