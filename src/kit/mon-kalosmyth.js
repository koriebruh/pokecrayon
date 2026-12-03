import { C } from './palette.js'
import { ellipse, arc } from '../engine/geom.js'
import { part, M } from './mon.js'

export const K = {
  pink: '#F29AC0',
  hot: '#D9508F',
  pale: '#FBDCE8',
  dim: '#8A4A80',
  rock: '#9A98A6',
  rockD: '#5F5D6C',
  head: '#D4D1DC',
  imp: '#E3A6C6',
  impD: '#8A8794',
  hair: '#C8518F',
  maroon: '#9B3B2C',
  maroonD: '#6E2A22',
  water: '#4FA3D8'
}

const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.7), p: 1.15, register: 0 })

export function gem(k, x, y, r, color = K.pink) {
  part(k, [[x, y - r * 1.3], [x + r, y - r * 0.25], [x, y + r * 1.15], [x - r, y - r * 0.25]], color, { raw: true, w: Math.max(3, r * 0.45), ink: 'white', lp: 0.6, lw: 2 })
  k.wax([[x - r * 0.45, y - r * 0.3], [x - r * 0.1, y - r * 0.9]], { color: K.pale, w: Math.max(2.4, r * 0.3), p: 1.1, hand: 0.2 })
  k.pen([[x - r, y - r * 0.25], [x + r, y - r * 0.25]], { ink: 'white', w: 1.8, p: 0.5, hand: 0.2 })
}

export function diancie(k) {
  const o = { ink: 'white', lp: 0.55 }
  part(k, [[-40, -106], [40, -106], [54, -62], [28, -18], [0, 0], [-28, -18], [-54, -62]], K.rock, { raw: true, w: 9, tint: K.rockD, tp: 0.6, cover: 0.6, ...o })
  k.pen([[-40, -100], [-10, -60], [-28, -18]], { ink: 'night', w: 2, p: 0.5 })
  k.pen([[40, -100], [14, -50], [0, 0]], { ink: 'night', w: 2, p: 0.5 })
  for (const [x, y, r] of [[-26, -74, 13], [22, -54, 12], [-2, -24, 11], [30, -88, 8]]) gem(k, x, y, r)
  for (const s of [-1, 1]) {
    k.wax([[s * 14, -168], [s * 42, -150], [s * 52, -126]], { color: C.ivory, w: 7, p: 1.15, hand: 0.4 })
    k.pen([[s * 16, -174], [s * 46, -154], [s * 57, -126]], { ink: 'white', w: 2, p: 0.5 })
  }
  part(k, [[-12, -180], [12, -180], [30, -142], [62, -100], [32, -92], [0, -100], [-32, -92], [-62, -100], [-30, -142]], C.ivory, { w: 8, ...o })
  k.wax([[-40, -104], [0, -110], [40, -104]], { color: C.mist, w: 5, p: 0.8, hand: 0.4 })
  gem(k, 0, -160, 8, M.gold)
  for (const s of [-1, 1]) part(k, [[s * 14, -220], [s * 38, -212], [s * 46, -180], [s * 34, -160], [s * 20, -176]], C.ivory, { raw: true, w: 6, ...o })
  part(k, ellipse(0, -198, 26, 24, 16), K.head, { raw: true, w: 8, ...o })
  for (const s of [-1, 1]) {
    spot(k, s * 11, -196, 4.5, 5.5, C.scarlet)
    k.dot(s * 11 - 1.5, -198, 1.6, { ink: 'white' })
    gem(k, s * 30, -232, 11)
  }
  k.pen([[-4, -184], [0, -182], [4, -184]], { ink: 'night', w: 2, p: 0.7 })
  gem(k, 0, -246, 22)
  gem(k, 0, -214, 7, K.hot)
}

export function hoopa(k, bind = (n, fn) => fn()) {
  const o = { ink: 'white', lp: 0.55 }
  part(k, [[-20, 10], [20, 10], [16, 40], [4, 72], [-8, 44]], K.imp, { w: 7, ...o })
  k.wax([[-4, 40], [4, 64]], { color: K.hair, w: 4, p: 1, hand: 0.3 })
  part(k, ellipse(0, 2, 25, 23, 16), K.imp, { raw: true, w: 8, ...o })
  k.ellipse(0, 6, 11, 11, { tool: 'wax', color: M.gold, w: 5, p: 1.15 })
  spot(k, 0, 6, 6, 6, C.black)
  for (const s of [-1, 1]) {
    part(k, [[s * 18, -52], [s * 50, -60], [s * 70, -92], [s * 64, -104], [s * 44, -78], [s * 20, -66]], K.impD, { w: 6, ...o })
    k.ellipse(s * 46, -70, 6, 10, { tool: 'wax', color: M.gold, w: 4, p: 1.15, rot: s * 0.5 })
  }
  part(k, [[-8, -66], [-2, -108], [12, -96], [20, -106], [10, -64]], K.hair, { w: 5, ...o })
  part(k, ellipse(0, -42, 31, 26, 18), K.imp, { raw: true, w: 9, ...o })
  for (const s of [-1, 1]) {
    spot(k, s * 12, -44, 8, 6.5, C.butter)
    spot(k, s * 12, -44, 4, 4.5, C.leaf)
    k.dot(s * 12, -44, 1.8, { ink: 'night' })
  }
  spot(k, 0, -58, 3.5, 3.5, K.hair)
  k.pen([[-11, -30], [-4, -25], [4, -25], [11, -30]], { ink: 'night', w: 2.2, p: 0.8 })
  for (const s of [-1, 1]) {
    bind(s < 0 ? 'hl' : 'hr', () => {
      part(k, [[s * 44, -8], [s * 56, -30], [s * 70, -34], [s * 76, -18], [s * 62, 2]], K.impD, { w: 6, ...o })
      k.ellipse(s * 50, -8, 5, 11, { tool: 'wax', color: M.gold, w: 4.5, p: 1.15, rot: s * 0.9 })
    })
  }
}

export function volcanion(k) {
  const o = { ink: 'white', lp: 0.5 }
  const R = K.maroon
  const cy = -228
  const g = 0.5
  // two arms leave the back and close into the ring; the seam is at the top
  for (const s of [-1, 1]) {
    const arm = [[s * 54, -126], [s * 48, -158], ...arc(0, cy, 64, Math.PI / 2 - s * g, Math.PI / 2 - s * Math.PI, 18)]
    k.wax(arm, { color: R, w: 30, p: 1.15, hand: 0.4 })
    k.wax(arm, { color: R, w: 24, p: 1.15, hand: 0.7 })
    k.wax(arc(0, cy, 53, Math.PI / 2 - s * (g + 0.1), Math.PI / 2 - s * (Math.PI - 0.12), 16), { color: K.water, w: 8, p: 1.15, hand: 0.3 })
    k.pen([[s * 70, -128], [s * 64, -160], ...arc(0, cy, 80, Math.PI / 2 - s * (g + 0.12), Math.PI / 2 - s * (Math.PI - 0.1), 18)], { ink: 'white', w: 2.2, p: 0.5 })
    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 2 - s * (g + 0.35 + i * 0.62)
      spot(k, Math.cos(a) * 68, cy + Math.sin(a) * 68, 5.5, 5.5, C.marigold)
    }
    part(k, [[s * 3, cy - 52], [s * 22, cy - 84], [s * 34, cy - 66], [s * 20, cy - 46]], K.water, { raw: true, w: 5, ...o })
  }
  k.pen([[0, cy - 80], [0, cy - 50]], { ink: 'white', w: 2.4, p: 0.8 })
  const leg = (x, color) => {
    part(k, [[x - 20, -70], [x + 20, -70], [x + 22, -18], [x + 26, 0], [x - 26, 0], [x - 22, -18]], color, { raw: true, w: 8, ...o })
    part(k, [[x - 26, 0], [x - 24, -16], [x + 24, -16], [x + 26, 0]], K.water, { raw: true, w: 5, ...o })
  }
  leg(-44, K.maroonD)
  leg(74, K.maroonD)
  part(k, [[-100, -120], [-56, -150], [40, -150], [92, -120], [104, -68], [60, -40], [-56, -40], [-106, -70]], R, { w: 13, ...o })
  k.wax([[-80, -52], [-20, -44], [66, -50]], { color: K.maroonD, w: 8, p: 1, hand: 0.4 })
  for (const [x, y] of [[-8, -98], [48, -92]]) k.wax([[x - 14, y + 12], [x, y - 10], [x + 14, y + 12]], { color: C.marigold, w: 5.5, p: 1.1, hand: 0.3 })
  leg(-80, R)
  leg(44, R)
  part(k, [[-84, -146], [-124, -158], [-160, -146], [-176, -118], [-176, -86], [-160, -66], [-118, -60], [-86, -76]], R, { w: 11, ...o })
  for (const [x, y] of [[-104, -126], [-100, -100], [-110, -76]]) k.wax([[-164, -98], [x, y]], { color: C.marigold, w: 5.5, p: 1.15, hand: 0.2 })
  spot(k, -170, -98, 5, 4.5, C.black)
  spot(k, -136, -130, 12, 10, C.ivory)
  spot(k, -138, -130, 7, 7, K.water)
  k.dot(-139, -130, 2.6, { ink: 'night' })
  k.pen([[-176, -80], [-156, -72], [-134, -74]], { ink: 'night', w: 2.4, p: 0.85 })
}
