import { C } from './palette.js'
import { ellipse } from '../engine/geom.js'
import { part } from './mon.js'

export const D = {
  fur: '#7C7E8A',
  cub: '#959AA6',
  coal: '#33333C',
  muzzle: '#E6DFC8',
  band: '#F7F2E6',
  ape: '#2B2B33',
  hide: '#8C8C98',
  vine: '#4FA24A',
  vineL: '#8FD06A',
  pink: '#E88AA8',
  gold: '#E9B93A'
}

const N = { ink: 'night', lp: 0.75, lw: 2.2 }
const W = { ink: 'white', lp: 0.5, lw: 2.2 }
const self = (name, fn) => fn()
const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.7), p: 1.15, register: 0 })
const limb = (k, pts, color, w, ink) => {
  k.wax(pts, { color, w, p: 1.15, hand: 0.4 })
  k.wax(pts, { color, w: w * 0.7, p: 1.15, hand: 0.4 })
  if (ink) k.pen(pts.map(([x, y]) => [x + w * 0.5, y - w * 0.2]), { ink, w: 2.2, p: 0.5 })
}
const fist = (k, x, y, r) => {
  part(k, ellipse(x, y, r, r * 0.92, 14), D.band, { raw: true, w: Math.max(4, r * 0.5), ...N })
  k.pen([[x - r * 0.3, y - r * 0.5], [x - r * 0.3, y + r * 0.5]], { ink: 'night', w: 2, p: 0.5 })
}

export function urshifu(k, bind = self) {
  limb(k, [[-18, -96], [-58, -52], [-66, -8]], D.coal, 24, 'white')
  limb(k, [[18, -96], [58, -56], [76, -8]], D.coal, 24, 'white')
  k.wax([[-84, -5], [-46, -5]], { color: D.fur, w: 13, p: 1.15, hand: 0.3 })
  k.wax([[60, -5], [100, -5]], { color: D.fur, w: 13, p: 1.15, hand: 0.3 })
  limb(k, [[-34, -178], [-74, -150], [-58, -118]], D.fur, 20, 'night')
  fist(k, -52, -110, 17)
  part(k, [[-40, -196], [40, -196], [50, -134], [32, -88], [-32, -88], [-50, -134]], D.coal, { w: 12, ...W })
  part(k, [[-24, -194], [24, -194], [10, -150], [0, -128], [-10, -150]], D.fur, { w: 7, line: false })
  k.wax([[-36, -100], [36, -100]], { color: D.band, w: 6, p: 1.1, hand: 0.3 })
  part(k, [[-18, -250], [-76, -286], [-128, -262], [-150, -222], [-104, -244], [-66, -244], [-20, -228]], D.band, { w: 7, ...N })
  for (const s of [-1, 1]) {
    part(k, ellipse(6 + s * 26, -258, 12, 12, 10), D.fur, { raw: true, w: 5, ...N })
    spot(k, 6 + s * 26, -258, 5, 5, D.coal)
  }
  part(k, ellipse(6, -228, 34, 32, 18), D.fur, { raw: true, w: 10, ...N })
  part(k, [[-28, -244], [40, -244], [40, -234], [-28, -232]], D.band, { raw: true, w: 5, ...N })
  part(k, ellipse(16, -212, 17, 13, 12), D.muzzle, { raw: true, w: 6, ...N })
  spot(k, 22, -217, 5, 3.6, C.black)
  k.pen([[10, -206], [18, -203], [26, -206]], { ink: 'night', w: 2, p: 0.7 })
  for (const x of [-2, 26]) {
    spot(k, x, -226, 5, 4, D.gold)
    k.dot(x + 1, -226, 2.2, { ink: 'night' })
  }
  k.pen([[-10, -234], [6, -229]], { ink: 'night', w: 2.8, p: 0.9 })
  k.pen([[36, -234], [20, -229]], { ink: 'night', w: 2.8, p: 0.9 })
  bind('punch', () => {
    limb(k, [[34, -178], [80, -174], [124, -180]], D.fur, 20, 'night')
    fist(k, 140, -180, 20)
  })
}

export function kubfu(k) {
  for (const s of [-1, 1]) spot(k, s * 16, -6, 14, 8, D.coal)
  part(k, [[-24, -68], [24, -68], [32, -26], [18, -4], [-18, -4], [-32, -26]], D.cub, { w: 9, ...N })
  part(k, [[-12, -60], [12, -60], [8, -36], [-8, -36]], D.muzzle, { w: 5, line: false })
  limb(k, [[-22, -58], [-44, -44], [-34, -66]], D.cub, 12, 'night')
  spot(k, -32, -72, 9, 9, D.coal)
  limb(k, [[22, -58], [54, -62]], D.cub, 12, 'night')
  spot(k, 62, -63, 10, 10, D.coal)
  part(k, [[-20, -124], [-54, -142], [-84, -124], [-58, -124], [-24, -108]], D.band, { w: 5, ...N })
  for (const s of [-1, 1]) {
    part(k, ellipse(s * 26, -124, 12, 12, 10), D.cub, { raw: true, w: 5, ...N })
    spot(k, s * 26, -124, 5, 5, D.coal)
  }
  part(k, ellipse(0, -96, 34, 31, 18), D.cub, { raw: true, w: 10, ...N })
  part(k, [[-32, -112], [32, -112], [33, -102], [-33, -102]], D.band, { raw: true, w: 5, ...N })
  part(k, ellipse(6, -84, 15, 11, 12), D.muzzle, { raw: true, w: 5, ...N })
  spot(k, 10, -88, 4.4, 3.2, C.black)
  for (const x of [-8, 20]) {
    spot(k, x, -96, 4.4, 4.4, C.black)
    k.dot(x - 1, -98, 1.6, { ink: 'white' })
  }
  k.pen([[-16, -103], [-2, -100]], { ink: 'night', w: 2.4, p: 0.85 })
  k.pen([[28, -103], [14, -100]], { ink: 'night', w: 2.4, p: 0.85 })
}

export function zarude(k, len) {
  const cuff = (x, y, a = 0) => {
    for (const d of [-7, 0, 7]) k.wax([[x - 11 + d * Math.sin(a), y + d * Math.cos(a) - 3], [x + 11 + d * Math.sin(a), y + d * Math.cos(a) + 3]], { color: d ? D.vine : D.vineL, w: 5, p: 1.15, hand: 0.4 })
  }
  k.wax([[0, -len], [3, -len * 0.5], [0, 26]], { color: D.vine, w: 8, p: 1.15, hand: 0.5 })
  k.wax([[2, -len], [5, -len * 0.5], [2, 0]], { color: D.vineL, w: 3, p: 0.9, hand: 0.5 })
  for (let y = -len + 30; y < -20; y += 62) part(k, [[2, y], [26, y - 12], [34, y + 6], [12, y + 12]], D.vineL, { raw: true, w: 5, ...N })
  limb(k, [[-18, 158], [-56, 184], [-44, 222]], D.ape, 18, 'white')
  limb(k, [[20, 158], [58, 186], [36, 226]], D.ape, 18, 'white')
  spot(k, -42, 230, 13, 9, D.hide)
  spot(k, 34, 234, 13, 9, D.hide)
  cuff(-50, 202)
  cuff(48, 206)
  limb(k, [[-28, 78], [-76, 104], [-104, 70]], D.ape, 17, 'white')
  spot(k, -110, 62, 12, 12, D.hide)
  cuff(-92, 86, 0.8)
  part(k, [[-34, 62], [36, 62], [44, 122], [24, 166], [-24, 166], [-40, 122]], D.ape, { w: 11, ...W })
  part(k, [[-10, 108], [14, 108], [16, 138], [0, 152], [-14, 138]], D.hide, { w: 6, line: false })
  for (const x of [-22, 0, 22]) k.wax([[x - 8, 66], [x + 8, 70]], { color: x ? D.vine : D.vineL, w: 6, p: 1.15, hand: 0.4 })
  limb(k, [[22, 72], [26, 30], [2, 2]], D.ape, 17, 'white')
  spot(k, 0, -2, 13, 12, D.hide)
  cuff(22, 34, 1.4)
  part(k, [[14, 12], [-10, -18], [-52, 0], [-26, 10], [-58, 28], [-18, 34]], D.ape, { raw: true, w: 6, ...W })
  part(k, ellipse(36, 32, 36, 33, 18), D.ape, { raw: true, w: 10, ...W })
  part(k, [[22, 20], [64, 20], [68, 46], [46, 60], [24, 52]], D.hide, { w: 6, line: false })
  part(k, ellipse(48, 46, 15, 10, 12), D.pink, { raw: true, w: 5, ...N })
  k.pen([[38, 46], [48, 50], [58, 45]], { ink: 'night', w: 2, p: 0.8 })
  for (const x of [34, 54]) {
    spot(k, x, 30, 5, 4.4, C.ivory)
    k.dot(x + 1, 30, 2.2, { ink: 'red' })
  }
  k.pen([[26, 23], [40, 25]], { ink: 'night', w: 2.6, p: 0.9 })
  k.pen([[62, 23], [50, 25]], { ink: 'night', w: 2.6, p: 0.9 })
}
