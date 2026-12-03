import { C } from './palette.js'
import { ellipse } from '../engine/geom.js'
import { part } from './mon.js'

export const L = {
  white: '#F6F3EA',
  shade: '#BFCBDB',
  belly: '#6C9BD8',
  fin: '#2B3F78'
}

const N = { ink: 'night', lp: 0.75 }
const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.7), p: 1.15, register: 0 })

const TIPS = [[236, -226], [266, -172], [262, -112], [236, -56]]
const NOTCH = [[202, -180], [214, -142], [202, -106], [172, -78]]
const blunt = ([x, y]) => {
  const d = Math.hypot(x - 130, y + 130)
  const px = (-(y + 130) / d) * 11
  const py = ((x - 130) / d) * 11
  return [[x - px, y - py], [x + px, y + py]]
}

function hand(k, s) {
  const m = (pts) => pts.map(([x, y]) => [x * s, y])
  const w = [[30, -128], [92, -170], [150, -198], ...blunt(TIPS[0]), NOTCH[0], ...blunt(TIPS[1]), NOTCH[1], ...blunt(TIPS[2]), NOTCH[2], ...blunt(TIPS[3]), NOTCH[3], [176, -34], [112, -64], [40, -72]]
  part(k, m(w), L.white, { ...N, w: 11, step: 4 })
  k.wax(m([[50, -84], [110, -84], [160, -62]]), { color: L.shade, w: 9, p: 0.85 })
  for (const [x, y] of TIPS) k.wax(m([[120 + (x - 120) * 0.45, -128 + (y + 128) * 0.45], [120 + (x - 120) * 0.86, -128 + (y + 128) * 0.86]]), { color: L.shade, w: 5, p: 0.8, hand: 0.5 })
  for (const [x, y] of NOTCH) k.pen(m([[x, y], [112 + (x - 112) * 0.45, -126 + (y + 126) * 0.45]]), { ink: 'night', w: 2.2, p: 0.5 })
}

export function lugia(k, wing = (name, fn) => fn()) {
  const W = L.white
  const tail = [[44, -12], [100, -34], [150, -26], [196, -40]]
  k.wax(tail, { color: W, w: 20, p: 1.15, hand: 0.6 })
  k.wax(tail, { color: W, w: 15, p: 1.15, hand: 0.6 })
  k.pen(tail.map(([x, y]) => [x, y - 11]), { ink: 'night', w: 2.4, p: 0.6 })
  part(k, [[186, -50], [226, -70], [208, -40]], L.fin, { raw: true, w: 5, ...N })
  part(k, [[190, -34], [230, -30], [202, -18]], L.fin, { raw: true, w: 5, ...N })
  part(k, [[14, -160], [34, -182], [52, -164], [34, -142]], L.fin, { raw: true, w: 6, ...N })
  part(k, [[40, -130], [64, -146], [76, -122], [56, -108]], L.fin, { raw: true, w: 6, ...N })
  wing('wr', () => hand(k, 1))
  wing('wl', () => hand(k, -1))
  part(k, [[-50, -14], [-60, -76], [-42, -130], [0, -152], [42, -130], [60, -76], [50, -14], [0, 4]], W, { ...N, w: 13 })
  part(k, ellipse(-4, -70, 30, 48, 18), L.belly, { raw: true, w: 10, line: false })
  k.wax([[-22, -96], [-6, -106], [14, -98]], { color: C.sky, w: 6, p: 0.8 })
  k.wax([[36, -120], [50, -76], [44, -30]], { color: L.shade, w: 7, p: 0.85 })
  part(k, [[-24, -134], [-34, -170], [-48, -200], [-30, -226], [-6, -200], [6, -170], [22, -138]], W, { w: 10, line: false })
  k.pen([[-24, -134], [-34, -170], [-48, -198]], { ink: 'night', w: 2.6, p: 0.75 })
  k.pen([[-10, -214], [6, -172], [22, -138]], { ink: 'night', w: 2.6, p: 0.75 })
  k.wax([[0, -196], [10, -164], [20, -142]], { color: L.shade, w: 5, p: 0.8 })
  part(k, [[-18, -212], [-34, -236], [-66, -238], [-104, -222], [-126, -208], [-112, -199], [-80, -196], [-44, -196]], W, { ...N, w: 9 })
  k.pen([[-124, -207], [-98, -209], [-76, -205]], { ink: 'night', w: 2.4, p: 0.8 })
  part(k, [[-84, -226], [-66, -234], [-40, -240], [-4, -262], [-30, -226], [-52, -214], [-72, -214]], L.fin, { raw: true, w: 5, ...N })
  spot(k, -64, -224, 5, 4, W)
  k.dot(-65, -224, 2.2, { ink: 'night' })
}
