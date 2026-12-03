import { C } from './palette.js'
import { ellipse } from '../engine/geom.js'
import { part, M } from './mon.js'

export const W = {
  cobalt: '#4AA6C8',
  cobaltD: '#2C6C8C',
  terra: '#A8937A',
  terraD: '#8A7662',
  horn: '#3A2E2A',
  viri: '#86C84E',
  viriD: '#5A9A3A',
  cream: '#F4E7BC',
  creamD: '#D8C48E',
  pink: '#F08FB4',
  mane: '#D8362F',
  tail: '#4F9FE0',
  hoof: '#2B4FA8',
  dark: '#1C1215'
}

const N = { ink: 'night', lp: 0.85 }
const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.7), p: 1.15, register: 0 })

function limb(k, pts, w0, w1, color, hoof) {
  const n = pts.length
  const side = (sg) => pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)]
    const b = pts[Math.min(n - 1, i + 1)]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    const w = ((w0 + (w1 - w0) * (i / (n - 1))) / 2) * sg
    return [p[0] - ((b[1] - a[1]) / L) * w, p[1] + ((b[0] - a[0]) / L) * w]
  })
  const l = side(1)
  const r = side(-1)
  part(k, [...l, ...r.reverse()], color, { raw: true, w: Math.max(4, w1 * 0.6), ...N })
  const m = (q) => [q[n - 1][0] + (q[n - 2][0] - q[n - 1][0]) * 0.3, q[n - 1][1] + (q[n - 2][1] - q[n - 1][1]) * 0.3]
  part(k, [m(l), l[n - 1], side(-1)[n - 1], m(side(-1))], hoof, { raw: true, w: 4, ...N })
}

const LEGS = [[[-36, -62], [-62, -32], [-84, -4]], [[34, -60], [60, -36], [78, -8]], [[-44, -70], [-82, -44], [-112, -16]], [[42, -68], [80, -54], [114, -42]]]
const TORSO = [[-66, -84], [-40, -98], [10, -95], [48, -100], [68, -82], [62, -58], [36, -47], [-10, -51], [-44, -46], [-70, -60]]

function leap(k, c) {
  const w = c.w ?? 1
  const L = c.legs ?? LEGS
  const lw = c.lw ?? [17, 8, 14, 7, 25, 9, 20, 8]
  limb(k, L[0], lw[0] * w, lw[1] * w, c.far, c.hoof)
  limb(k, L[1], lw[2] * w, lw[3] * w, c.far, c.hoof)
  part(k, c.pts ?? TORSO.map(([x, y]) => [x, -72 + (y + 72) * (c.deep ?? 1)]), c.body, { ...N, w: 12 })
  if (c.belly) k.wax([[-40, -54], [0, -57], [38, -54]].map(([x, y]) => [x, -72 + (y + 72) * (c.deep ?? 1)]), { color: c.belly, w: 7, p: 1.1 })
  limb(k, L[2], lw[4] * w, lw[5] * w, c.leg ?? c.body, c.hoof)
  limb(k, L[3], lw[6] * w, lw[7] * w, c.leg ?? c.body, c.hoof)
}

function eye(k, x, y, color) {
  spot(k, x, y, 4.5, 4, color)
  k.dot(x + 1, y, 2, { ink: 'night' })
}

export function cobalion(k) {
  part(k, [[-58, -80], [-94, -100], [-84, -74], [-102, -62], [-62, -62]], C.ivory, { raw: true, w: 6, ...N })
  leap(k, { body: W.cobalt, far: W.cobaltD, hoof: C.navy, belly: C.ivory, deep: 1.1 })
  k.wax([[-50, -84], [0, -92], [44, -86]], { color: C.navy, w: 4, p: 0.9 })
  part(k, [[18, -96], [0, -134], [44, -104]], M.gold, { raw: true, w: 5, ...N })
  part(k, [[32, -90], [58, -84], [90, -128], [74, -142], [52, -122]], W.cobalt, { ...N, w: 9 })
  part(k, [[38, -84], [66, -84], [60, -58], [48, -44], [40, -62]], C.ivory, { raw: true, w: 6, ...N })
  for (const [dx, dy, s] of [[14, 4, 0.86], [0, 0, 1]]) {
    const h = [[76, -148], [62, -176], [80, -184], [60, -212], [80, -222], [58, -254]].map(([x, y]) => [76 + (x - 76) * s + dx, -148 + (y + 148) * s + dy])
    k.wax(h, { color: M.gold, w: 11, p: 1.15, hand: 0 })
    k.wax(h, { color: '#FFE27A', w: 7, p: 1.15, hand: 0 })
    k.wax(h, { color: '#FFE27A', w: 5, p: 1.15, hand: 0 })
    for (const d of [-7, 7]) k.pen(h.map(([x, y]) => [x + d, y + d * 0.3]), { ink: 'night', w: 2.2, p: 0.75, hand: 0 })
  }
  part(k, [[62, -146], [84, -154], [112, -138], [120, -122], [100, -114], [72, -122]], W.cobalt, { ...N, w: 8 })
  spot(k, 108, -124, 8, 6, C.ivory)
  eye(k, 90, -138, C.marigold)
}

export function terrakion(k) {
  part(k, [[-74, -92], [-100, -110], [-90, -78]], W.terraD, { raw: true, w: 5, ...N })
  leap(k, {
    body: W.terra, far: W.terraD, hoof: W.horn,
    legs: [[[-30, -58], [-42, -28], [-46, -2]], [[58, -58], [78, -32], [92, -6]], [[-52, -64], [-72, -32], [-82, -2]], [[36, -60], [54, -30], [60, -2]]],
    lw: [30, 20, 28, 19, 38, 23, 34, 22],
    pts: [[-82, -92], [-30, -120], [40, -118], [74, -90], [62, -50], [-20, -40], [-84, -56]]
  })
  for (const [x, y] of [[-40, -112], [6, -122]]) {
    spot(k, x, y, 13, 9, C.tangerine)
    k.pen([[x - 14, y + 4], [x - 2, y - 12], [x + 14, y + 2]], { ink: 'night', w: 2.4, p: 0.8 })
  }
  part(k, [[62, -112], [84, -150], [128, -170], [108, -138], [88, -104]], W.horn, { w: 7, ink: 'white', lp: 0.6 })
  part(k, [[48, -112], [92, -122], [126, -100], [132, -72], [114, -52], [76, -50], [50, -72]], W.terra, { ...N, w: 11 })
  part(k, [[56, -116], [96, -124], [118, -104], [84, -96], [60, -98]], W.horn, { raw: true, w: 7, ...N })
  part(k, [[90, -114], [114, -146], [158, -160], [136, -130], [114, -102]], W.horn, { w: 7, ink: 'white', lp: 0.6 })
  spot(k, 116, -66, 13, 10, W.cream)
  spot(k, 96, -84, 7, 6, C.ivory)
  eye(k, 97, -84, C.marigold)
  k.pen([[84, -94], [108, -92]], { ink: 'night', w: 3, p: 0.9 })
  k.dot(124, -70, 2.4, { ink: 'night' })
  k.pen([[128, -58], [108, -56], [94, -62]], { ink: 'night', w: 2.6, p: 0.85 })
}

export function virizion(k) {
  for (const pts of [[[-58, -74], [-104, -108], [-112, -82], [-76, -64]], [[-58, -68], [-108, -62], [-96, -46], [-66, -58]]]) part(k, pts, W.viri, { ...N, w: 6 })
  leap(k, { body: W.viri, far: W.viriD, leg: W.cream, hoof: W.viriD, w: 0.95, deep: 0.9, belly: W.cream })
  part(k, [[34, -84], [56, -80], [98, -144], [84, -158], [58, -124]], W.cream, { ...N, w: 8 })
  k.wax([[40, -86], [62, -122], [84, -150]], { color: W.viri, w: 6, p: 1.15 })
  part(k, [[30, -86], [8, -118], [44, -100]], W.pink, { raw: true, w: 6, ...N })
  part(k, [[48, -80], [72, -58], [42, -68]], W.pink, { raw: true, w: 6, ...N })
  for (const [dx, s] of [[10, 0.8], [0, 1]]) {
    const h = [[84, -162], [70, -196], [44, -214], [22, -208]].map(([x, y]) => [84 + (x - 84) * s + dx, -162 + (y + 162) * s])
    k.wax(h, { color: W.viriD, w: 11, p: 1.15, hand: 0.3 })
    k.wax(h, { color: W.viri, w: 6, p: 1.15, hand: 0.3 })
    k.pen(h.map(([x, y]) => [x - 4, y - 7]), { ink: 'night', w: 2.2, p: 0.7 })
  }
  part(k, [[76, -162], [96, -170], [122, -152], [128, -138], [108, -132], [84, -140]], W.viri, { ...N, w: 7 })
  spot(k, 116, -140, 8, 5, W.cream)
  eye(k, 100, -154, C.scarlet)
}

export function keldeo(k) {
  part(k, [[-56, -82], [-98, -126], [-122, -96], [-102, -80], [-120, -58], [-68, -60]], W.tail, { ...N, w: 8 })
  k.wax([[-70, -78], [-100, -104]], { color: C.mist, w: 4, p: 1 })
  leap(k, { body: W.cream, far: W.creamD, hoof: W.hoof, w: 0.95, deep: 1.12 })
  part(k, [[34, -88], [58, -84], [88, -128], [72, -140], [52, -120]], W.cream, { ...N, w: 9 })
  part(k, [[60, -146], [84, -152], [112, -136], [118, -122], [98, -114], [72, -122]], W.cream, { ...N, w: 8 })
  part(k, [[96, -148], [112, -196], [108, -142]], W.hoof, { raw: true, w: 5, ...N })
  part(k, [[44, -92], [20, -118], [34, -134], [22, -158], [50, -162], [58, -184], [80, -166], [98, -160], [84, -146], [66, -128], [60, -100]], W.mane, { ...N, w: 9 })
  k.wax([[40, -120], [56, -150], [74, -160]], { color: C.tangerine, w: 4, p: 0.9 })
  k.wax([[84, -142], [100, -146]], { color: W.tail, w: 4, p: 1.15, hand: 0.2 })
  eye(k, 92, -134, W.hoof)
}

export function critter(k, kind) {
  const D = W.dark
  const f = (pts, w = 6) => {
    k.scribble(pts, { color: D, w, p: 1.15, register: 0 })
    k.scribble(pts, { color: D, w, p: 1.15, angle: 95, register: 0 })
  }
  if (kind === 0) {
    f(ellipse(0, -14, 16, 12, 12))
    f(ellipse(16, -26, 9, 8, 10), 5)
    k.wax([[14, -32], [8, -52]], { color: D, w: 6, p: 1.15, hand: 0.2 })
    k.wax([[20, -32], [22, -54]], { color: D, w: 6, p: 1.15, hand: 0.2 })
    k.wax([[-10, -6], [-22, 0]], { color: D, w: 6, p: 1.15 })
    k.wax([[10, -6], [20, 0]], { color: D, w: 5, p: 1.15 })
  } else if (kind === 1) {
    f([[-22, -34], [16, -36], [22, -24], [-20, -20]], 6)
    for (const [a, b] of [[-18, -30], [-12, -16], [12, 22], [18, 34]]) k.wax([[a, -24], [b, 0]], { color: D, w: 4.5, p: 1.15, hand: 0.2 })
    k.wax([[16, -32], [30, -52]], { color: D, w: 7, p: 1.15, hand: 0.2 })
    f(ellipse(36, -54, 9, 6, 10), 4)
    k.wax([[30, -58], [26, -70]], { color: D, w: 4, p: 1.15 })
  } else {
    f(ellipse(0, -10, 13, 10, 12))
    k.wax([[10, -18], [14, -30]], { color: D, w: 5, p: 1.15 })
    k.wax([[-12, -10], [-28, -18], [-34, -30]], { color: D, w: 4, p: 1.15 })
  }
}
