import { C } from './palette.js'
import { ellipse } from '../engine/geom.js'
import { part, M } from './mon.js'

export const G = {
  white: '#F1EDE0',
  shade: '#BDBCB4',
  moss: '#5E9A48',
  rock: '#A8703F',
  rockd: '#7E5638',
  ice: '#9AD8F2',
  iced: '#4E9CD0',
  steel: '#9AA3AA',
  steeld: '#5C666E',
  volt: '#F8D840',
  drago: '#C2343C',
  dragod: '#7E2030',
  dragob: '#3E7FC8',
  rope: '#D2AE72'
}

const N = { ink: 'night', lp: 0.75 }
const W = { ink: 'white', lp: 0.5 }
const spot = (k, x, y, r, color) => k.scribble(ellipse(x, y, r, r, 10), { color, w: Math.max(3, r), p: 1.15, register: 0 })
const dots = (k, pts, r, color) => pts.forEach(([x, y]) => spot(k, x, y, r, color))
const oval = (k, x, y, rx, ry, color, o = {}) => part(k, ellipse(x, y, rx, ry, 16), color, { raw: true, w: Math.max(3, Math.min(rx, ry) * 0.6), ...o })
const mx = (pts) => pts.map(([x, y]) => [-x, y])

function limb(k, a, b, w, color, o = {}) {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const l = Math.hypot(dx, dy) || 1
  const nx = (-dy / l) * w * 0.5
  const ny = (dx / l) * w * 0.5
  return part(k, [[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]], color, { raw: true, w: Math.max(4, w * 0.3), ...o })
}

export const GIGAS_HAND = [-212, -150]

export function regigigas(k) {
  const Wh = G.white
  const rope = (pts) => {
    k.wax(pts, { color: G.rope, w: 7, p: 1.15, hand: 0.6 })
    k.wax(pts, { color: C.umber, w: 2.4, p: 0.9, hand: 0.6 })
  }
  rope([[-212, -150], [-90, -128], [40, -100], [146, -82]])
  rope([[146, -82], [176, -30], [160, -4], [214, 2], [262, -4]])
  for (const s of [-1, 1]) {
    limb(k, [s * 50, -74], [s * 54, -18], 46, Wh, N)
    part(k, [[s * 50 - 40, 0], [s * 50 - 36, -22], [s * 50 - 18, -32], [s * 50, -24], [s * 50 + 18, -34], [s * 50 + 36, -20], [s * 50 + 40, 0]], G.moss, { w: 7, tint: C.pine, tp: 0.6, cover: 0.5, ...N })
  }
  limb(k, [106, -190], [138, -112], 42, Wh, N)
  limb(k, [-106, -188], [-186, -156], 42, Wh, N)
  part(k, [[-80, -200], [-32, -224], [32, -224], [80, -200], [94, -132], [72, -72], [0, -58], [-72, -72], [-94, -132]], Wh, { w: 13, ...N })
  k.wax([[-74, -92], [-30, -70], [30, -70], [74, -92]], { color: G.shade, w: 9, p: 0.8 })
  for (const w of [6, 4]) {
    k.wax([[-78, -112], [-30, -96], [0, -90], [30, -96], [78, -112]], { color: C.black, w, p: 1.15, hand: 0.5 })
    k.wax([[0, -90], [0, -60]], { color: C.black, w, p: 1.15, hand: 0.3 })
  }
  part(k, [[-24, -224], [0, -246], [24, -224], [18, -168], [0, -146], [-18, -168]], M.gold, { raw: true, w: 7, ...N })
  dots(k, [[0, -214], [0, -196], [0, -178]], 4, C.black)
  ;[C.scarlet, C.dusk, C.ash].forEach((c, i) => {
    for (const s of [-1, 1]) {
      spot(k, s * (44 + i * 5), -192 + i * 27, 8.5, c)
      k.dot(s * (44 + i * 5) - 2, -195 + i * 27, 2, { ink: 'white' })
    }
  })
  for (const s of [-1, 1]) {
    oval(k, s * 108, -200, 42, 34, M.gold, N)
    k.wax([[s * 108 - 28, -186], [s * 108, -176], [s * 108 + 28, -186]], { color: C.marigold, w: 6, p: 0.9 })
    part(k, [[s * 108 - 40, -212], [s * 108 - 30, -240], [s * 108 - 8, -230], [s * 108 + 10, -250], [s * 108 + 28, -234], [s * 108 + 42, -214], [s * 108, -222]], G.moss, { w: 7, tint: C.pine, tp: 0.6, cover: 0.5, ...N })
  }
  limb(k, [130, -134], [140, -106], 50, M.gold, N)
  oval(k, 146, -82, 27, 25, Wh, N)
  for (const dx of [-14, 2, 18]) k.pen([[146 + dx, -70], [146 + dx, -58]], { ink: 'night', w: 2.4, p: 0.8 })
  limb(k, [-166, -166], [-190, -154], 50, M.gold, N)
  oval(k, -212, -150, 27, 25, Wh, N)
  for (const dy of [-12, 2, 16]) k.pen([[-226, -150 + dy], [-214, -150 + dy]], { ink: 'night', w: 2.4, p: 0.8 })
}

export function regirock(k) {
  for (const s of [-1, 1]) {
    oval(k, s * 20, -10, 19, 12, G.rockd, W)
    oval(k, s * 64, -58, 15, 17, G.rockd, W)
    oval(k, s * 68, -30, 13, 14, G.rock, W)
  }
  part(k, [[-34, -104], [-10, -120], [22, -116], [40, -98], [46, -60], [30, -24], [-30, -24], [-46, -60]], G.rock, { w: 10, ...W })
  k.scribble([[-30, -24], [30, -24], [44, -56], [0, -44], [-44, -56]], { color: G.rockd, w: 7, p: 0.7, angle: 10, register: 0.1 })
  for (const s of [-1, 1]) oval(k, s * 50, -92, 22, 19, '#CFA06A', W)
  k.pen([[-30, -44], [-12, -38], [-4, -26]], { ink: 'night', w: 2.2, p: 0.7 })
  k.pen([[20, -112], [28, -96], [42, -90]], { ink: 'night', w: 2.2, p: 0.7 })
  dots(k, [[-11, -86], [-11, -73], [-11, -60], [0, -73], [11, -86], [11, -73], [11, -60]], 5, '#FF9A2E')
}

export function regice(k) {
  const tri = (pts, c = G.iced) => part(k, pts, c, { raw: true, w: 5, ...W })
  tri([[-30, -100], [-50, -136], [-12, -114]])
  tri([[12, -114], [50, -136], [30, -100]])
  tri([[-12, -116], [0, -150], [12, -116]])
  for (const s of [-1, 1]) {
    tri([[s * 40, -80], [s * 82, -50], [s * 72, -28], [s * 38, -50]], G.ice)
    tri([[s * 26, -22], [s * 16, 0], [s * 6, -16]])
  }
  part(k, [[0, -126], [30, -102], [46, -62], [30, -22], [0, -8], [-30, -22], [-46, -62], [-30, -102]], G.ice, { raw: true, w: 10, ...W })
  k.scribble([[0, -126], [30, -102], [46, -62], [30, -22], [0, -8]], { color: G.iced, w: 7, p: 0.55, angle: 60, register: 0.2 })
  k.pen([[0, -126], [0, -8]], { ink: 'white', w: 2, p: 0.6 })
  k.pen([[-46, -62], [0, -40], [46, -62]], { ink: 'white', w: 2, p: 0.5 })
  k.wax([[-26, -96], [-36, -66]], { color: G.white, w: 5, p: 1 })
  dots(k, [[-22, -72], [-11, -72], [0, -72], [11, -72], [22, -72], [0, -84], [0, -60]], 4.4, C.marigold)
}

export function registeel(k) {
  for (const s of [-1, 1]) {
    limb(k, [s * 18, -22], [s * 22, -2], 22, G.steeld, W)
    limb(k, [s * 40, -84], [s * 72, -46], 22, G.steeld, W)
    k.wax([[s * 62, -62], [s * 74, -52]], { color: C.black, w: 7, p: 1.1 })
    for (const a of [-0.5, 0.1, 0.7]) k.wax([[s * 72, -44], [s * (72 + 16 * Math.cos(a)), -44 + 16 * Math.sin(a) + 6]], { color: G.steel, w: 6, p: 1.15, hand: 0.3 })
  }
  oval(k, 0, -66, 48, 52, G.steel, W)
  k.scribble(ellipse(0, -66, 44, 48, 16).slice(1, 8), { color: G.steeld, w: 7, p: 0.7, angle: 10, register: 0.1 })
  k.wax(ellipse(0, -66, 34, 38, 16).slice(8, 13), { color: G.white, w: 6, p: 0.9 })
  k.wax([[-44, -44], [-16, -22], [16, -22], [44, -44]], { color: G.steeld, w: 8, p: 1 })
  dots(k, [[0, -72], [17, -72], [-17, -72], [9, -87], [-9, -87], [9, -57], [-9, -57]], 5, C.scarlet)
}

export function regieleki(k) {
  const Y = G.volt
  const bolt = (pts, w = 7) => {
    k.wax(pts, { color: Y, w, p: 1.15, hand: 0 })
    k.wax(pts, { color: Y, w: w * 0.7, p: 1.15, hand: 0 })
    k.pen(pts.map(([x, y]) => [x + 3, y + 2]), { ink: 'night', w: 1.8, p: 0.6, hand: 0 })
  }
  for (const s of [-1, 1]) {
    bolt([[s * 14, -36], [s * 28, -60], [s * 16, -58], [s * 30, -88]])
    bolt([[s * 24, 10], [s * 42, 34], [s * 28, 36], [s * 48, 68]], 8)
    bolt([[s * 8, 18], [s * 14, 46], [s * 4, 46], [s * 10, 80]], 6)
  }
  k.ellipse(0, -8, 48, 13, { tool: 'wax', color: C.tangerine, w: 6, p: 1.1, rot: 0.45, n: 20 })
  oval(k, 0, -10, 31, 31, Y, { ...N, tint: C.marigold, tp: 0.4, cover: 0.4 })
  k.wax(ellipse(0, -8, 48, 13, 20, -0.45).slice(1, 10), { color: C.tangerine, w: 6, p: 1.1 })
  k.wax(ellipse(0, -8, 48, 13, 20, 0.45).slice(1, 10), { color: C.rose, w: 4, p: 1.1 })
  dots(k, [[0, -12], [-9, -21], [9, -21], [-9, -3], [9, -3], [-18, -12], [18, -12]], 3.4, C.navy)
}

export function regidrago(k) {
  const jaw = [[20, -66], [44, -122], [84, -108], [98, -58], [78, -22], [50, -38], [62, -62], [42, -74]]
  for (const s of [-1, 1]) {
    limb(k, [s * 14, -24], [s * 20, -2], 18, G.dragod, W)
    for (const dx of [-6, 2, 10]) k.wax([[s * (20 + dx), -2], [s * (22 + dx), 4]], { color: G.white, w: 4, p: 1.15, hand: 0 })
    const j = s < 0 ? mx(jaw) : jaw
    part(k, j, G.drago, { w: 9, ...W })
    k.wax((s < 0 ? mx : (p) => p)([[50, -116], [84, -100], [92, -60], [80, -30]]), { color: G.dragob, w: 7, p: 1.1 })
    for (const [x, y] of [[54, -46], [62, -58], [50, -72]]) part(k, [[s * x, y - 5], [s * (x - 13), y], [s * x, y + 5]], G.white, { raw: true, w: 3.4, line: false })
    spot(k, s * 70, -92, 4.5, C.butter)
  }
  oval(k, 0, -56, 25, 30, G.dragod, W)
  oval(k, 0, -50, 15, 17, G.dragob, { line: false })
  dots(k, [[0, -74], [-8, -64], [8, -64], [0, -54], [-8, -44], [8, -44], [0, -34]], 3.2, C.butter)
}
