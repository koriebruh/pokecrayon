import { C } from './palette.js'
import { part } from './mon.js'

export const N = { black: '#1B1A24', shade: '#4A4866', white: '#F4F1FA', pink: '#F06CA8', blue: '#5FA8F0', yellow: '#F6D34A', cyan: '#7FE3F2' }

const o = { ink: 'white', lp: 0.6 }
const mx = (pts, s) => pts.map(([x, y]) => [x * s, y])

export function necrozmaArm(k, s) {
  part(k, mx([[44, -196], [72, -198], [150, -162], [150, -134], [92, -142], [50, -168]], s), N.black, { raw: true, w: 8, ...o })
  part(k, mx([[36, -188], [56, -228], [94, -208], [106, -176], [76, -162]], s), N.black, { raw: true, w: 7, ...o })
  k.pen(mx([[58, -222], [74, -190], [102, -178]], s), { ink: 'white', w: 2, p: 0.4 })
  for (const c of [
    [[146, -244], [122, -282], [110, -322], [138, -296], [168, -250]],
    [[158, -248], [154, -298], [166, -340], [184, -298], [188, -248]],
    [[182, -246], [208, -286], [226, -324], [222, -274], [206, -238]]
  ]) part(k, mx(c, s), N.black, { raw: true, w: 6, ...o })
  part(k, mx([[130, -138], [190, -130], [216, -188], [206, -248], [146, -252], [126, -196]], s), N.black, { raw: true, w: 9, ...o })
  part(k, mx([[190, -140], [230, -166], [228, -232], [206, -246], [212, -190]], s), N.white, { raw: true, w: 6, ink: 'night', lp: 0.5 })
  k.wax(mx([[204, -158], [220, -186], [216, -230]], s), { color: s > 0 ? N.blue : N.pink, w: 4, p: 0.8, hand: 0.3 })
  part(k, mx([[150, -232], [168, -214], [186, -232], [168, -246]], s), N.white, { raw: true, w: 4, line: false })
  k.pen(mx([[140, -150], [160, -196], [150, -244]], s), { ink: 'white', w: 2, p: 0.4 })
}

export function necrozma(k) {
  for (const s of [-1, 1]) {
    part(k, mx([[28, -194], [84, -252], [74, -194]], s), N.black, { raw: true, w: 6, ...o })
    part(k, mx([[8, -120], [34, -124], [52, -64], [30, -56]], s), N.black, { raw: true, w: 7, ...o })
    part(k, mx([[30, -64], [52, -66], [46, -14], [70, 0], [24, 0]], s), N.black, { raw: true, w: 7, ...o })
    part(k, mx([[26, -74], [56, -76], [60, -58], [30, -52]], s), N.black, { raw: true, w: 5, ...o })
    k.pen(mx([[42, -50], [38, -12]], s), { ink: 'white', w: 2, p: 0.35 })
    k.pen(mx([[24, -116], [40, -76]], s), { ink: 'white', w: 2, p: 0.35 })
  }
  part(k, [[-34, -132], [34, -132], [24, -108], [0, -98], [-24, -108]], N.black, { raw: true, w: 7, ...o })
  part(k, [[-12, -156], [12, -156], [10, -128], [-10, -128]], N.black, { raw: true, w: 5, ...o })
  part(k, [[-58, -202], [58, -202], [42, -166], [0, -148], [-42, -166]], N.black, { raw: true, w: 10, ...o })
  k.pen([[-52, -198], [0, -154], [52, -198]], { ink: 'white', w: 2, p: 0.4 })
  part(k, [[0, -196], [12, -180], [0, -162], [-12, -180]], N.white, { raw: true, w: 5, ink: 'night', lp: 0.5 })
  k.wax([[-5, -180], [0, -189], [5, -180]], { color: N.cyan, w: 3.4, p: 0.9, hand: 0.2 })
  k.at({ x: 0, y: -45, s: 0.92 }, () => {
    for (const s of [-1, 1]) {
      part(k, mx([[22, -212], [54, -246], [42, -194]], s), N.black, { raw: true, w: 5, ...o })
      part(k, mx([[38, -200], [84, -204], [40, -176]], s), N.black, { raw: true, w: 5, ...o })
    }
    part(k, [[-8, -222], [0, -240], [8, -222]], N.black, { raw: true, w: 4, ...o })
    part(k, [[-32, -158], [32, -158], [48, -190], [32, -218], [0, -228], [-32, -218], [-48, -190]], N.black, { raw: true, w: 9, ...o })
    part(k, [[-30, -206], [0, -196], [-10, -168], [-24, -176]], N.pink, { raw: true, w: 5, line: false })
    part(k, [[30, -206], [0, -196], [10, -168], [24, -176]], N.blue, { raw: true, w: 5, line: false })
    part(k, [[-14, -210], [14, -210], [0, -194]], N.yellow, { raw: true, w: 4, line: false })
    part(k, [[0, -196], [11, -170], [0, -162], [-11, -170]], N.white, { raw: true, w: 4, line: false })
    k.pen([[-30, -206], [-14, -210], [14, -210], [30, -206], [24, -176], [10, -168], [0, -162], [-10, -168], [-24, -176]], { closed: true, ink: 'white', w: 2, p: 0.8, hand: 0.4 })
    k.pen([[-14, -210], [0, -194], [14, -210]], { ink: 'night', w: 1.8, p: 0.6 })
    k.pen([[-10, -168], [0, -196], [10, -168]], { ink: 'night', w: 1.8, p: 0.6 })
    k.dot(0, -182, 2.4, { ink: 'night' })
  })
}
