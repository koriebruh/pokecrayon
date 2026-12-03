import { C } from './palette.js'
import { TAU } from '../engine/rng.js'
import { ellipse, arc } from '../engine/geom.js'
import { part } from './mon.js'

export const Y = {
  silver: '#D3D7DE',
  steel: '#8E96A4',
  iron: '#666C7C',
  navy: '#333C5C',
  talon: '#6F8A5A',
  pink: '#E8688C',
  blush: '#F4A6BC',
  shadow: '#4F4D59',
  scarf: '#8C8A98',
  flame: '#7FE06A',
  cat: '#F6C83A',
  paw: '#2A2F4A',
  bolt: '#4FC3F0',
  nut: '#E3A92C',
  nutD: '#A9781A',
  metal: '#BFC5CF',
  gold: '#E9B93A'
}

const N = { ink: 'night', lp: 0.75, lw: 2.1 }
const W = { ink: 'white', lp: 0.55, lw: 2.1 }
const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.7), p: 1.15, register: 0 })
const limb = (k, pts, color, w, ink) => {
  k.wax(pts, { color, w, p: 1.15, hand: 0.4 })
  k.wax(pts, { color, w: w * 0.7, p: 1.15, hand: 0.4 })
  if (ink) k.pen(pts.map(([x, y]) => [x + w * 0.5, y - w * 0.2]), { ink, w: 2.2, p: 0.5 })
}
export const hex = (x, y, r, rot = 0) => Array.from({ length: 6 }, (_, i) => [x + Math.cos(rot + (i * TAU) / 6) * r, y + Math.sin(rot + (i * TAU) / 6) * r])

function nut(k, x, y, r, rot, hole = true) {
  part(k, hex(x, y, r, rot), Y.nut, { raw: true, w: Math.max(4, r * 0.3), ...N })
  k.wax(arc(x, y, r * 0.72, rot + 3.5, rot + 5.2, 6), { color: C.butter, w: Math.max(3, r * 0.16), p: 0.9, hand: 0.3 })
  if (hole) spot(k, x, y, r * 0.42, r * 0.42, C.black)
}

function chimera(k) {
  k.wax([[-108, -118], [-124, -150], [-112, -184]], { color: Y.iron, w: 8, p: 1.15 })
  part(k, [[-112, -180], [-150, -236], [-104, -262], [-58, -244], [-92, -214]], '#4C6E96', { raw: true, w: 7, tint: Y.steel, tp: 0.35, ...N })
  for (const [x, y] of [[-142, -232], [-106, -254], [-68, -242]]) k.pen([[-110, -186], [x, y]], { ink: 'night', w: 2, p: 0.5 })
  part(k, [[-92, -96], [-60, -96], [-58, -40], [-48, 0], [-84, 0], [-80, -40]], '#262C44', { raw: true, w: 7, ...N })
  part(k, [[44, -100], [68, -100], [64, -40], [78, 0], [50, 0], [50, -40]], '#566C46', { raw: true, w: 6, ...N })
  part(k, [[-116, -128], [-50, -150], [40, -144], [72, -116], [60, -84], [10, -70], [-70, -72], [-120, -94]], Y.iron, { w: 12, ...N })
  part(k, [[-120, -112], [-74, -114], [-62, -62], [-78, -36], [-64, 0], [-108, 0], [-100, -34], [-122, -66]], Y.navy, { w: 8, ...N })
  part(k, [[12, -100], [42, -100], [38, -40], [36, -10], [56, 0], [8, 0], [18, -40]], Y.talon, { raw: true, w: 7, ...N })
  for (let i = 0; i < 3; i++) part(k, [[12 + i * 14, -8], [22 + i * 14, 2], [10 + i * 14, 2]], C.ivory, { raw: true, w: 3, ...N })
  const ruff = []
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * TAU
    const r = i % 2 ? 30 : 48
    ruff.push([60 + Math.cos(a) * r, -124 + Math.sin(a) * r * 0.95])
  }
  part(k, ruff, C.ivory, { raw: true, w: 9, ...N })
}

export function silvally(k) {
  chimera(k)
  part(k, [[84, -214], [50, -304], [92, -264], [102, -316], [124, -262], [152, -288], [138, -212]], Y.steel, { raw: true, w: 7, tint: Y.silver, tp: 0.5, ...N })
  part(k, [[84, -196], [36, -210], [80, -174]], Y.silver, { raw: true, w: 5, ...N })
  part(k, [[62, -150], [78, -206], [108, -224], [146, -208], [188, -178], [150, -164], [112, -156], [92, -138]], Y.silver, { w: 9, tint: C.ivory, tp: 0.4, ...N })
  part(k, [[150, -202], [190, -178], [152, -166]], Y.steel, { raw: true, w: 5, ...N })
  spot(k, 122, -194, 7.5, 6.5, C.ivory)
  k.dot(124, -194, 3, { ink: 'night' })
  k.pen([[108, -204], [136, -200]], { ink: 'night', w: 2.6, p: 0.85 })
  k.pen([[112, -168], [150, -172]], { ink: 'night', w: 2.2, p: 0.7 })
}

export function typeNull(k) {
  const H = '#96826E'
  const D = '#4E423C'
  chimera(k)
  part(k, [[126, -232], [122, -262], [82, -280], [88, -314], [132, -330], [176, -318], [192, -284], [152, -264], [148, -232]], Y.iron, { raw: true, w: 7, ...N })
  k.wax([[86, -300], [94, -316], [132, -326], [174, -314], [186, -292]], { color: C.ivory, w: 5, p: 1, hand: 0.3 })
  part(k, [[62, -144], [62, -206], [92, -238], [150, -238], [198, -208], [208, -168], [180, -140], [124, -128], [84, -128]], H, { raw: true, w: 11, ...N })
  k.wax([[66, -140], [120, -132], [178, -144], [204, -168]], { color: D, w: 10, p: 1.15, hand: 0.3 })
  k.wax([[70, -204], [96, -230], [146, -230]], { color: '#C2B19C', w: 6, p: 0.9, hand: 0.3 })
  k.pen([[112, -236], [106, -180], [118, -134]], { ink: 'night', w: 2.4, p: 0.7 })
  k.pen([[106, -180], [62, -176]], { ink: 'night', w: 2.2, p: 0.6 })
  k.wax([[130, -200], [196, -190]], { color: D, w: 15, p: 1.15, hand: 0.2 })
  k.wax([[142, -198], [186, -191]], { color: C.black, w: 7, p: 1.15, hand: 0.2 })
  k.wax([[160, -195], [172, -193]], { color: Y.flame, w: 4, p: 1.15, hand: 0 })
  for (const [x, y] of [[78, -192], [78, -160], [94, -214], [136, -150], [166, -158]]) spot(k, x, y, 3.4, 3.4, D)
}

export function magearna(k) {
  const top = arc(0, -72, 62, Math.PI, TAU, 20)
  const bot = arc(0, -72, 62, 0, Math.PI, 20)
  for (const s of [-1, 1]) spot(k, s * 20, -4, 12, 6, Y.gold)
  part(k, bot, Y.silver, { raw: true, w: 12, tint: C.ivory, tp: 0.5, ...N })
  part(k, top, Y.pink, { raw: true, w: 12, tint: C.scarlet, tp: 0.35, cover: 0.5, ...N })
  k.wax(arc(0, -72, 44, 3.6, 4.6, 6), { color: Y.blush, w: 8, p: 0.9 })
  k.wax([[-62, -72], [62, -72]], { color: Y.gold, w: 11, p: 1.15, hand: 0.3 })
  k.pen([[-62, -79], [62, -79]], { ink: 'night', w: 2, p: 0.6 })
  k.pen([[-62, -65], [62, -65]], { ink: 'night', w: 2, p: 0.6 })
  spot(k, 0, -72, 12, 12, Y.gold)
  k.ellipse(0, -72, 12, 12, { ink: 'night', w: 2, p: 0.7 })
  for (const s of [-1, 1]) {
    limb(k, [[s * 20, -160], [s * 50, -140], [s * 66, -112]], Y.silver, 9, 'night')
    k.wax([[s * 58, -126], [s * 64, -116]], { color: Y.gold, w: 12, p: 1.15, hand: 0.2 })
    spot(k, s * 70, -104, 9, 9, Y.pink)
  }
  part(k, [[-22, -130], [22, -130], [16, -172], [-16, -172]], Y.silver, { raw: true, w: 8, ...N })
  part(k, [[-34, -160], [0, -150], [34, -160], [28, -176], [-28, -176]], Y.gold, { w: 6, ...N })
  spot(k, 0, -144, 11, 11, Y.bolt)
  spot(k, 0, -144, 6.5, 6.5, Y.pink)
  k.ellipse(0, -144, 11, 11, { ink: 'night', w: 2, p: 0.7 })
  for (const s of [-1, 1]) {
    part(k, [[s * 22, -232], [s * 60, -246], [s * 80, -196], [s * 70, -150], [s * 54, -160], [s * 52, -200]], Y.gold, { w: 7, ...N })
    spot(k, s * 66, -160, 9, 11, Y.pink)
    k.pen([[s * 36, -230], [s * 62, -222], [s * 66, -186]], { ink: 'night', w: 2, p: 0.5 })
  }
  part(k, ellipse(0, -208, 34, 32, 18), Y.silver, { raw: true, w: 10, tint: C.ivory, tp: 0.5, ...N })
  part(k, [[-16, -236], [0, -262], [16, -236], [0, -228]], Y.gold, { raw: true, w: 5, ...N })
  for (const s of [-1, 1]) {
    spot(k, s * 14, -206, 7, 8, Y.pink)
    k.dot(s * 14, -206, 2.6, { ink: 'night' })
    k.pen([[s * 6, -216], [s * 22, -218]], { color: Y.nutD, body: 0.9, w: 2.4, p: 0.9 })
  }
  k.pen([[-5, -192], [0, -189], [5, -192]], { ink: 'night', w: 2, p: 0.7 })
}

export function marshadow(k) {
  const D = Y.shadow
  for (const s of [-1, 1]) spot(k, s * 14, -5, 13, 7, D)
  part(k, [[-22, -72], [22, -72], [30, -24], [16, -2], [-16, -2], [-30, -24]], D, { w: 8, ...W })
  limb(k, [[-22, -62], [-46, -50], [-40, -78]], D, 11, 'white')
  limb(k, [[22, -62], [50, -66], [62, -88]], D, 11, 'white')
  spot(k, -40, -84, 10, 10, Y.scarf)
  spot(k, 64, -94, 10, 10, Y.scarf)
  for (const [x0, x1, x2, h] of [[-26, -30, -8, 40], [-8, 2, 12, 56], [10, 28, 26, 38]]) {
    part(k, [[x0, -128], [x1, -128 - h], [x2, -128]], D, { raw: true, w: 5, ...W })
    part(k, [[(x0 + x1) / 2, -128 - h * 0.5], [x1, -128 - h], [(x2 + x1) / 2, -128 - h * 0.5]], Y.flame, { raw: true, w: 4, line: false })
  }
  part(k, ellipse(0, -104, 36, 32, 18), D, { raw: true, w: 10, ...W })
  part(k, [[-32, -78], [0, -68], [32, -78], [26, -62], [0, -56], [-26, -62]], Y.scarf, { w: 6, ...W })
  for (const s of [-1, 1]) {
    spot(k, s * 15, -104, 10, 9, C.marigold)
    spot(k, s * 15, -104, 5, 5, C.scarlet)
    k.dot(s * 13, -107, 2, { ink: 'white' })
    k.pen([[s * 4, -114], [s * 26, -118]], { ink: 'white', w: 2.2, p: 0.6 })
  }
}

export function zeraora(k) {
  const F = Y.cat
  const P = Y.paw
  limb(k, [[-20, -76], [-64, -70], [-96, -104], [-84, -140]], F, 11, 'night')
  part(k, [[-92, -138], [-74, -176], [-66, -150], [-48, -160], [-70, -122]], Y.bolt, { raw: true, w: 5, ...N })
  limb(k, [[-12, -80], [-36, -44]], F, 20, 'night')
  limb(k, [[-36, -44], [-50, -6]], P, 15, 'white')
  k.wax([[-58, -4], [-28, -4]], { color: P, w: 11, p: 1.15, hand: 0.3 })
  limb(k, [[14, -80], [44, -50]], F, 20, 'night')
  limb(k, [[44, -50], [52, -6]], P, 15, 'white')
  k.wax([[44, -4], [76, -4]], { color: P, w: 11, p: 1.15, hand: 0.3 })
  limb(k, [[-24, -142], [-56, -122], [-50, -92]], F, 14, 'night')
  spot(k, -48, -86, 14, 13, P)
  part(k, [[-28, -154], [28, -154], [32, -104], [18, -72], [-18, -72], [-32, -104]], F, { w: 10, tint: C.butter, tp: 0.4, cover: 0.5, ...N })
  k.pen([[-6, -138], [6, -126], [-4, -116], [8, -100]], { color: Y.bolt, body: 1, w: 3.4, p: 1 })
  limb(k, [[24, -142], [62, -138]], F, 14, 'night')
  limb(k, [[62, -138], [100, -152]], P, 15, 'white')
  spot(k, 112, -156, 18, 17, P)
  spot(k, 114, -156, 8, 8, Y.bolt)
  for (const s of [-1, 1]) {
    part(k, [[s * 10 + 4, -206], [s * 34 + 4, -246], [s * 34 + 4, -196]], F, { raw: true, w: 6, ...N })
    part(k, [[s * 18 + 4, -208], [s * 30 + 4, -232], [s * 30 + 4, -202]], P, { raw: true, w: 3, line: false })
    part(k, [[s * 26 + 4, -186], [s * 58 + 4, -200], [s * 48 + 4, -184], [s * 74 + 4, -180], [s * 50 + 4, -170], [s * 62 + 4, -158], [s * 28 + 4, -168]], Y.bolt, { raw: true, w: 5, ...N })
  }
  part(k, ellipse(4, -186, 32, 30, 18), F, { raw: true, w: 10, ...N })
  part(k, [[-6, -210], [0, -252], [10, -226], [22, -244], [16, -208]], Y.bolt, { raw: true, w: 5, ...N })
  for (const s of [-1, 1]) {
    spot(k, s * 13 + 6, -188, 7, 6, Y.bolt)
    k.dot(s * 13 + 7, -188, 2.6, { ink: 'night' })
    k.pen([[s * 4 + 6, -197], [s * 22 + 6, -200]], { ink: 'night', w: 2.6, p: 0.85 })
  }
  spot(k, 8, -176, 3.4, 2.6, P)
  k.pen([[0, -168], [8, -165], [16, -168]], { ink: 'night', w: 2, p: 0.7 })
}

export function meltan(k) {
  k.pen([[-16, -10], [-34, -20], [-40, -4], [-52, -12]], { ink: 'red', w: 2.8, p: 0.9 })
  part(k, [[-20, 0], [-25, -22], [-10, -42], [10, -42], [25, -22], [20, 0]], Y.metal, { w: 7, tint: C.ivory, tp: 0.5, ...N })
  limb(k, [[-20, -26], [-34, -36]], Y.metal, 8, 'night')
  limb(k, [[20, -26], [36, -40]], Y.metal, 8, 'night')
  nut(k, 0, -58, 25, 0)
  k.dot(-2, -60, 3, { ink: 'white' })
}

export function melmetal(k, at, r) {
  const [cx, cy] = at
  const R = r + 62
  const sh = cy + R * 0.866
  part(k, [[cx - 104, sh - 60], [cx + 104, sh - 60], [cx + 112, sh + 20], [cx + 100, sh + 96], [cx + 140, sh + 138], [cx - 140, sh + 138], [cx - 100, sh + 96], [cx - 112, sh + 20]], Y.metal, { w: 16, tint: C.ivory, tp: 0.5, ...N })
  k.wax([[cx + 50, sh + 6], [cx + 84, sh + 50], [cx + 76, sh + 120]], { color: Y.steel, w: 16, p: 0.7, hand: 0.8 })
  k.wax([[cx - 84, sh + 14], [cx - 72, sh + 70]], { color: C.ivory, w: 12, p: 1, hand: 0.8 })
  k.wax([[cx + 90, sh - 30], [cx + 96, sh + 30], [cx + 84, sh + 100], [cx + 118, sh + 130]], { color: Y.steel, w: 12, p: 0.8, hand: 0.8 })
  for (const x of [-40, 10, 56]) k.wax([[cx + x, sh + 100], [cx + x - 4, sh + 124], [cx + x, sh + 136]], { color: Y.steel, w: 5, p: 0.6, hand: 0.6 })
  for (const s of [-1, 1]) {
    const arm = [[cx + s * 100, sh - 20], [cx + s * 170, sh - 22], [cx + s * 226, sh - 40], [cx + s * 262, sh - 100]]
    k.wax(arm, { color: Y.metal, w: 40, p: 1.15, hand: 0.5 })
    k.wax(arm, { color: Y.metal, w: 28, p: 1.15, hand: 0.5 })
    k.wax(arm.map(([x, y]) => [x - 8, y - 8]), { color: C.ivory, w: 8, p: 0.9, hand: 0.6 })
    k.wax(arm.map(([x, y]) => [x + 6, y + 12]), { color: Y.steel, w: 7, p: 0.7, hand: 0.6 })
    k.pen(arm.map(([x, y]) => [x + s * 6, y + 21]), { ink: 'night', w: 2.4, p: 0.6 })
    nut(k, cx + s * 186, sh - 26, 28, 0.3)
    part(k, ellipse(cx + s * 270, sh - 132, 40, 38, 18), Y.metal, { raw: true, w: 12, tint: C.ivory, tp: 0.5, ...N })
    k.wax(arc(cx + s * 270, sh - 132, 24, 0.4, 2.4, 6), { color: Y.steel, w: 7, p: 0.7 })
    nut(k, cx + s * 254, sh - 88, 26, 0.5, false)
  }
  const H = hex(cx, cy, R)
  const In = (i, d = 14) => [cx + ((H[i][0] - cx) * (r + d)) / R, cy + ((H[i][1] - cy) * (r + d)) / R]
  part(k, H, Y.nut, { raw: true, w: 16, lw: 3.2, ...N })
  k.scribble([H[4], H[5], In(5), In(4)], { color: C.butter, w: 10, p: 0.9, angle: 0, register: 0.2 })
  k.scribble([H[3], H[4], In(4), In(3)], { color: Y.gold, w: 10, p: 0.8, angle: 60, register: 0.2 })
  k.scribble([H[1], H[2], In(2), In(1)], { color: Y.nutD, w: 10, p: 0.85, angle: 0, register: 0.2 })
  k.scribble([H[0], H[1], In(1), In(0)], { color: Y.nutD, w: 10, p: 0.5, angle: 60, register: 0.2 })
  for (let i = 0; i < 6; i++) k.pen([H[i], In(i, 20)], { ink: 'night', w: 2.4, p: 0.6 })
  k.ellipse(cx, cy, r + 16, r + 16, { tool: 'wax', color: Y.nutD, w: 9, p: 1.1, n: 40 })
  k.ellipse(cx, cy, r + 22, r + 22, { ink: 'night', w: 2.2, p: 0.5, n: 40 })
}
