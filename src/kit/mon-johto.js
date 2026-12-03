import { C } from './palette.js'
import { ellipse, scale } from '../engine/geom.js'
import { part, M } from './mon.js'

export const J = {
  purple: '#7B4FA0',
  lilac: '#B79AD6',
  hooh: '#E2472B',
  aqua: '#4FB4DC',
  smoke: '#B8B2AE'
}

const N = { ink: 'night', lp: 0.75 }
const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.6), p: 1.15, register: 0 })

export function hooh(k, wing = (name, fn) => fn()) {
  const R = J.hooh
  const G = M.gold
  wing('far', () => {
    const w = [[-10, -14], [-70, -60], [-130, -120], [-156, -196], [-108, -164], [-88, -204], [-56, -150], [-30, -90], [20, -20]]
    part(k, w, C.deep, { ...N, w: 10 })
    part(k, scale(w, 0.8, 0.8, 10, -18), C.ivory, { w: 9, line: false })
    part(k, scale(w, 0.56, 0.56, 10, -18), '#B5341F', { w: 8, line: false })
  })
  for (const [a, b, c] of [[[-50, 4], [-130, -22], [-214, -4]], [[-50, 12], [-140, 26], [-226, 30]], [[-46, 20], [-120, 58], [-196, 78]]]) {
    k.wax([a, b, c], { color: G, w: 16, p: 1.15, hand: 0.8 })
    k.wax([a, b, c], { color: G, w: 12, p: 1.15, hand: 0.8 })
    k.wax([a, b, c], { color: C.butter, w: 4, p: 0.9, hand: 0.8 })
    k.pen([[a[0], a[1] - 8], [b[0], b[1] - 9], [c[0] - 6, c[1]], [b[0], b[1] + 9], [a[0], a[1] + 8]], { ink: 'night', w: 2.4, p: 0.6 })
  }
  k.wax([[14, 28], [24, 50], [40, 56]], { color: C.black, w: 6, p: 1.1 })
  k.wax([[-10, 30], [-4, 52], [12, 60]], { color: C.black, w: 6, p: 1.1 })
  part(k, [[-62, 2], [-34, -28], [26, -32], [64, -12], [54, 22], [4, 36], [-44, 24]], R, { ...N, w: 12 })
  part(k, [[34, -26], [66, -62], [90, -84], [112, -66], [88, -36], [62, 0]], R, { ...N, w: 10 })
  k.wax([[46, -30], [62, -18], [80, -24]], { color: C.deep, w: 7, p: 1.1 })
  for (const [x, h] of [[82, 44], [94, 52], [106, 40]]) part(k, [[x - 7, -84], [x - 12, -84 - h], [x + 7, -86]], G, { raw: true, w: 5, ...N })
  part(k, [[80, -76], [98, -92], [118, -82], [122, -64], [106, -54], [86, -58]], R, { ...N, w: 8 })
  part(k, [[116, -80], [140, -74], [156, -58], [138, -62], [118, -58]], G, { raw: true, w: 5, ...N })
  spot(k, 106, -74, 7, 6, C.black)
  k.dot(106, -74, 2.6, { tool: 'wax', color: C.scarlet, p: 1.15 })
  k.dot(104, -76, 1.6, { ink: 'white' })
  wing('near', () => {
    const w = [[-24, -10], [-66, -70], [-88, -150], [-70, -226], [-34, -186], [2, -236], [30, -186], [68, -216], [74, -140], [64, -70], [40, -14]]
    part(k, w, C.deep, { ...N, w: 11 })
    part(k, scale(w, 0.82, 0.82, 10, -18), C.ivory, { w: 10, line: false })
    part(k, scale(w, 0.6, 0.6, 10, -18), R, { w: 9, line: false })
    for (const [x, y] of [[-70, -226], [2, -236], [68, -216], [-34, -186], [30, -186]]) k.pen([[10 + (x - 10) * 0.3, -18 + (y + 18) * 0.3], [10 + (x - 10) * 0.92, -18 + (y + 18) * 0.92]], { ink: 'night', w: 2.2, p: 0.5 })
  })
}

const BODY = [[-72, -60], [-58, -86], [-28, -84], [0, -76], [26, -86], [46, -116], [68, -112], [64, -78], [54, -52], [34, -40], [6, -48], [-22, -46], [-46, -36], [-68, -42]]

function beast(k, color, o = {}) {
  const far = o.far ?? color
  const leg = (pts, c) => {
    for (const w of [13, 10]) k.wax(pts.slice(0, 2), { color: c, w, p: 1.15, hand: 0.4 })
    for (const w of [9, 7]) k.wax(pts.slice(1), { color: c === color ? o.shin ?? c : c, w, p: 1.15, hand: 0.4 })
    const [x, y] = pts[pts.length - 1]
    k.wax([[x - 4, y - 1], [x + 8, y]], { color: o.paw ?? c, w: 10, p: 1.15, hand: 0.3 })
  }
  leg([[-36, -44], [-54, -24], [-46, -2]], far)
  leg([[44, -52], [64, -38], [80, -22]], far)
  part(k, BODY, color, { ...N, w: 10 })
  if (o.belly) k.wax([[-40, -42], [-16, -48], [8, -50], [34, -44], [54, -58]], { color: o.belly, w: 7, p: 1.1 })
  part(k, ellipse(-46, -56, 22, 27, 14, 0.3), color, { raw: true, w: 9, ...N, lp: 0.5 })
  leg([[-42, -36], [-66, -22], [-74, -2]], color)
  leg([[36, -52], [42, -30], [62, -4]], color)
}

const HD = { x: 0, y: -9 }
const head = (k, color) => part(k, [[46, -108], [56, -136], [82, -142], [102, -126], [106, -104], [94, -88], [66, -86], [50, -94]], color, { ...N, w: 9 })
const puff = (k, list, color, light) => {
  for (const [x, y, r] of list) spot(k, x, y, r, r * 0.82, color)
  for (const [x, y, r] of list.filter((_, i) => i % 2 === 1)) k.wax([[x - r * 0.5, y - r * 0.3], [x, y - r * 0.6], [x + r * 0.5, y - r * 0.35]], { color: light, w: 6, p: 1 })
}

export function raikou(k) {
  const Y = M.pika
  const tail = [[-68, -64], [-82, -82], [-70, -94], [-84, -110]]
  k.wax(tail, { color: C.sky, w: 7, p: 1.15, hand: 0 })
  k.pen(tail, { ink: 'night', w: 2, p: 0.6, hand: 0 })
  part(k, [[-84, -124], [-76, -112], [-86, -102], [-93, -113]], C.sky, { raw: true, w: 4, ...N })
  beast(k, Y, { belly: C.ivory, far: '#D9B332', paw: C.ivory })
  for (const x of [-24, -8, 8, 24]) k.wax([[x, -70], [x + 6, -54]], { color: C.black, w: 4.5, p: 1.15 })
  k.wax([[-58, -62], [-50, -46]], { color: C.black, w: 4.5, p: 1.15 })
  puff(k, [[-50, -88, 15], [-26, -94, 18], [2, -90, 19], [28, -100, 17], [44, -114, 12]], J.purple, J.lilac)
  k.pen([[-66, -84], [-56, -104], [-40, -102], [-28, -114], [-10, -106], [4, -110], [18, -106], [30, -118], [44, -127], [56, -118]], { ink: 'night', w: 2.4, p: 0.6 })
  k.at(HD, () => {
  head(k, Y)
  part(k, [[58, -132], [68, -162], [84, -138]], C.black, { raw: true, w: 5, ...N })
  spot(k, 94, -100, 12, 8, C.ivory)
  for (const f of [[[88, -94], [90, -66]], [[99, -96], [103, -70]]]) {
    k.wax(f, { color: C.ivory, w: 6, p: 1.15, hand: 0 })
    k.pen(f.map(([x, y]) => [x + 3.5, y]), { ink: 'night', w: 1.8, p: 0.6, hand: 0 })
  }
  k.wax([[84, -112], [104, -118]], { color: C.sky, w: 4.5, p: 1.1 })
  k.wax([[84, -118], [104, -110]], { color: C.sky, w: 4.5, p: 1.1 })
  spot(k, 76, -120, 4, 4, C.scarlet)
  })
}

export function entei(k) {
  const B = C.umber
  beast(k, B, { far: C.bark, paw: C.ivory, shin: '#B98248' })
  for (const [x, y] of [[-70, -12], [58, -14], [-50, -12], [76, -30]]) k.wax([[x - 6, y], [x + 6, y - 2]], { color: C.black, w: 4.5, p: 1.1 })
  puff(k, [[-74, -90, 11], [-58, -82, 15], [-38, -96, 19], [-24, -118, 12], [-10, -100, 22], [16, -100, 19], [36, -112, 14]], J.smoke, C.ivory)
  k.pen([[-80, -76], [-88, -96], [-66, -100], [-50, -114], [-36, -118], [-26, -134], [-8, -124], [14, -122], [30, -128], [46, -122]], { ink: 'night', w: 2.4, p: 0.6 })
  k.wax([[58, -94], [42, -78], [58, -72]], { color: C.stone, w: 8, p: 1.1 })
  k.at(HD, () => {
  head(k, B)
  part(k, [[62, -134], [94, -130], [107, -106], [90, -94], [70, -108]], C.scarlet, { raw: true, w: 6, ...N })
  part(k, [[54, -132], [56, -170], [68, -142], [80, -172], [90, -134]], M.gold, { raw: true, w: 5, ...N })
  spot(k, 94, -94, 9, 6, C.ivory)
  k.dot(82, -116, 3.2, { ink: 'white' })
  })
}

export function suicune(k) {
  const B = J.aqua
  for (const pts of [[[-66, -68], [-88, -90], [-78, -120], [-50, -138], [-24, -130]], [[-64, -56], [-86, -58], [-90, -40], [-78, -28]]]) {
    k.wax(pts, { color: C.ivory, w: 9, p: 1.15, hand: 0.8 })
    k.wax(pts, { color: C.ivory, w: 6, p: 1.15, hand: 0.8 })
    k.pen(pts.map(([x, y]) => [x, y - 6]), { ink: 'night', w: 2, p: 0.5 })
  }
  beast(k, B, { belly: C.ivory, far: C.dusk, paw: C.ivory })
  for (const [x, y] of [[-22, -64], [2, -62], [26, -66], [-46, -58]]) part(k, [[x, y - 7], [x + 6, y], [x, y + 7], [x - 6, y]], C.ivory, { raw: true, w: 4, line: false })
  part(k, [[58, -116], [30, -128], [-14, -122], [-52, -112], [-74, -98], [-52, -96], [-28, -88], [6, -82], [38, -90]], J.purple, { ...N, w: 9 })
  k.wax([[36, -112], [-8, -110], [-48, -104]], { color: J.lilac, w: 5, p: 0.9 })
  k.at(HD, () => {
  head(k, B)
  spot(k, 94, -98, 10, 7, C.ivory)
  part(k, [[58, -134], [50, -166], [66, -188], [90, -176], [98, -150], [84, -132]], '#3E7FC0', { raw: true, w: 6, ink: 'white', lp: 0.9 })
  k.pen([[66, -186], [74, -158], [62, -136]], { ink: 'white', w: 2.2, p: 0.9 })
  spot(k, 80, -118, 4, 4, C.scarlet)
  })
}
