import { C } from './palette.js'
import { ellipse } from '../engine/geom.js'
import { part } from './mon.js'

export const P = {
  red: '#D8362E',
  redDark: '#9A2428',
  tire: '#34303C',
  feather: '#2B3A66',
  violet: '#6A4FD0',
  violetDark: '#433092',
  cyan: '#4FE3EA',
  volt: '#F8DE3E',
  metal: '#CFCBEA',
  teraC: '#6FE0E6',
  teraCd: '#2E9FB0',
  teraP: '#F29CC8',
  teraPd: '#C2528E',
  teraG: '#F4CE4A',
  teraGd: '#C98F2A'
}

const W = { ink: 'white', lp: 0.55 }
const spot = (k, x, y, r, color) => k.scribble(ellipse(x, y, r, r, 14), { color, w: Math.max(2.5, r * 0.6), p: 1.15, register: 0 })

export function crystal(k, x, y, h, w, rot, col, dark) {
  k.at({ x, y, rot }, () => {
    const poly = [[-w / 2, 0], [-w / 2, -h * 0.7], [0, -h], [w / 2, -h * 0.7], [w / 2, 0]]
    const cw = Math.max(3, w * 0.16)
    k.scribble(poly, { color: col, w: cw, p: 1.15, angle: 82, register: 0 })
    k.scribble(poly, { color: col, w: cw, p: 1.15, angle: 8, register: 0 })
    k.scribble([[1, 0], [1, -h + 4], [w / 2, -h * 0.7], [w / 2, 0]], { color: dark, w: cw, p: 0.9, angle: 60, register: 0 })
    for (let i = 0; i < 4; i++) k.pen([poly[i], poly[i + 1]], { ink: 'white', w: 2.4, p: 0.7, hand: 0.3 })
    k.pen([[0, -h], [0, -4]], { ink: 'white', w: 2, p: 0.5, hand: 0.3 })
    k.pen([[-w / 2, -h * 0.7], [0, -h * 0.62], [w / 2, -h * 0.7]], { ink: 'white', w: 2, p: 0.4, hand: 0 })
    k.wax([[-w * 0.27, -h * 0.25], [-w * 0.27, -h * 0.58]], { color: C.ivory, w: Math.max(2.4, w * 0.1), p: 0.9, hand: 0.3 })
  })
}

const TERA = [[P.teraC, P.teraCd], [P.teraP, P.teraPd], [P.teraG, P.teraGd]]

export function cluster(k, x, y, s, hue = 0, rot = 0) {
  k.at({ x, y, rot }, () => {
    const spec = [[-34, 0, 86, 26, -0.62, 1], [34, 0, 100, 28, 0.55, 2], [-14, 4, 140, 34, -0.2, 0], [16, 6, 170, 40, 0.12, 0], [0, 10, 70, 30, -0.02, 1]]
    for (const [dx, dy, h, w, r, c] of spec) {
      const [col, dark] = TERA[(c + hue) % 3]
      crystal(k, dx * s, dy * s, h * s, w * s, r, col, dark)
    }
  })
}

export function koraidon(k) {
  const R = P.red
  part(k, [[-80, -110], [-140, -128], [-200, -110], [-236, -70], [-226, -56], [-190, -84], [-140, -96], [-86, -78]], R, { w: 9, ...W })
  for (const [x, y] of [[-150, -112], [-185, -100], [-212, -78]]) k.wax([[x - 4, y - 12], [x + 6, y + 12]], { color: P.tire, w: 6, p: 1 })
  part(k, [[-66, -90], [-36, -90], [-30, -44], [-20, 0], [-46, 0], [-60, -44]], P.redDark, { raw: true, ...W })
  part(k, [[50, -90], [76, -90], [78, 0], [56, 0]], P.redDark, { raw: true, ...W })
  part(k, [[-90, -112], [-36, -134], [40, -136], [86, -146], [102, -104], [72, -68], [-30, -62], [-86, -76]], R, { w: 12, ...W })
  k.wax([[-64, -70], [0, -64], [70, -74]], { color: C.ivory, w: 11, p: 1.1 })
  part(k, [[-94, -114], [-44, -106], [-38, -52], [-26, 0], [-62, 0], [-86, -50]], R, { raw: true, ...W })
  part(k, [[34, -100], [72, -100], [78, 0], [46, 0]], R, { raw: true, ...W })
  for (const x of [-62, 46, -46, 56]) for (let i = 0; i < 3; i++) k.wax([[x + 4 + i * 11, -2], [x + 8 + i * 11, -12]], { color: P.tire, w: 5, p: 1.1, hand: 0.2 })
  part(k, [[58, -146], [98, -134], [134, -200], [100, -216]], R, { raw: true, ...W })
  k.wax([[100, -140], [130, -192]], { color: C.ivory, w: 11, p: 1.1 })
  spot(k, 104, -100, 42, P.tire)
  k.ellipse(104, -100, 42, 42, { ink: 'white', w: 2.6, p: 0.6 })
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2
    k.wax([[104 + Math.cos(a) * 30, -100 + Math.sin(a) * 30], [104 + Math.cos(a + 0.2) * 40, -100 + Math.sin(a + 0.2) * 40]], { color: P.redDark, w: 5, p: 1, hand: 0 })
  }
  spot(k, 104, -100, 22, R)
  spot(k, 104, -100, 9, C.ivory)
  k.at({ x: -22, y: 42, s: 1.2 }, () => {
    part(k, [[104, -230], [60, -292], [6, -300], [62, -262], [92, -218]], P.feather, { raw: true, w: 6, ...W })
    part(k, [[96, -220], [30, -258], [-34, -250], [30, -236], [90, -206]], P.feather, { raw: true, w: 6, ...W })
    k.wax([[84, -240], [40, -280]], { color: P.teraC, w: 4, p: 1 })
    k.wax([[70, -226], [10, -248]], { color: R, w: 4, p: 1 })
    k.wax([[118, -234], [144, -282], [184, -296]], { color: R, w: 6, p: 1.1 })
    k.wax([[110, -236], [122, -290], [150, -316]], { color: P.feather, w: 6, p: 1.1 })
    part(k, [[90, -222], [126, -238], [170, -222], [204, -204], [200, -188], [160, -180], [116, -184], [94, -196]], R, { w: 9, ...W })
    k.wax([[122, -189], [160, -186], [194, -194]], { color: C.ivory, w: 8, p: 1.15 })
    k.wax([[126, -218], [166, -210]], { color: P.tire, w: 5, p: 1 })
    spot(k, 148, -212, 6, C.butter)
    k.dot(149, -212, 2.6, { ink: 'night' })
    k.pen([[200, -192], [170, -194], [150, -198]], { ink: 'night', w: 2.4, p: 0.8 })
  })
}

function jet(k, x, y, r) {
  spot(k, x, y, r, P.violetDark)
  k.ellipse(x, y, r * 0.72, r * 0.72, { tool: 'wax', color: P.cyan, w: Math.max(4, r * 0.3), p: 1.1 })
  spot(k, x, y, r * 0.3, P.volt)
  k.ellipse(x, y, r, r, { ink: 'white', w: 2.4, p: 0.55 })
}

export function miraidon(k) {
  const V = P.violet
  part(k, [[-80, -112], [-150, -136], [-220, -128], [-238, -112], [-220, -100], [-150, -108], [-84, -84]], V, { raw: true, w: 8, ...W })
  k.wax([[-90, -100], [-150, -122], [-216, -114]], { color: P.cyan, w: 4, p: 1.1 })
  jet(k, -238, -114, 16)
  part(k, [[-60, -80], [-40, -80], [-24, -40], [-34, 0], [-48, 0], [-44, -40]], P.violetDark, { raw: true, ...W })
  part(k, [[52, -84], [70, -84], [82, -40], [68, 0], [54, 0], [62, -40]], P.violetDark, { raw: true, ...W })
  part(k, [[-88, -116], [-30, -132], [44, -134], [92, -140], [100, -104], [70, -76], [-30, -70], [-84, -82]], V, { w: 12, ...W })
  k.wax([[-58, -76], [0, -72], [64, -80]], { color: P.metal, w: 8, p: 1.1 })
  k.wax([[-70, -106], [0, -114], [70, -112]], { color: P.cyan, w: 4, p: 1.1 })
  part(k, [[-84, -100], [-52, -100], [-28, -50], [-40, 0], [-60, 0], [-56, -48]], V, { raw: true, ...W })
  part(k, [[44, -100], [72, -100], [90, -50], [76, 0], [58, 0], [64, -48]], V, { raw: true, ...W })
  for (const x of [-60, 58]) k.wax([[x, -4], [x + 24, -4]], { color: P.metal, w: 7, p: 1.1, hand: 0.2 })
  jet(k, -68, -100, 24)
  jet(k, 56, -100, 24)
  part(k, [[60, -142], [96, -130], [130, -198], [100, -212]], V, { raw: true, ...W })
  k.wax([[92, -144], [120, -196]], { color: P.cyan, w: 4, p: 1.1 })
  spot(k, 106, -110, 30, P.cyan)
  spot(k, 106, -110, 16, C.ivory)
  spot(k, 106, -110, 7, P.volt)
  k.ellipse(106, -110, 30, 30, { ink: 'white', w: 2.6, p: 0.6 })
  k.at({ x: -22, y: 42, s: 1.2 }, () => {
    for (const b of [[[106, -230], [70, -262], [88, -270], [40, -304]], [[96, -216], [50, -234], [64, -248], [4, -262]]]) {
      k.wax(b, { color: P.cyan, w: 7, p: 1.15, hand: 0 })
      k.pen(b, { ink: 'white', w: 2, p: 0.7, hand: 0 })
    }
    part(k, [[92, -218], [124, -238], [176, -222], [212, -200], [198, -186], [150, -182], [110, -184]], V, { raw: true, w: 8, ...W })
    k.wax([[124, -188], [160, -186], [196, -190]], { color: P.metal, w: 6, p: 1.1 })
    part(k, [[134, -220], [164, -214], [160, -202], [132, -206]], P.volt, { raw: true, w: 5, ink: 'night', lp: 0.8 })
    k.wax([[176, -214], [204, -200]], { color: P.cyan, w: 4, p: 1.1 })
  })
}
