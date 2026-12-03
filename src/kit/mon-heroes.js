import { C } from './palette.js'
import { ellipse } from '../engine/geom.js'
import { part } from './mon.js'

export const H = {
  luc: '#3F7CC8',
  fur: '#EAD9A0',
  gren: '#2F4F8E',
  grenL: '#7FAEE0',
  tongue: '#F08AA8',
  chomp: '#434FA0',
  chompD: '#333C7C',
  gard: '#58B46C',
  mimi: '#EBD582',
  aura: '#59C8F2',
  auraD: '#2F6FD0'
}

const W = { ink: 'white', lp: 0.55 }
const N = { ink: 'night', lp: 0.75 }
const self = (name, fn) => fn()
const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.7), p: 1.15, register: 0 })
const limb = (k, pts, color, w, ink) => {
  k.wax(pts, { color, w, p: 1.15, hand: 0.4 })
  k.wax(pts, { color, w: w * 0.7, p: 1.15, hand: 0.4 })
  if (ink) k.pen(pts.map(([x, y]) => [x + w * 0.5, y - w * 0.2]), { ink, w: 2.2, p: 0.5 })
}
const tri = (k, pts, o = N) => part(k, pts, C.ivory, { raw: true, w: 4, ...o })

export function lucario(k, bind = self) {
  const B = H.luc
  const K = C.black
  part(k, [[-18, -96], [-58, -106], [-88, -76], [-64, -60], [-24, -74]], B, { w: 8, ...W })
  for (const s of [-1, 1]) {
    limb(k, [[s * 26, -62], [s * 30, -10]], K, 15, 'white')
    k.wax([[s * 22, -4], [s * 48, -4]], { color: K, w: 11, p: 1.15, hand: 0.3 })
    part(k, [[s * 4, -108], [s * 38, -112], [s * 46, -76], [s * 32, -56], [s * 10, -64]], B, { w: 9, ...W })
  }
  part(k, [[-30, -166], [30, -166], [36, -126], [26, -98], [-26, -98], [-36, -126]], H.fur, { w: 10, tint: C.butter, tp: 0.4, cover: 0.5, ...N })
  tri(k, [[-8, -148], [0, -124], [8, -148]])
  bind('arms', () => {
    for (const s of [-1, 1]) {
      limb(k, [[s * 30, -158], [s * 62, -200], [s * 48, -262]], B, 15, 'white')
      spot(k, s * 46, -272, 13, 12, K)
      tri(k, [[s * 56, -268], [s * 76, -280], [s * 58, -252]])
    }
  })
  bind('head', () => k.at({ x: 0, y: 44, s: 1.24 }, () => {
    for (const s of [-1, 1]) {
      for (const j of [0, 1]) part(k, [[s * 20, -198 + j * 6], [s * (46 + j * 2), -188 + j * 18], [s * 40, -158 + j * 16], [s * 26, -178 + j * 12]], K, { raw: true, w: 5, ...W })
      part(k, [[s * 8, -214], [s * 24, -254], [s * 28, -204]], B, { raw: true, w: 6, ...W })
    }
    part(k, [[-26, -204], [-22, -180], [0, -168], [22, -180], [26, -204], [14, -220], [-14, -220]], B, { w: 8, ...W })
    part(k, [[-28, -208], [28, -208], [22, -193], [0, -189], [-22, -193]], K, { raw: true, w: 5, line: false })
    part(k, [[-8, -190], [8, -190], [5, -172], [-5, -172]], B, { raw: true, w: 4, line: false })
    k.pen([[-8, -186], [-5, -171], [5, -171], [8, -186]], { ink: 'white', w: 2, p: 0.5 })
    spot(k, 0, -174, 3.4, 2.6, C.black)
    for (const s of [-1, 1]) spot(k, s * 12, -200, 5, 4, C.scarlet)
  }))
}

export function greninja(k, bind = self) {
  const B = H.gren
  bind('scarf', () => {
    const t = [[20, -34], [-18, -48], [-48, -32], [-72, -46]]
    limb(k, t, H.tongue, 14)
    k.pen(t.map(([x, y]) => [x, y - 9]), { ink: 'night', w: 2, p: 0.6 })
    k.pen(t.map(([x, y]) => [x, y + 9]), { ink: 'night', w: 2, p: 0.6 })
  })
  limb(k, [[-10, -22], [-26, -62], [-10, -94]], B, 14, 'white')
  spot(k, -8, -98, 10, 9, H.grenL)
  limb(k, [[-12, 12], [-50, 30], [-26, 62]], B, 18, 'white')
  limb(k, [[8, 16], [44, 34], [32, 66]], B, 18, 'white')
  for (const [x, y] of [[-26, 62], [32, 66]]) k.wax([[x - 6, y + 3], [x + 28, y + 7]], { color: H.grenL, w: 11, p: 1.15, hand: 0.3 })
  for (const [x, y] of [[-50, 30], [44, 34]]) spot(k, x, y, 7, 7, C.ivory)
  part(k, [[-28, -28], [10, -40], [32, -16], [28, 16], [-4, 30], [-32, 14]], B, { w: 10, ...W })
  k.scribble([[2, -22], [26, -12], [22, 12], [-2, 20]], { color: H.fur, w: 7, p: 1.15, angle: 30, register: 0 })
  part(k, [[34, -64], [44, -98], [58, -62]], H.grenL, { raw: true, w: 5, ...W })
  part(k, [[6, -42], [28, -68], [60, -64], [78, -42], [60, -22], [26, -20]], B, { w: 9, ...W })
  part(k, [[32, -34], [74, -42], [60, -22], [32, -20]], H.fur, { raw: true, w: 5, line: false })
  spot(k, 52, -50, 7, 6, C.ivory)
  k.dot(53, -50, 2.8, { tool: 'wax', color: C.scarlet, p: 1.15 })
  limb(k, [[22, -16], [52, -6], [70, 14]], B, 14, 'white')
  spot(k, 72, 18, 10, 9, H.grenL)
  bind('star', () => {
    const cx = -6
    const cy = -126
    const pts = []
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2
      const r = i % 2 ? 10 : 34
      pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r])
    }
    part(k, pts, H.aura, { raw: true, w: 6, ink: 'white', lp: 0.9 })
    spot(k, cx, cy, 7, 7, C.ivory)
  })
}

export function garchomp(k, bind = self) {
  const B = H.chomp
  part(k, [[-28, -72], [-80, -52], [-122, -18], [-130, -34], [-92, -72], [-40, -102]], B, { w: 9, ...W })
  part(k, [[-100, -54], [-116, -84], [-86, -66]], B, { raw: true, w: 5, ...W })
  part(k, [[-22, -152], [-68, -216], [-54, -172], [-46, -146], [-36, -120]], B, { raw: true, w: 7, ...W })
  part(k, [[14, -70], [40, -66], [44, -22], [54, 0], [18, 0], [22, -24]], H.chompD, { raw: true, w: 8, ...W })
  part(k, [[-34, -150], [-10, -178], [24, -172], [40, -130], [36, -80], [10, -56], [-28, -64], [-42, -110]], B, { w: 12, ...W })
  part(k, [[8, -152], [34, -142], [38, -100], [28, -70], [6, -62], [14, -104]], C.scarlet, { w: 8, ink: 'night', lp: 0.6 })
  k.wax([[2, -68], [18, -56], [36, -74]], { color: C.marigold, w: 6, p: 1.15 })
  part(k, [[-32, -76], [4, -72], [6, -24], [18, 0], [-26, 0], [-18, -26]], B, { raw: true, w: 9, ...W })
  for (const x of [-24, -10, 4]) tri(k, [[x, 0], [x + 6, -14], [x + 13, 0]])
  for (const x of [22, 36]) tri(k, [[x, 0], [x + 6, -12], [x + 13, 0]])
  tri(k, [[-30, -62], [-50, -54], [-30, -46]])
  bind('head', () => k.at({ x: -3, y: 32, s: 1.18 }, () => {
    part(k, [[-2, -172], [26, -168], [46, -196], [20, -212]], B, { raw: true, w: 8, ...W })
    part(k, [[22, -228], [-6, -250], [-12, -226], [14, -210]], B, { w: 7, ...W })
    part(k, [[50, -196], [102, -202], [86, -182], [54, -182]], C.scarlet, { raw: true, w: 6, ink: 'night', lp: 0.6 })
    part(k, [[14, -216], [40, -236], [86, -226], [110, -206], [84, -192], [44, -192]], B, { w: 9, ...W })
    k.pen([[60, -193], [66, -186], [72, -193], [78, -186], [84, -193], [90, -187], [96, -194]], { ink: 'white', w: 2.2, p: 0.9, hand: 0.2 })
    part(k, [[92, -222], [108, -212], [98, -202], [86, -210]], C.marigold, { raw: true, w: 4, line: false })
    spot(k, 64, -214, 6, 5, C.butter)
    k.pen([[62, -217], [66, -211]], { ink: 'night', w: 2.6, p: 0.9, hand: 0 })
    spot(k, 34, -204, 10, 8, H.chompD)
  }))
  bind('arm', () => {
    limb(k, [[12, -130], [50, -106], [78, -118]], B, 14, 'white')
    part(k, [[62, -124], [106, -162], [102, -108], [80, -66], [84, -102]], B, { raw: true, w: 7, ...W })
    tri(k, [[80, -122], [108, -112], [84, -104]])
    tri(k, [[46, -100], [38, -84], [56, -96]])
  })
}

export function gardevoir(k) {
  const G = H.gard
  const Wt = '#F8F4EC'
  part(k, [[-8, -112], [10, -112], [30, -52], [46, 0], [12, -8], [-14, 2], [-42, -4], [-22, -58]], Wt, { w: 10, tint: C.mist, tp: 0.4, cover: 0.4, ...N })
  k.pen([[-4, -100], [-10, -50], [-20, -4]], { ink: 'night', w: 2, p: 0.4 })
  limb(k, [[-6, -146], [-26, -118], [-16, -94]], G, 8, 'night')
  part(k, [[-8, -140], [-28, -132], [-8, -124]], C.scarlet, { raw: true, w: 4, ...N })
  part(k, [[-10, -152], [9, -152], [11, -108], [-9, -108]], G, { raw: true, w: 7, ...N })
  part(k, [[4, -142], [32, -133], [4, -122]], C.scarlet, { raw: true, w: 5, ...N })
  limb(k, [[4, -146], [30, -120], [54, -138]], G, 8, 'night')
  part(k, ellipse(4, -170, 15, 17, 14), Wt, { raw: true, w: 7, ...N })
  part(k, [[-10, -170], [-36, -178], [-12, -158]], Wt, { raw: true, w: 4, ...N })
  part(k, [[-18, -160], [-16, -190], [6, -200], [26, -188], [28, -166], [18, -180], [2, -184], [-6, -168], [-10, -150]], G, { w: 7, ...N })
  spot(k, 11, -170, 3, 3.6, C.scarlet)
}

export function mimikyu(k, bind = self) {
  const Y = H.mimi
  const zig = [[-22, -14], [-44, -22], [-38, -40], [-60, -52]]
  k.wax(zig, { color: C.umber, w: 7, p: 1.15, hand: 0 })
  k.pen(zig.map(([x, y]) => [x, y - 5]), { ink: 'night', w: 2, p: 0.6, hand: 0 })
  k.scribble(ellipse(0, -1, 30, 5, 10), { color: C.black, w: 5, p: 1.1, register: 0 })
  part(k, [[-26, -38], [-36, 0], [-24, -8], [-13, 2], [-2, -8], [10, 2], [20, -8], [34, 0], [24, -38]], Y, { raw: true, w: 9, tint: C.sand, tp: 0.4, cover: 0.5, ...N })
  bind('ear', () => {
    part(k, [[8, -74], [28, -104], [48, -92], [32, -88], [22, -64]], Y, { raw: true, w: 6, ...N })
    part(k, [[28, -104], [48, -92], [36, -90]], C.black, { raw: true, w: 4, line: false })
  })
  part(k, [[-20, -66], [-30, -108], [-4, -74]], Y, { raw: true, w: 6, ...N })
  part(k, [[-27, -94], [-30, -108], [-18, -92]], C.black, { raw: true, w: 4, line: false })
  part(k, ellipse(0, -54, 27, 24, 16), Y, { raw: true, w: 9, ...N })
  for (const s of [-1, 1]) {
    k.pen([[s * 14, -62], [s * 6, -58], [s * 14, -54], [s * 6, -52], [s * 13, -60], [s * 8, -64]], { ink: 'night', w: 2.8, p: 0.95, hand: 0.8 })
    k.ellipse(s * 20, -46, 5, 4, { tool: 'wax', color: C.tangerine, w: 3, p: 1.1, n: 10 })
  }
  k.pen([[-13, -44], [-7, -39], [-2, -45], [4, -39], [9, -45], [13, -40]], { ink: 'night', w: 2.6, p: 0.9, hand: 0.6 })
  for (const s of [-1, 1]) spot(k, s * 6, -22, 3, 3.6, C.black)
}
