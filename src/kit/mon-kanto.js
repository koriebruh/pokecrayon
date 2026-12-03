import { spline, ellipse } from '../engine/geom.js'
import { part } from './mon.js'

export const W = { skin: '#DAD4E6', shade: '#ADA3C4', purple: '#8A56AE', deep: '#6A3F8C', eye: '#BFE9FF' }

const o = { ink: 'night', lp: 0.75 }

function tube(k, pts, w0, w1, color, opt = {}) {
  const c = spline(pts, false, 6)
  const n = c.length
  const a = []
  const b = []
  c.forEach((p, i) => {
    const q0 = c[Math.max(0, i - 1)]
    const q1 = c[Math.min(n - 1, i + 1)]
    const l = Math.hypot(q1[0] - q0[0], q1[1] - q0[1]) || 1
    const h = (w0 + (w1 - w0) * (i / (n - 1))) / 2
    a.push([p[0] - ((q1[1] - q0[1]) / l) * h, p[1] + ((q1[0] - q0[0]) / l) * h])
    b.push([p[0] + ((q1[1] - q0[1]) / l) * h, p[1] - ((q1[0] - q0[0]) / l) * h])
  })
  return part(k, [...a, ...b.reverse()], color, { raw: true, w: Math.max(4, Math.min(w0, w1) * 0.5), ...o, ...opt })
}

function hand(k, x, y, a) {
  for (const d of [-0.55, 0, 0.55]) {
    const fx = x + Math.cos(a + d) * 17
    const fy = y + Math.sin(a + d) * 17
    k.wax([[x, y], [fx, fy]], { color: W.skin, w: 5, p: 1.15 })
    part(k, ellipse(fx, fy, 6.5, 6.5, 10), W.skin, { raw: true, w: 4, ...o })
  }
}

export function mewtwo(k) {
  const leg = (dx, dy, c) => {
    part(k, [[-30, -132], [-2, -146], [28, -124], [48, -86], [42, -56], [20, -48], [-8, -66], [-28, -98]].map(([x, y]) => [x + dx, y + dy]), c, { w: 10, ...o })
    tube(k, [[34, -62], [18, -40], [4, -18]].map(([x, y]) => [x + dx, y + dy]), 22, 13, c)
    tube(k, [[2, -22], [22, 4], [54, 30]].map(([x, y]) => [x + dx, y + dy]), 13, 18, c)
    for (const [x, y] of [[51, 39], [62, 30]]) part(k, ellipse(x + dx, y + dy, 7, 7, 10), c, { raw: true, w: 4, ...o })
  }
  leg(18, -6, W.shade)
  tube(k, [[4, -236], [40, -258], [72, -268]], 13, 9, W.shade)
  hand(k, 74, -268, -0.1)
  part(k, [[-34, -240], [18, -248], [44, -214], [32, -178], [22, -160], [-20, -158], [-30, -180], [-44, -206]], W.skin, { w: 9, tint: W.shade, tp: 0.4, cover: 0.4, ...o })
  tube(k, [[2, -176], [-2, -142], [-22, -108], [-54, -74], [-76, -30], [-70, 14], [-44, 38], [-12, 34]], 54, 18, W.purple, { tint: W.deep, tp: 0.5, cover: 0.5 })
  part(k, ellipse(-10, 34, 13, 13, 12), W.purple, { raw: true, w: 6, ...o })
  leg(0, 0, W.skin)
  k.pen([[-18, -214], [8, -200], [34, -210]], { ink: 'night', w: 2.2, p: 0.5 })
  // the tube that runs from the back of the skull into the spine
  const pipe = [[-22, -322], [-58, -306], [-74, -270], [-62, -236], [-36, -216]]
  tube(k, pipe, 13, 13, W.skin, { lp: 0.9 })
  k.wax(spline(pipe, false, 6).map(([x, y]) => [x + 3, y + 2]), { color: W.shade, w: 4, p: 0.9, hand: 0.2 })
  for (const [x, y, dx, dy] of [[-42, -317, 4, -6], [-70, -288, 7, -3], [-70, -250, 7, 3], [-50, -224, 4, 6]]) k.pen([[x - dx, y - dy], [x + dx, y + dy]], { ink: 'night', w: 2, p: 0.7, hand: 0.1 })
  tube(k, [[4, -264], [6, -240]], 15, 18, W.skin)
  k.at({ x: -1, y: 65.5, s: 1.25 }, () => {
    // two short blunt horns
    part(k, [[-14, -314], [-17, -337], [-4, -340], [2, -320]], W.skin, { raw: true, w: 5, ...o })
    part(k, [[18, -324], [22, -344], [35, -343], [38, -320]], W.skin, { raw: true, w: 5, ...o })
    part(k, [[-24, -296], [-12, -322], [22, -328], [44, -306], [52, -284], [34, -264], [2, -262], [-18, -274]], W.skin, { w: 8, ...o })
    k.wax([[-14, -290], [-6, -272], [10, -266]], { color: W.shade, w: 5, p: 0.7 })
    // narrow angular eyes with a purple iris under a hard brow
    for (const [x, y, e] of [[15, -297, 1], [39, -293, 0.72]]) {
      part(k, [[x - 12 * e, y - 5], [x + 9 * e, y], [x + 3 * e, y + 5], [x - 8 * e, y + 2]], '#FFFFFF', { raw: true, w: 3, lw: 1.8, lp: 0.9, ink: 'night' })
      k.scribble(ellipse(x - 1 * e, y, 3.4 * e, 3.4, 8), { color: W.deep, w: 3, p: 1.15, register: 0 })
      k.dot(x - 1 * e, y, 1.3, { ink: 'night' })
      k.pen([[x - 14 * e, y - 9], [x + 10 * e, y - 2]], { ink: 'night', w: 3, p: 1, hand: 0.1 })
    }
    k.pen([[40, -286], [45, -280], [40, -278]], { ink: 'night', w: 2, p: 0.8, hand: 0.1 })
    k.pen([[26, -269], [29, -272], [45, -272]], { ink: 'night', w: 2.6, p: 0.95, hand: 0.1 })
  })
  tube(k, [[20, -226], [52, -204], [84, -218]], 15, 10, W.skin)
  hand(k, 86, -219, -0.25)
}
