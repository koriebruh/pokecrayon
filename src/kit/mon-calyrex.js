import { C } from './palette.js'
import { ellipse } from '../engine/geom.js'
import { part } from './mon.js'

export const K = {
  white: '#F7F2E6',
  shade: '#BFC9DC',
  ice: '#8FD0F0',
  frost: '#4E8FD0',
  mane: '#DCD8F2',
  bud: '#2F7A4A',
  budLight: '#6DC47A',
  orb: '#3FC0C8',
  coat: '#2B2633',
  coatFar: '#1A171F',
  purple: '#7A4FB0',
  lilac: '#B79AE0',
  aurora: '#58E0A0',
  aqua: '#3FB8C8',
  violet: '#7A5AC8'
}

const N = { ink: 'night', lp: 0.75 }
const W = { ink: 'white', lp: 0.55 }
const plain = (name, fn) => fn()
const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.7), p: 1.15, register: 0 })
const hair = (k, pts, color, w) => {
  k.wax(pts, { color, w, p: 1.15, hand: 0.8 })
  k.wax(pts, { color, w: w * 0.7, p: 1.15, hand: 0.8 })
}

// centre line + widths -> outline of a tapering limb
const taper = (pts, ws) => {
  const L = []
  const R = []
  pts.forEach(([x, y], i) => {
    const [ax, ay] = pts[Math.max(0, i - 1)]
    const [bx, by] = pts[Math.min(pts.length - 1, i + 1)]
    const d = Math.hypot(bx - ax, by - ay) || 1
    const nx = (-(by - ay) / d) * ws[i] * 0.5
    const ny = ((bx - ax) / d) * ws[i] * 0.5
    L.push([x + nx, y + ny])
    R.unshift([x - nx, y - ny])
  })
  return [...L, ...R]
}

export function calyrex(k) {
  part(k, taper([[0, -8], [13, 6], [9, 24]], [8, 6, 5]), K.white, { w: 4, ...N })
  part(k, [[3, 22], [16, 22], [19, 31], [2, 31]], K.bud, { raw: true, w: 4, ...N })
  part(k, ellipse(0, -20, 11, 17, 14), K.white, { raw: true, w: 6, ...N })
  spot(k, 0, -10, 7, 7, K.bud)
  part(k, taper([[4, -34], [20, -28], [36, -35]], [6, 5, 5]), K.white, { w: 4, ...N })
  hair(k, [[3, -44], [6, -54]], K.white, 7)
  part(k, [[-6, -76], [-32, -102], [-28, -136], [-8, -160], [6, -184], [20, -160], [40, -134], [44, -102], [24, -76]], K.bud, { w: 10, ...N })
  for (const [x0, x1] of [[-20, -18], [-2, -4], [20, 14], [36, 28]]) k.wax([[x0, -92], [x1, -128], [6, -168]], { color: K.budLight, w: 3.6, p: 1, hand: 0.5 })
  for (const [x, y] of [[-24, -106], [-10, -92], [36, -108], [-18, -128], [26, -134]]) spot(k, x, y, 4.5, 4.5, K.orb)
  part(k, [[0, -178], [-8, -202], [6, -190], [14, -208], [14, -178]], K.budLight, { raw: true, w: 4, ...N })
  part(k, [[-24, -37], [-16, -47], [0, -51], [16, -48], [27, -39], [20, -30], [10, -35], [1, -28], [-9, -35], [-19, -29]], K.white, { raw: true, w: 6, ...N })
  part(k, [[-12, -66], [-6, -80], [12, -84], [28, -76], [34, -62], [24, -50], [6, -48], [-8, -54]], K.white, { w: 7, ...N })
  for (const x of [8, 24]) {
    spot(k, x, -66, 4.6, 6, K.bud)
    k.dot(x + 0.5, -66, 2.4, { ink: 'night' })
    k.dot(x - 1, -69, 1.2, { ink: 'white' })
  }
  k.pen([[13, -55], [17, -53], [21, -55]], { ink: 'night', w: 2, p: 0.8 })
}

export function glastrier(k, bind = plain) {
  const leg = (pts, ws, color) => {
    const [x, y] = pts[pts.length - 1]
    part(k, taper(pts, ws), color, { w: 7, ...N })
    k.pen([[pts[1][0] - ws[1] * 0.3, pts[1][1] - 3], [pts[1][0] + ws[1] * 0.3, pts[1][1]]], { ink: 'night', w: 2, p: 0.5 })
    part(k, [[x - 10, y - 3], [x + 10, y - 3], [x + 17, 0], [x - 12, 0]], K.ice, { raw: true, w: 5, ...N })
    k.wax([[x - 9, y + 1], [x + 10, y + 1]], { color: K.frost, w: 3.4, p: 1, hand: 0.3 })
  }
  const hind = (x, color) => leg([[x, -90], [x + 6, -58], [x - 9, -36], [x - 3, -14]], [30, 20, 14, 15], color)
  const fore = (x, color) => leg([[x, -90], [x + 5, -50], [x + 1, -32], [x + 3, -14]], [26, 16, 13, 15], color)
  bind('tail', () => {
    hair(k, [[-72, -114], [-100, -98], [-110, -56], [-100, -20]], K.mane, 16)
    k.wax([[-90, -98], [-102, -58], [-94, -26]], { color: K.lilac, w: 4, p: 0.9 })
    k.pen([[-74, -122], [-108, -102], [-119, -56], [-108, -16]], { ink: 'night', w: 2.2, p: 0.6 })
  })
  hind(-40, K.shade)
  fore(50, K.shade)
  part(k, [[-80, -118], [-40, -138], [20, -136], [60, -122], [68, -92], [42, -66], [-30, -62], [-78, -78]], K.white, { w: 13, ...N })
  k.wax([[-62, -74], [-10, -66], [42, -74]], { color: K.shade, w: 8, p: 0.85 })
  hind(-60, K.white)
  fore(34, K.white)
  bind('neck', () => {
    part(k, [[34, -126], [60, -170], [82, -190], [106, -172], [86, -130], [62, -96]], K.white, { w: 10, ...N })
    hair(k, [[78, -198], [52, -172], [36, -140], [40, -108]], K.mane, 17)
    k.wax([[68, -186], [46, -160], [38, -124]], { color: K.lilac, w: 4, p: 0.9 })
    k.pen([[74, -205], [43, -176], [26, -140], [31, -104]], { ink: 'night', w: 2.2, p: 0.6 })
    part(k, [[84, -192], [80, -218], [98, -198]], K.white, { raw: true, w: 4, ...N })
    part(k, [[78, -188], [104, -198], [130, -172], [144, -148], [132, -133], [108, -146], [86, -158]], K.white, { w: 8, ...N })
    spot(k, 135, -142, 8, 7, K.shade)
    k.dot(139, -144, 1.8, { ink: 'night' })
    part(k, [[74, -192], [102, -210], [130, -186], [147, -158], [136, -152], [122, -162], [112, -152], [98, -160], [86, -172]], K.ice, { raw: true, w: 6, ...N })
    k.wax([[86, -194], [110, -188], [136, -160]], { color: K.frost, w: 3.4, p: 1 })
    k.wax([[110, -188], [106, -164]], { color: K.frost, w: 3, p: 1 })
    part(k, [[96, -206], [108, -238], [116, -200]], K.ice, { raw: true, w: 4, ...N })
    spot(k, 114, -168, 5, 4.5, K.white)
    k.dot(115, -168, 2.4, { ink: 'night' })
    k.pen([[140, -138], [129, -136]], { ink: 'night', w: 2.2, p: 0.8 })
  })
  bind('rider', () => k.at({ x: -12, y: -130, s: 1 }, () => calyrex(k)))
  bind('neck', () => k.wax([[20, -166], [70, -148], [128, -140]], { color: K.frost, w: 2.6, p: 1, hand: 0.6 }))
}

export function spectrier(k, bind = plain) {
  const leg = (pts, color) => {
    hair(k, pts, color, 10)
    const [x, y] = pts[pts.length - 1]
    k.wax([[x - 5, y - 1], [x + 6, y]], { color, w: 8, p: 1.15, hand: 0.3 })
    for (const d of [0, 7]) k.wax([[x + 2, y - 12 - d], [x - 10, y - 20 - d], [x - 20, y - 14 - d]], { color: d ? K.lilac : K.purple, w: d ? 3 : 6, p: 1.1, hand: 0.6 })
  }
  bind('tail', () => {
    const t = [[-68, -106], [-102, -116], [-130, -90], [-150, -48], [-138, -12]]
    hair(k, t, K.purple, 18)
    k.wax(t.slice(1).map(([x, y]) => [x + 5, y - 3]), { color: K.lilac, w: 4.5, p: 0.95, hand: 0.8 })
    k.pen(t.map(([x, y]) => [x - 4, y - 11]), { ink: 'white', w: 2, p: 0.5 })
  })
  leg([[-40, -84], [-32, -42], [-28, 0]], K.coatFar)
  leg([[26, -84], [20, -42], [26, 0]], K.coatFar)
  part(k, [[-72, -112], [-30, -127], [24, -123], [54, -108], [56, -88], [26, -75], [-34, -73], [-72, -88]], K.coat, { w: 11, ...W })
  leg([[-56, -84], [-66, -44], [-54, 0]], K.coat)
  leg([[38, -84], [46, -44], [38, 0]], K.coat)
  bind('neck', () => {
    part(k, [[32, -116], [56, -160], [74, -182], [94, -166], [76, -128], [54, -94]], K.coat, { w: 9, ...W })
    part(k, [[70, -186], [92, -192], [118, -166], [128, -144], [116, -134], [96, -148], [78, -158]], K.coat, { w: 7, ...W })
    part(k, [[76, -188], [72, -212], [88, -194]], K.coat, { raw: true, w: 4, ...W })
    spot(k, 105, -161, 6, 4.5, K.white)
    k.dot(106, -161, 2, { ink: 'night' })
    k.dot(122, -142, 1.8, { ink: 'white' })
  })
  bind('mane', () => {
    part(k, [[82, -198], [60, -190], [34, -164], [10, -152], [-16, -164], [-4, -136], [26, -126], [50, -106], [60, -140], [76, -168]], K.purple, { w: 9, ...W })
    k.wax([[72, -186], [44, -160], [14, -144], [-6, -150]], { color: K.lilac, w: 4.5, p: 0.95, hand: 0.8 })
    part(k, [[78, -198], [100, -194], [114, -170], [100, -174], [88, -182]], K.purple, { w: 5, ...W })
  })
}
