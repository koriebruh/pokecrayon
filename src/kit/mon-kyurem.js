import { ellipse } from '../engine/geom.js'
import { part } from './mon.js'

export const K = {
  gray: '#8B9099',
  dark: '#5C626E',
  ice: '#9FD4EC',
  pale: '#DDF1F8',
  deep: '#5FA6D0',
  yellow: '#F2CE3C'
}

const W = { ink: 'white', lp: 0.55 }
const N = { ink: 'night', lp: 0.7 }
const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.7), p: 1.15, register: 0 })

function shard(k, pts, color = K.ice) {
  part(k, pts, color, { raw: true, w: 7, ...N })
  const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length
  const cy = pts.reduce((s, p) => s + p[1], 0) / pts.length
  for (let i = 1; i < pts.length - 1; i += 2) k.wax([[cx, cy], [cx + (pts[i][0] - cx) * 0.8, cy + (pts[i][1] - cy) * 0.8]], { color: K.pale, w: 4, p: 1, hand: 0.3 })
}

function claws(k, x, y, d) {
  for (let i = 0; i < 3; i++) part(k, [[x + i * 14 * -d, y], [x + i * 14 * -d + 14 * d, y - 2], [x + i * 14 * -d + 2 * d, y - 16]], K.ice, { raw: true, w: 4, ...N })
}

export function kyurem(k, bone = (name, fn) => fn()) {
  const G = K.gray
  bone('tail', () => {
    part(k, [[48, -104], [110, -92], [152, -94], [154, -66], [110, -56], [52, -60]], K.dark, { ...W, w: 10 })
    shard(k, [[144, -100], [168, -128], [176, -100], [208, -98], [186, -78], [200, -48], [168, -60], [148, -54]])
  })
  shard(k, [[16, -160], [44, -228], [58, -196], [98, -258], [100, -200], [146, -214], [116, -168], [56, -144]], K.deep)
  part(k, [[32, -84], [72, -84], [78, -32], [88, 0], [40, 0], [38, -34]], K.dark, { raw: true, w: 9, ...W })
  claws(k, 44, 0, -1)
  part(k, [[-72, -150], [-34, -188], [30, -184], [72, -144], [82, -92], [52, -58], [-20, -56], [-62, -90]], G, { ...W, w: 13, tint: K.dark, tp: 0.5, cover: 0.35 })
  for (const [a, b] of [[[-50, -112], [-16, -100]], [[-52, -94], [-14, -80]], [[-44, -76], [-10, -64]]]) k.pen([a, b], { ink: 'night', w: 2.4, p: 0.6 })
  part(k, [[-40, -168], [-10, -190], [26, -180], [10, -160], [-20, -152]], K.ice, { raw: true, w: 6, ...N })
  k.pen([[30, -140], [44, -118], [38, -96], [56, -80]], { ink: 'white', w: 2.2, p: 0.6, hand: 0 })
  part(k, [[-42, -84], [6, -88], [12, -34], [16, 0], [-44, 0], [-38, -34]], G, { raw: true, w: 9, ...W, tint: K.dark, tp: 0.4, cover: 0.3 })
  k.pen([[-36, -40], [8, -40]], { ink: 'night', w: 2.2, p: 0.5 })
  claws(k, -30, 0, -1)
  shard(k, [[-26, -178], [-30, -262], [-4, -216], [14, -304], [36, -222], [70, -262], [60, -200], [42, -170]])
  part(k, [[-34, -176], [-82, -206], [-126, -220], [-140, -186], [-102, -164], [-66, -126]], G, { ...W, w: 10, tint: K.dark, tp: 0.4, cover: 0.3 })
  for (const [a, b] of [[[-62, -192], [-76, -142]], [[-84, -204], [-98, -160]], [[-106, -212], [-118, -174]]]) k.pen([a, b], { ink: 'night', w: 2.2, p: 0.5 })
  part(k, [[-58, -142], [-84, -120], [-98, -96], [-86, -88], [-66, -106], [-44, -122]], G, { ...W, w: 8 })
  part(k, [[-100, -98], [-112, -80], [-92, -88]], K.ice, { raw: true, w: 4, ...N })
  part(k, [[-92, -92], [-98, -72], [-84, -86]], K.ice, { raw: true, w: 4, ...N })
  bone('head', () => k.at({ x: -46, y: 22, s: 1 }, () => {
    part(k, [[-92, -246], [-72, -292], [-14, -322], [-42, -268], [-58, -236]], K.yellow, { raw: true, w: 6, ...N })
    part(k, [[-158, -206], [-126, -198], [-96, -194], [-98, -180], [-140, -186]], K.dark, { raw: true, w: 5, ...W })
    part(k, [[-66, -246], [-110, -252], [-150, -234], [-174, -214], [-166, -203], [-130, -200], [-96, -200], [-64, -214]], K.ice, { raw: true, w: 8, ...N })
    k.wax([[-78, -240], [-110, -242], [-144, -226]], { color: K.pale, w: 5, p: 1, hand: 0.4 })
    k.pen([[-164, -204], [-152, -196], [-144, -202], [-134, -194], [-126, -200], [-116, -193], [-108, -199]], { ink: 'night', w: 2.2, p: 0.8, hand: 0 })
    part(k, [[-66, -232], [-40, -244], [-52, -222]], K.ice, { raw: true, w: 4, ...N })
    spot(k, -122, -222, 7, 5, K.yellow)
    k.pen([[-132, -230], [-112, -226]], { ink: 'night', w: 2.4, p: 0.85, hand: 0 })
    k.dot(-123, -221, 1.6, { ink: 'night' })
  }))
}
