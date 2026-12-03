import { C } from './palette.js'
import { ellipse, arc } from '../engine/geom.js'
import { part, M } from './mon.js'

export const G = {
  bone: '#2B2F78',
  boneDark: '#1D1F52',
  core: '#F0387A',
  hot: '#FF7FA8',
  cyan: '#45B6E0',
  cyanDark: '#2E87B5',
  braid: '#D4387C',
  red: '#C8324A',
  redDark: '#96243A',
  blue: '#2B4C9A'
}

const W = { ink: 'white', lp: 0.55 }
const spot = (k, x, y, r, color) => k.scribble(ellipse(x, y, r, r, 12), { color, w: Math.max(2.5, r * 0.6), p: 1.15, register: 0 })
const P = (a, r) => [Math.cos(a) * r, Math.sin(a) * r]

export function eternatus(k, r) {
  const B = G.bone
  const a0 = -3.3
  const a1 = 0.16
  const rs = r + 46
  const tail = [P(-0.75, rs), P(-0.5, rs + 20), [rs + 44, -58], [rs + 84, -44], [rs + 104, -84], [rs + 84, -128], [rs + 98, -166], [rs + 80, -196]]
  k.wax(tail, { color: B, w: 26, p: 1.15, hand: 0.6 })
  k.wax(tail.slice(3), { color: B, w: 15, p: 1.15, hand: 0.6 })
  k.wax(tail.slice(1), { color: G.core, w: 5, p: 1, hand: 0.6 })
  for (const [x, y, dx, dy] of [[rs + 44, -70, 6, -34], [rs + 86, -32, 14, 34], [rs + 76, -132, -36, 4], [rs + 106, -160, 22, 8]]) part(k, [[x - 10, y - 4], [x + dx, y + dy], [x + 10, y + 4]], B, { raw: true, w: 5, ...W })
  part(k, [[rs + 70, -190], [rs + 52, -238], [rs + 80, -218], [rs + 108, -236], [rs + 92, -186]], G.core, { raw: true, w: 6, ...W })
  for (const [a, len, wd] of [[-2.25, 120, 0.2], [-1.85, 96, 0.16], [-0.9, 120, 0.2], [-1.3, 96, 0.16]]) {
    part(k, [P(a - wd, rs + 6), P(a + (a < -1.57 ? -0.12 : 0.12), rs + len), P(a + wd, rs + 6)], B, { raw: true, w: 7, ...W })
    k.wax([P(a, rs + 16), P(a + (a < -1.57 ? -0.08 : 0.08), rs + len - 26)], { color: G.core, w: 5, p: 1 })
  }
  const spine = arc(0, 0, rs, a0, a1, 40)
  k.wax(spine, { color: B, w: 38, p: 1.15, hand: 0.5 })
  k.wax(spine, { color: B, w: 30, p: 1.15, hand: 0.8 })
  k.wax(arc(0, 0, rs + 8, a0 + 0.1, a1 - 0.1, 40), { color: G.boneDark, w: 9, p: 0.8, hand: 0.8 })
  k.pen(arc(0, 0, rs + 20, a0, a1, 40), { ink: 'white', w: 2.6, p: 0.55 })
  for (let i = 0; i < 9; i++) {
    const a = a0 + 0.2 + ((a1 - a0 - 0.4) * i) / 8
    const side = a < -1.57 ? 1 : -1
    const rib = [P(a, rs - 10), P(a + side * 0.1, rs - 26), P(a + side * 0.24, r + 12)]
    k.wax(rib, { color: B, w: 15, p: 1.15, hand: 0.4 })
    k.wax(rib, { color: i % 2 ? G.core : G.hot, w: 6.5, p: 1.15, hand: 0.4 })
    spot(k, ...P(a, rs), 7, G.core)
  }
  for (const [a, f] of [[a0 + 0.05, -1], [a1 - 0.05, 1]]) {
    const [x, y] = P(a, rs)
    k.wax([[x, y], [x + f * 30, y + 34], [x + f * 12, y + 62]], { color: B, w: 10, p: 1.15 })
    for (const d of [-12, 0, 12]) k.pen([[x + f * 12, y + 62], [x + f * 12 + d - f * 6, y + 82]], { ink: 'white', w: 2.6, p: 0.8 })
  }
  const n0 = P(a0 + 0.4, rs)
  const neck = [n0, [n0[0] - 36, n0[1] - 30], [n0[0] - 62, n0[1] - 76], [n0[0] - 56, n0[1] - 120]]
  k.wax(neck, { color: B, w: 24, p: 1.15, hand: 0.5 })
  k.wax(neck, { color: G.core, w: 5, p: 1, hand: 0.5 })
  const hx = n0[0] - 56
  const hy = n0[1] - 120
  k.at({ x: hx, y: hy, rot: -0.5, s: 0.82 }, () => {
    for (const [dx, dy] of [[52, -48], [66, -22], [70, 6], [50, 30]]) part(k, [[6, dy * 0.3 - 7], [dx, dy], [6, dy * 0.3 + 7]], B, { raw: true, w: 5, ...W })
    part(k, [[16, -22], [-30, -30], [-86, -16], [-100, 0], [-60, 4], [-20, 18], [16, 20]], B, { w: 9, ...W })
    part(k, [[-14, 16], [-60, 12], [-92, 22], [-56, 30], [-10, 30]], G.boneDark, { raw: true, w: 6, ...W })
    k.wax([[-20, -10], [-60, -12], [-92, -4]], { color: G.core, w: 4, p: 1 })
    spot(k, -34, -6, 6, G.hot)
    k.dot(-34, -6, 2.4, { ink: 'night' })
  })
}

const sh = (pts, dx) => pts.map(([x, y]) => [x + dx, y])

function wolf(k, c, o = {}) {
  const hind = [[-82, -118], [-46, -114], [-36, -82], [-54, -52], [-48, -8], [-34, 0], [-60, 0], [-68, -48], [-58, -72], [-86, -92]]
  const fore = [[50, -104], [72, -104], [67, -50], [69, -8], [80, 0], [54, 0], [55, -50]]
  part(k, sh(hind, 24), c.far, { raw: true, w: 6, ...W })
  part(k, sh(fore, -22), c.far, { raw: true, w: 6, ...W })
  part(k, [[-74, -122], [-104, -152], [-138, -152], [-150, -124], [-126, -134], [-104, -124], [-82, -100]], c.tail, { w: 8, ...W })
  part(k, [[-84, -116], [-70, -130], [-20, -136], [40, -142], [74, -130], [84, -100], [60, -54], [14, -66], [-36, -92], [-70, -96]], c.body, { w: 11, ...W })
  if (c.belly) k.wax([[-40, -96], [10, -76], [56, -68], [76, -92]], { color: c.belly, w: 8, p: 0.9 })
  part(k, hind, c.leg, { raw: true, w: 6, ...W })
  part(k, fore, c.leg, { raw: true, w: 6, ...W })
  for (const x of [-58, 56, -34, 34]) k.wax([[x, -4], [x + 22, -4]], { color: c.paw, w: 8, p: 1.1, hand: 0.3 })
  part(k, [[26, -138], [82, -106], [108, -166], [72, -194]], c.body, { raw: true, ...W })
  if (o.mid) o.mid()
  part(k, [[98, -210], [104, -250], [120, -206]], c.far, { raw: true, w: 5, ...W })
  part(k, [[80, -206], [76, -258], [108, -212]], c.ear, { raw: true, w: 5, ...W })
  part(k, o.open ? [[88, -172], [148, -154], [142, -145], [94, -158]] : [[90, -170], [150, -167], [146, -160], [98, -160]], c.head, { raw: true, w: 5, ...W })
  if (o.bite) o.bite()
  part(k, [[64, -190], [88, -220], [116, -208], [140, -192], [164, -182], [166, -171], [140, -168], [112, -164], [82, -158], [64, -170]], c.head, { w: 8, ...W })
  k.wax([[140, -182], [162, -175]], { color: c.snout, w: 7, p: 1.1 })
  spot(k, 165, -175, 4, C.black)
  spot(k, 116, -190, 5.5, C.butter)
  k.dot(117, -190, 2.4, { ink: 'night' })
}

function sword(k) {
  part(k, [[-34, -7], [-22, -9], [-16, -4], [14, -4], [16, -20], [26, -20], [28, -9], [92, -11], [112, 0], [92, 11], [28, 9], [26, 20], [16, 20], [14, 4], [-16, 4], [-22, 9], [-34, 7]], M.gold, { raw: true, w: 6, ink: 'white', lp: 0.7 })
  k.wax([[32, 0], [96, 0]], { color: G.cyan, w: 7, p: 1.1, hand: 0.3 })
  k.wax([[32, 0], [96, 0]], { color: C.ivory, w: 2.6, p: 1, hand: 0.3 })
}

export function zacian(k) {
  wolf(k, { body: G.cyan, far: G.cyanDark, leg: G.cyan, tail: G.braid, paw: M.gold, ear: M.gold, head: G.cyan, snout: C.ivory, belly: C.ivory }, {
    open: true,
    // the grip sits between the jaws: lower jaw under the sword, upper jaw over it
    bite: () => k.at({ x: 144, y: -162, rot: -0.95 }, () => sword(k)),
    mid: () => {
      part(k, [[10, -134], [-24, -196], [-70, -220], [-44, -178], [-26, -132]], M.gold, { raw: true, w: 6, ...W })
      part(k, [[36, -136], [18, -204], [-18, -244], [-2, -188], [6, -136]], M.gold, { raw: true, w: 6, ...W })
    }
  })
  for (const b of [[[92, -208], [50, -212], [4, -172], [-44, -160]], [[98, -192], [68, -160], [58, -112], [30, -84]]]) {
    k.wax(b, { color: G.braid, w: 12, p: 1.15, hand: 0.6 })
    k.pen(b.map(([x, y]) => [x, y - 8]), { ink: 'white', w: 2.4, p: 0.55 })
    for (let i = 1; i < 3; i++) k.wax([[b[i][0] - 4, b[i][1] - 6], [b[i][0] + 4, b[i][1] + 6]], { color: G.redDark, w: 4, p: 1 })
  }
  part(k, [[78, -204], [92, -226], [112, -216], [120, -232], [132, -206], [110, -198]], M.gold, { raw: true, w: 5, ...W })
}

export function zamazenta(k) {
  const cx = 94
  const cy = -160
  wolf(k, { body: G.red, far: G.blue, leg: G.blue, tail: G.blue, paw: M.gold, ear: M.gold, head: G.red, snout: C.ivory, belly: G.redDark }, {
    mid: () => {
      const sd = [[-44, -100], [10, -122], [56, -96], [76, -40], [70, 40], [44, 100], [0, 124], [-44, 96], [-66, 36], [-62, -40]].map(([x, y]) => [cx + x * 0.86, cy + y * 0.86])
      part(k, sd, M.gold, { w: 12, ink: 'white', lp: 0.7 })
      part(k, sd.map(([x, y]) => [cx + (x - cx) * 0.6, cy + (y - cy) * 0.6]), G.redDark, { w: 9, ...W })
      for (const [x, y] of [[4, -118], [0, 120], [-64, 0], [74, 0], [-40, -88], [52, -86], [-42, 86], [44, 90]]) k.pen([[cx + x * 0.86, cy + y * 0.86], [cx + x * 0.53, cy + y * 0.53]], { ink: 'sepia', w: 2.8, p: 0.85 })
    }
  })
  for (const e of [[[66, -244], [60, -288], [94, -258]], [[98, -260], [112, -291], [126, -250]]]) {
    part(k, e, G.red, { raw: true, w: 6, ...W })
    k.wax([[(e[0][0] + e[2][0]) / 2, e[0][1] - 4], [e[1][0] + 4, e[1][1] + 18]], { color: G.blue, w: 4, p: 1.1 })
  }
  const b = [[86, -200], [40, -192], [-6, -152], [-52, -146]]
  k.wax(b, { color: G.blue, w: 11, p: 1.15, hand: 0.6 })
  k.pen(b.map(([x, y]) => [x, y - 8]), { ink: 'white', w: 2.4, p: 0.55 })
  k.wax([[84, -200], [112, -210], [140, -196]], { color: G.blue, w: 7, p: 1.1 })
  for (const x of [-36, 0, 36]) k.wax([[x - 6, -132], [x + 4, -104]], { color: G.blue, w: 6, p: 1 })
}
