import { ellipse } from '../engine/geom.js'
import { part } from './mon.js'

export const D = {
  black: '#17141C',
  soot: '#3A3350',
  hair: '#F3EFE6',
  red: '#C8202C',
  eye: '#5FD8F5',
  blue: '#5E9BE0',
  deep: '#3F6FC0',
  lilac: '#B9A6E8',
  yellow: '#F6D45A',
  pink: '#F58FC0',
  glow: '#FBD0E4',
  magenta: '#C83A8C'
}

const W = { ink: 'white', lp: 0.6 }
const N = { ink: 'night', lp: 0.7 }
const mx = (pts, s) => pts.map(([x, y]) => [x * s, y])
const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.7), p: 1.15, register: 0 })

export function crescent(cx, cy, r, a0, a1, thick, n = 14) {
  const out = []
  const inn = []
  for (let i = 0; i <= n; i++) {
    const u = i / n
    const a = a0 + (a1 - a0) * u
    const ri = r - thick * Math.sin(Math.PI * u)
    out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r])
    if (i > 0 && i < n) inn.push([cx + Math.cos(a) * ri, cy + Math.sin(a) * ri])
  }
  return [...out, ...inn.reverse()]
}

export function darkrai(k, bind = (name, fn) => fn()) {
  const B = D.black
  bind('hair', () => {
    part(k, [[-20, -72], [-46, -98], [-36, -130], [-64, -170], [-22, -160], [-4, -192], [14, -152], [24, -114], [24, -86], [12, -72]], D.hair, { ...W, w: 9 })
    k.wax([[-40, -108], [-62, -122], [-78, -150]], { color: D.hair, w: 10, p: 1.15, hand: 0.8 })
    k.pen([[-14, -84], [-22, -116], [-10, -150]], { ink: 'night', w: 2, p: 0.35 })
    k.pen([[8, -84], [4, -112], [12, -136]], { ink: 'night', w: 2, p: 0.3 })
  })
  for (const s of [-1, 1]) {
    part(k, mx([[20, -38], [50, -48], [72, -32], [84, 2], [70, -10], [66, 14], [54, -8], [46, 8], [30, -12]], s), B, { raw: true, w: 6, ...W })
    const arm = mx([[28, -24], [46, 8], [38, 40]], s)
    k.wax(arm, { color: B, w: 9, p: 1.15, hand: 0.5 })
    k.wax(arm, { color: B, w: 6, p: 1.15, hand: 0.5 })
    k.pen(arm.map(([x, y]) => [x + s * 6, y]), { ink: 'white', w: 2, p: 0.5 })
    for (const dx of [-6, 0, 6]) k.pen([[s * 38, 40], [s * 38 + dx, 54]], { ink: 'white', w: 2.2, p: 0.8, hand: 0 })
  }
  bind('cloak', () => {
    part(k, [[-10, 12], [10, 12], [30, 50], [48, 102], [32, 90], [22, 120], [8, 96], [-4, 126], [-16, 94], [-30, 114], [-34, 84], [-50, 98], [-30, 50]], B, { raw: true, w: 9, ...W })
    for (const [x0, x1] of [[-12, -30], [0, -2], [12, 28]]) k.wax([[x0, 30], [x1, 86]], { color: D.soot, w: 4, p: 0.8, hand: 0.6 })
  })
  part(k, [[-28, -38], [28, -38], [18, -4], [9, 18], [-9, 18], [-18, -4]], B, { ...W, w: 9 })
  k.wax([[-10, -20], [0, -8], [10, -20]], { color: D.soot, w: 4, p: 0.8 })
  part(k, ellipse(0, -72, 18, 19, 14), B, { raw: true, w: 8, ...W })
  part(k, [[-32, -34], [-42, -60], [-25, -48], [-14, -58], [0, -46], [14, -58], [25, -48], [42, -60], [32, -34], [0, -24]], D.red, { raw: true, w: 7, ...N })
  part(k, [[-19, -80], [-6, -93], [3, -86], [-6, -74], [-17, -66]], D.hair, { w: 5, line: false })
  spot(k, 8, -74, 5.5, 4.4, D.eye)
  k.dot(9, -75, 1.6, { ink: 'white' })
}

export function cresselia(k, bind = (name, fn) => fn()) {
  const ring = (name, cx, cy, r, a0, a1, th) =>
    bind(name, () => {
      const c = crescent(cx, cy, r, a0, a1, th)
      part(k, c, D.pink, { raw: true, w: 8, ink: 'white', lp: 0.5 })
      k.scribble(crescent(cx, cy, r - th * 0.2, a0 + 0.25, a1 - 0.25, th * 0.45), { color: D.glow, w: 5, p: 1, register: 0 })
    })
  ring('ringA', 26, -8, 86, -2.45, -0.3, 28)
  ring('ringB', 44, 22, 72, -0.6, 1.2, 22)
  part(k, [[-86, -80], [-70, -98], [-50, -88], [-48, -62], [-38, -40], [-8, -30], [42, -14], [82, 18], [120, 64], [84, 52], [50, 46], [10, 48], [-30, 42], [-58, 18], [-66, -16], [-64, -50], [-70, -64]], D.blue, { ...W, w: 11 })
  k.scribble([[-62, -34], [-46, -16], [-20, 18], [14, 36], [-28, 38], [-54, 16], [-63, -12]], { color: D.yellow, w: 8, p: 1.15, angle: 40, register: 0.1 })
  k.wax([[-38, -40], [0, -18], [46, 0], [84, 30]], { color: D.lilac, w: 6, p: 0.9, hand: 0.6 })
  k.wax([[30, 30], [70, 42], [104, 56]], { color: D.deep, w: 5, p: 0.8, hand: 0.6 })
  part(k, [[-50, 12], [-72, 34], [-62, 48], [-42, 30]], D.yellow, { ...N, w: 5 })
  part(k, [[-26, 30], [-40, 54], [-28, 64], [-14, 42]], D.yellow, { ...N, w: 5 })
  part(k, crescent(-66, -122, 40, 0.2, Math.PI - 0.2, 19), D.yellow, { raw: true, w: 6, ...N })
  part(k, [[-102, -70], [-84, -88], [-64, -92], [-52, -78], [-58, -62], [-80, -58]], D.yellow, { ...N, w: 7 })
  spot(k, -76, -76, 4.2, 4.6, D.magenta)
  k.dot(-77, -77, 1.4, { ink: 'white' })
  k.pen([[-98, -68], [-88, -66]], { ink: 'night', w: 2, p: 0.6 })
  ring('ringC', -4, 24, 66, 0.55, 2.5, 20)
}
