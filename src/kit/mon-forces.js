import { C } from './palette.js'
import { ellipse, arc } from '../engine/geom.js'
import { part } from './mon.js'

export const F = {
  green: '#6CBF62',
  blue: '#4FA0E0',
  orange: '#EE8A32',
  purple: '#8658AE',
  indigo: '#4B55A8',
  brown: '#8A4A2E',
  pink: '#F27FA6',
  hot: '#D9487E'
}

const N = { ink: 'night', lp: 0.75 }
const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.6), p: 1.15, register: 0 })

function puffs(k, list, color, shade) {
  for (const [x, y, r] of list) part(k, ellipse(x, y, r, r * 0.84, 14), color, { raw: true, w: Math.max(5, r * 0.4), line: false })
  for (const [x, y, r] of list) {
    k.wax(arc(x, y + r * 0.2, r * 0.62, 0.5, 2.6, 5, r * 0.4), { color: shade, w: Math.max(4, r * 0.26), p: 0.55 })
    k.pen(arc(x, y, r, 0.15, Math.PI - 0.15, 7, r * 0.84), { ink: 'night', w: 2.2, p: 0.55 })
  }
}

function limb(k, pts, color, w = 22) {
  const L = []
  const R = []
  pts.forEach(([x, y], i) => {
    const [ax, ay] = pts[Math.max(0, i - 1)]
    const [bx, by] = pts[Math.min(pts.length - 1, i + 1)]
    const d = Math.hypot(bx - ax, by - ay) || 1
    const nx = (-(by - ay) / d) * w * 0.5
    const ny = ((bx - ax) / d) * w * 0.5
    L.push([x + nx, y + ny])
    R.unshift([x - nx, y - ny])
  })
  part(k, [...L, ...R], color, { ...N, w: 8 })
}
const fist = (k, x, y, color) => part(k, ellipse(x, y, 14, 13, 12), color, { raw: true, w: 6, ...N })
const palm = (k, x, y, color) => part(k, [[x - 14, y + 13], [x - 15, y - 8], [x - 10, y - 22], [x - 5, y - 9], [x, y - 25], [x + 5, y - 9], [x + 10, y - 22], [x + 15, y - 8], [x + 14, y + 13]], color, { raw: true, w: 6, ...N })

const TAILS = {
  two: [[-18, 40], [-66, 40], [-104, 24], [-120, -10], [-104, -40], [-78, -32], [-80, -8]],
  one: [[-18, 40], [-66, 38], [-104, 6], [-106, -46], [-78, -82], [-46, -70]],
  three: [[-18, 40], [-64, 40], [-102, 22], [-120, -10], [-112, -42]]
}

// one genie build, three poses: 'two' flings both arms wide, 'one' raises a bolt, 'three' holds up both palms
export function genie(k, o) {
  const B = o.body
  const D = o.dark
  const tail = TAILS[o.horn]
  k.wax(tail, { color: D, w: 16, p: 1.15, hand: 0.6 })
  k.wax(tail, { color: D, w: 11, p: 1.15, hand: 0.6 })
  for (const [x, y] of tail.slice(1, o.horn === 'two' ? 5 : 9)) {
    if (o.horn === 'one') part(k, [[x - 9, y + 4], [x - 4, y - 18], [x + 9, y + 2]], C.ivory, { raw: true, w: 4, ...N })
    else if (o.horn === 'three') {
      part(k, [[x - 13, y + 7], [x - 9, y - 11], [x + 5, y - 14], [x + 14, y - 1], [x + 5, y + 12]], C.clay, { raw: true, w: 5, ...N })
      k.pen([[x - 4, y - 8], [x + 2, y + 2], [x + 10, y]], { ink: 'night', w: 1.8, p: 0.5 })
    } else {
      spot(k, x, y, 9, 8, '#B58AD8')
      k.ellipse(x, y, 9, 8, { ink: 'night', w: 2, p: 0.55 })
    }
  }
  part(k, [[-42, -52], [0, -64], [44, -52], [32, 8], [16, 52], [-16, 52], [-32, 8]], B, { ...N, w: 11 })
  k.wax([[-14, -22], [0, -16], [14, -22]], { color: D, w: 4, p: 0.9 })
  k.wax([[-12, 14], [0, 20], [14, 14]], { color: D, w: 4, p: 0.9 })
  k.wax([[-10, 30], [0, 35], [12, 30]], { color: D, w: 4, p: 0.9 })
  puffs(k, [[-58, 108, 13], [-34, 96, 20], [-44, 64, 29], [44, 64, 29], [0, 76, 37], [-22, 50, 25], [24, 50, 25]], C.ivory, C.mist)
  if (o.horn === 'two') {
    limb(k, [[-36, -46], [-72, -58], [-100, -78]], B)
    limb(k, [[36, -44], [70, -36], [98, -24]], B)
    fist(k, -104, -82, B)
    fist(k, 104, -22, B)
  } else if (o.horn === 'one') {
    const bolt = [[36, -190], [62, -152], [46, -146], [76, -108], [60, -102], [86, -66]]
    limb(k, [[36, -46], [72, -74], [64, -122]], B)
    limb(k, [[-36, -44], [-64, -14], [-36, 6]], B)
    k.wax(bolt, { color: C.marigold, w: 14, p: 1.15, hand: 0 })
    k.wax(bolt, { color: C.marigold, w: 10, p: 1.15, hand: 0 })
    k.wax(bolt, { color: C.butter, w: 5, p: 1.15, hand: 0 })
    fist(k, 63, -128, B)
    fist(k, -32, 8, B)
  } else {
    limb(k, [[-36, -46], [-68, -62], [-92, -78]], B)
    limb(k, [[36, -46], [68, -62], [92, -78]], B)
    palm(k, -98, -86, B)
    palm(k, 98, -86, B)
  }
  spot(k, -40, -40, 6, 5, D)
  spot(k, 40, -40, 6, 5, D)
  part(k, [[-8, -106], [-30, -118], [-40, -106], [-54, -110], [-50, -94], [-62, -86], [-40, -80], [-20, -72]], C.ivory, { raw: true, ...N, w: 6 })
  part(k, ellipse(6, -86, 27, 25, 16), B, { raw: true, w: 9, ...N })
  if (o.horn === 'two') {
    part(k, [[-10, -106], [-18, -144], [4, -110]], D, { raw: true, w: 4, ...N })
    part(k, [[12, -110], [28, -146], [30, -106]], D, { raw: true, w: 4, ...N })
  } else if (o.horn === 'one') {
    part(k, [[14, -108], [-4, -150], [-32, -170], [-20, -140], [-6, -106]], D, { raw: true, w: 5, ...N })
  } else {
    part(k, [[-6, -106], [-16, -140], [2, -120], [10, -152], [18, -120], [36, -140], [26, -104]], D, { raw: true, w: 5, ...N })
  }
  for (const pts of [[[12, -76], [-4, -68], [-24, -76]], [[12, -76], [28, -68], [46, -78]]]) {
    k.wax(pts, { color: C.ivory, w: 8, p: 1.15, hand: 0.5 })
    k.wax(pts, { color: C.ivory, w: 5, p: 1.15, hand: 0.5 })
  }
  spot(k, 0, -90, 5.5, 4.5, C.butter)
  spot(k, 21, -90, 5.5, 4.5, C.butter)
  k.dot(1, -90, 2, { ink: 'night' })
  k.dot(22, -90, 2, { ink: 'night' })
  k.pen([[-9, -101], [7, -95]], { ink: 'night', w: 2.8, p: 0.95, hand: 0.2 })
  k.pen([[32, -101], [16, -95]], { ink: 'night', w: 2.8, p: 0.95, hand: 0.2 })
}

export const tornadus = (k) => genie(k, { body: F.green, dark: F.purple, horn: 'two' })
export const thundurus = (k) => genie(k, { body: F.blue, dark: F.indigo, horn: 'one' })
export const landorus = (k) => genie(k, { body: F.orange, dark: F.brown, horn: 'three' })

export function enamorus(k) {
  const tail = [[-12, 30], [-50, 30], [-74, 0], [-60, -30]]
  k.wax(tail, { color: F.hot, w: 12, p: 1.15, hand: 0.6 })
  k.wax(tail, { color: C.ivory, w: 4, p: 1, hand: 0.6 })
  part(k, [[-26, -40], [0, -50], [26, -40], [18, 10], [0, 40], [-18, 10]], F.pink, { ...N, w: 8 })
  puffs(k, [[-30, 50, 22], [30, 50, 22], [0, 60, 28]], '#FBD3DE', F.pink)
  for (const s of [-1, 1]) {
    limb(k, [[s * 20, -34], [s * 40, -18], [s * 34, 2]], F.pink, 12)
    // each half of the heart is one hair loop with a hollow middle
    part(k, [[0, -60], [s * 44, -78], [s * 66, -116], [s * 52, -150], [s * 24, -156], [0, -128]], F.hot, { ...N, w: 9 })
    part(k, [[s * 14, -88], [s * 36, -100], [s * 44, -122], [s * 32, -136], [s * 16, -124]], '#FBD3DE', { w: 5, line: false })
  }
  part(k, ellipse(0, -76, 21, 20, 14), C.ivory, { raw: true, w: 7, ...N })
  spot(k, -8, -78, 3.8, 4.4, F.hot)
  spot(k, 9, -78, 3.8, 4.4, F.hot)
  k.pen([[-5, -66], [1, -63], [7, -66]], { ink: 'night', w: 2, p: 0.7 })
  k.wax([[-20, -26], [0, -14], [20, -26]], { color: F.hot, w: 5, p: 1 })
}
