import { C } from './palette.js'
import { ellipse } from '../engine/geom.js'
import { part } from './mon.js'

export const CE = {
  green: '#C6E88E',
  shade: '#8FC466',
  dark: '#4E9A4A',
  eye: '#3E8FD8',
  wing: '#EAF6F2'
}

const N = { ink: 'night', lp: 0.8 }
const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.6), p: 1.15, register: 0 })

export function celebi(k, wing = (name, fn) => fn()) {
  const G = CE.green
  wing('far', () => {
    part(k, [[-16, 8], [-44, -8], [-74, -2], [-80, 14], [-56, 22], [-22, 18]], CE.wing, { ...N, w: 6, lp: 0.55 })
    k.pen([[-22, 12], [-50, 6], [-72, 8]], { ink: 'light', w: 2, p: 0.6 })
  })
  wing('near', () => {
    part(k, [[-14, 14], [-40, 20], [-70, 40], [-70, 56], [-44, 50], [-16, 28]], CE.wing, { ...N, w: 6, lp: 0.55 })
    k.pen([[-20, 22], [-44, 32], [-64, 48]], { ink: 'light', w: 2, p: 0.6 })
  })
  part(k, [[-6, 62], [-14, 78], [-8, 92], [6, 90], [8, 70]], CE.shade, { ...N, w: 5 })
  part(k, [[10, 60], [10, 78], [20, 90], [32, 84], [24, 64]], G, { ...N, w: 5 })
  part(k, [[-14, 6], [12, 2], [24, 22], [28, 52], [14, 70], [-8, 70], [-20, 48], [-20, 22]], G, { ...N, w: 8 })
  k.wax([[-12, 30], [-10, 54], [2, 64]], { color: CE.shade, w: 5, p: 0.9 })
  part(k, [[14, 16], [36, 26], [50, 40], [44, 46], [28, 38], [12, 28]], G, { ...N, w: 5 })
  for (const pts of [[[4, -58], [8, -86], [24, -102]], [[24, -54], [38, -76], [58, -82]]]) {
    k.wax(pts, { color: CE.dark, w: 6, p: 1.15, hand: 0.5 })
    k.pen(pts.map(([x, y]) => [x - 3, y - 2]), { ink: 'night', w: 2, p: 0.6 })
    const [x, y] = pts[2]
    spot(k, x, y, 6, 6, CE.eye)
  }
  part(k, [[46, -18], [40, -44], [18, -60], [-8, -58], [-30, -68], [-52, -92], [-50, -62], [-42, -38], [-38, -10], [-18, 10], [14, 12], [38, 2]], G, { ...N, w: 10 })
  k.wax([[-46, -84], [-42, -58], [-34, -30], [-28, -8]], { color: CE.shade, w: 6, p: 0.9 })
  k.wax([[-6, -52], [12, -54], [28, -44]], { color: C.ivory, w: 5, p: 0.7 })
  spot(k, 12, -22, 14, 17, C.black)
  spot(k, 13, -21, 9, 12, CE.eye)
  k.dot(10, -27, 3.2, { ink: 'white' })
  spot(k, 39, -20, 6, 13, C.black)
  spot(k, 39, -19, 3.4, 9, CE.eye)
  k.dot(38, -25, 2, { ink: 'white' })
  k.pen([[24, -2], [30, 1], [36, -2]], { ink: 'night', w: 2.2, p: 0.8 })
}
