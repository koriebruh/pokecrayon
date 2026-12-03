import { C } from './palette.js'
import { TAU } from '../engine/rng.js'
import { spline, ellipse, arc } from '../engine/geom.js'

export const M = {
  gold: '#E9B93A',
  steel: '#2F4E86',
  pearl: '#EBC9DA',
  magenta: '#B4588F',
  sea: '#2B5FA8',
  land: '#C23B2E',
  sky: '#3E8E5A',
  mew: '#F4B2C4',
  pika: '#F8D548'
}

const mx = (pts) => pts.map(([x, y]) => [-x, y])

export function part(k, pts, color, o = {}) {
  const poly = o.raw ? pts : spline(pts, true, o.step ?? 5)
  k.scribble(poly, { color, w: o.w ?? 9, p: 1.15, angle: o.angle ?? 20, register: 0 })
  k.scribble(poly, { color, w: o.w ?? 9, p: 1.15, angle: (o.angle ?? 20) + 75, register: 0 })
  if (o.tint) k.scribble(poly, { color: o.tint, w: (o.w ?? 9) * 0.8, p: o.tp ?? 0.5, angle: -35, register: 0.4, coverage: o.cover ?? 0.8 })
  if (o.line !== false) k.pen(poly, { closed: true, ink: o.ink ?? 'blue', w: o.lw ?? 2.6, p: o.lp ?? 0.7 })
  return poly
}

const oval = (k, x, y, rx, ry, color, o = {}) => part(k, ellipse(x, y, rx, ry, 18), color, { raw: true, w: Math.max(3, Math.min(rx, ry) * 0.6), ...o })

function eye(k, x, y, r, color, ink = 'night') {
  k.scribble(ellipse(x, y, r, r * 1.15, 10), { color, w: Math.max(2.5, r * 0.7), p: 1.15, register: 0 })
  k.dot(x, y, Math.max(2, r * 0.6), { ink })
}

const spot = (k, x, y, r, color) => k.scribble(ellipse(x, y, r, r, 12), { color, w: Math.max(2.5, r * 0.6), p: 1.15, register: 0 })

export function arceus(k) {
  const W = C.ivory
  const G = C.stone
  k.ellipse(12, -175, 36, 104, { tool: 'wax', color: M.gold, w: 13, p: 1.1, n: 30 })
  part(k, [[112, -150], [140, -150], [134, -60], [128, 0], [112, 0], [116, -60]], G, { raw: true, w: 8 })
  part(k, [[-78, -150], [-52, -150], [-56, -60], [-60, 0], [-76, 0], [-72, -60]], G, { raw: true, w: 8 })
  k.wax([[96, -185], [150, -170], [190, -200], [230, -170]], { color: W, w: 16, p: 1.1 })
  k.pen([[96, -192], [150, -180], [190, -210], [236, -172], [190, -190], [150, -160], [100, -176]], { ink: 'blue', w: 2.6, p: 0.6 })
  part(k, [[62, -150], [98, -150], [90, -60], [84, 0], [64, 0], [68, -60]], W, { raw: true, w: 8 })
  part(k, [[-48, -150], [-14, -150], [-22, -60], [-28, 0], [-46, 0], [-42, -60]], W, { raw: true, w: 8 })
  for (const x of [64, -46, 112, -76]) part(k, [[x, 0], [x + (x > 0 ? 20 : 18), 0], [x + 16, -24], [x + 2, -24]], M.gold, { raw: true, w: 6 })
  part(k, [[-72, -200], [-20, -226], [50, -222], [102, -192], [106, -150], [60, -124], [-10, -120], [-66, -140]], W, { w: 12 })
  k.scribble(spline([[-60, -150], [0, -140], [70, -140], [100, -160], [60, -126], [-10, -122]], true, 5), { color: G, w: 8, p: 0.8, angle: 5, register: 0.2 })
  part(k, [[-70, -200], [-40, -215], [-50, -280], [-80, -322], [-112, -316], [-106, -270], [-92, -220], [-86, -170]], W, { w: 10 })
  k.scribble(spline([[-86, -180], [-100, -230], [-108, -290], [-96, -300], [-86, -240], [-76, -190]], true, 5), { color: G, w: 6, p: 0.8, register: 0.2 })
  part(k, [[-96, -340], [-60, -362], [20, -378], [100, -350], [30, -344], [-40, -324], [-86, -316]], W, { w: 9 })
  k.wax([[-50, -332], [10, -348], [70, -350]], { color: G, w: 6, p: 0.8 })
  part(k, [[-102, -338], [-92, -388], [-76, -342]], W, { raw: true, w: 6 })
  part(k, [[-80, -336], [-120, -346], [-166, -318], [-160, -300], [-120, -294], [-84, -300]], W, { w: 8 })
  k.scribble(spline([[-166, -316], [-130, -308], [-90, -306], [-86, -298], [-120, -292], [-160, -298]], true, 4), { color: G, w: 5, p: 0.9, register: 0.2 })
  k.wax([[-112, -348], [-104, -336]], { color: M.gold, w: 7, p: 1.1 })
  eye(k, -128, -324, 7, C.leaf, 'red')
  k.wax(arc(12, -175, 104, 1.75, 4.55, 16).map(([x, y]) => [12 + (x - 12) * 0.35, y]), { color: M.gold, w: 13, p: 1.15 })
  k.pen(arc(12, -175, 112, 1.75, 4.55, 16).map(([x, y]) => [12 + (x - 12) * 0.4, y]), { ink: 'sepia', w: 2.4, p: 0.6 })
  for (const [x, y, dx, dy] of [[12, -279, 14, -44], [12, -71, 14, 44], [-24, -175, -40, 0], [48, -175, 40, 0]]) {
    part(k, [[x - (dy ? 10 : 0), y - (dx && !dy ? 10 : 0)], [x + dx, y + dy], [x + (dy ? 10 : 0), y + (dx && !dy ? 10 : 0)]], M.gold, { raw: true, w: 6, ink: 'sepia' })
    k.dot(x, y, 5, { tool: 'wax', color: C.leaf, p: 1.15 })
  }
}

export function dialga(k) {
  const B = M.steel
  const S = C.stone
  const L = C.sky
  const o = { ink: 'white', lp: 0.5 }
  part(k, [[-125, -140], [-190, -150], [-236, -118], [-190, -125], [-130, -105]], B, { raw: true, ...o })
  part(k, [[-92, -100], [-52, -100], [-56, 0], [-90, 0]], '#27406E', { raw: true, ...o })
  part(k, [[92, -100], [132, -100], [128, 0], [94, 0]], '#27406E', { raw: true, ...o })
  part(k, [[-60, -180], [-92, -262], [-20, -232], [0, -183]], B, { raw: true, ...o })
  k.wax([[-78, -240], [-40, -200]], { color: L, w: 5, p: 0.9 })
  part(k, [[-120, -150], [-60, -186], [40, -182], [100, -150], [112, -100], [60, -74], [-60, -74], [-132, -100]], B, { w: 13, ...o })
  for (const y of [-150, -125, -100]) k.wax([[-110, y + 4], [-30, y - 6], [50, y]], { color: L, w: 4, p: 0.85 })
  part(k, [[-122, -100], [-76, -100], [-80, 0], [-120, 0]], B, { raw: true, ...o })
  part(k, [[60, -100], [106, -100], [102, 0], [62, 0]], B, { raw: true, ...o })
  for (const x of [-120, 62, -90, 94]) for (let i = 0; i < 3; i++) part(k, [[x + i * 13, 0], [x + i * 13 + 5, -16], [x + i * 13 + 11, 0]], S, { raw: true, w: 4, ...o })
  part(k, [[70, -166], [100, -232], [140, -262], [176, -240], [150, -200], [116, -130]], B, { w: 10, ...o })
  k.wax([[96, -180], [124, -230], [150, -246]], { color: L, w: 4, p: 0.85 })
  part(k, [[140, -262], [92, -300], [56, -336], [112, -292], [162, -270]], S, { raw: true, w: 6, ...o })
  part(k, [[130, -266], [186, -276], [238, -250], [232, -232], [186, -228], [140, -236]], B, { w: 8, ...o })
  part(k, [[186, -240], [238, -246], [250, -222], [200, -222]], S, { raw: true, w: 5, ...o })
  part(k, [[150, -236], [176, -206], [196, -228]], S, { raw: true, w: 5, ...o })
  eye(k, 196, -256, 5, C.scarlet)
  part(k, [[66, -152], [116, -152], [128, -100], [92, -78], [60, -106]], S, { w: 8, ...o })
  part(k, [[92, -134], [106, -116], [92, -96], [78, -116]], L, { raw: true, w: 6, ...o })
  k.pen([[86, -118], [92, -124]], { ink: 'white', w: 2.4, p: 0.9 })
}

export function palkia(k) {
  const P = M.pearl
  const D = M.magenta
  const o = { ink: 'white', lp: 0.5 }
  part(k, [[40, -60], [130, -40], [184, -84], [120, -72], [50, -112]], P, { raw: true, ...o })
  k.wax([[60, -84], [120, -58], [170, -80]], { color: D, w: 4, p: 0.9 })
  part(k, [[60, -236], [134, -294], [112, -220]], P, { raw: true, ...o })
  k.wax([[70, -236], [124, -280]], { color: D, w: 4, p: 0.9 })
  part(k, [[10, -112], [56, -112], [62, 0], [14, 0]], '#D9AFC6', { raw: true, ...o })
  part(k, [[-42, -112], [2, -112], [6, 0], [-48, 0], [-32, -50]], P, { raw: true, ...o })
  for (const x of [-48, 14]) for (let i = 0; i < 3; i++) part(k, [[x + i * 15, 0], [x + i * 15 + 6, -16], [x + i * 15 + 12, 0]], C.ivory, { raw: true, w: 4, ...o })
  part(k, [[-50, -232], [0, -252], [56, -232], [66, -150], [46, -94], [-36, -94], [-56, -150]], P, { w: 12, ...o })
  k.wax([[-40, -200], [0, -150], [40, -200]], { color: D, w: 4.5, p: 0.9 })
  k.wax([[-46, -130], [0, -112], [50, -130]], { color: D, w: 4.5, p: 0.9 })
  part(k, [[-20, -240], [-30, -300], [-56, -342], [-20, -346], [10, -300], [22, -240]], P, { w: 9, ...o })
  k.wax([[-6, -250], [-14, -300], [-34, -336]], { color: D, w: 4, p: 0.9 })
  part(k, [[-10, -352], [42, -378], [12, -336]], P, { raw: true, ...o })
  part(k, [[-10, -352], [-60, -366], [-116, -346], [-110, -326], [-60, -322], [-14, -328]], P, { w: 8, ...o })
  k.wax([[-20, -348], [-70, -356], [-108, -342]], { color: D, w: 3.4, p: 0.9 })
  eye(k, -78, -344, 5, C.scarlet)
  part(k, [[-86, -202], [-124, -150], [-112, -108], [-96, -150], [-70, -190]], P, { raw: true, ...o })
  for (const x of [-72, 72]) {
    oval(k, x, -216, 36, 30, P, o)
    oval(k, x, -216, 15, 13, C.rose, o)
    k.dot(x - 5, -221, 3, { tool: 'wax', color: C.ivory, p: 1.15 })
  }
}

export function kyogre(k) {
  const B = M.sea
  const R = C.scarlet
  part(k, [[-150, 10], [-224, -32], [-200, 0], [-228, 32]], B, { raw: true })
  part(k, [[30, 20], [90, 110], [130, 120], [150, 90], [110, 20]], B, { raw: true })
  part(k, [[-150, 10], [-90, -60], [20, -92], [120, -62], [162, -10], [120, 30], [0, 46], [-100, 40]], B, { w: 14 })
  k.scribble(spline([[-90, 28], [0, 40], [112, 26], [150, -4], [60, 10], [-40, 14]], true, 5), { color: C.ivory, w: 8, p: 1.1, angle: 4, register: 0.2 })
  part(k, [[-20, -72], [-74, -172], [-10, -194], [52, -172], [40, -86]], B, { raw: true })
  for (let i = 0; i < 4; i++) part(k, [[-70 + i * 30, -176 - (i % 3 ? 14 : 0)], [-62 + i * 30, -200 - (i % 3 ? 14 : 0)], [-48 + i * 30, -180 - (i % 3 ? 14 : 0)]], C.ivory, { raw: true, w: 4 })
  k.wax([[-50, -160], [-20, -110], [20, -160]], { color: R, w: 4.5, p: 1 })
  k.wax([[-110, -20], [-60, -40], [0, -30]], { color: R, w: 4.5, p: 1 })
  for (const x of [20, 46, 72]) k.ellipse(x, -44 + (x - 20) * 0.2, 8, 6, { tool: 'wax', color: R, w: 3.4, p: 1 })
  eye(k, 122, -28, 6, C.butter)
}

export function groudon(k) {
  const R = M.land
  const G = C.stone
  const o = { ink: 'night' }
  part(k, [[60, -60], [150, -30], [212, -70], [192, -112], [140, -80], [70, -120]], R, { raw: true, ...o })
  for (const [x, y] of [[190, -112], [212, -74], [170, -40]]) part(k, [[x - 10, y + 4], [x + 22, y - 18], [x + 8, y + 12]], C.ivory, { raw: true, w: 4, ...o })
  part(k, [[20, -90], [78, -90], [88, 0], [16, 0]], '#A53226', { raw: true, ...o })
  part(k, [[-62, -90], [-8, -90], [-4, 0], [-78, 0]], R, { raw: true, ...o })
  for (const x of [-78, 16]) for (let i = 0; i < 3; i++) part(k, [[x + i * 22, 0], [x + i * 22 + 8, -20], [x + i * 22 + 18, 0]], C.ivory, { raw: true, w: 4, ...o })
  part(k, [[-80, -250], [-20, -286], [60, -262], [96, -180], [82, -90], [-60, -84], [-96, -170]], R, { w: 14, ...o })
  part(k, [[-80, -232], [-42, -240], [-22, -160], [-40, -94], [-76, -100], [-96, -170]], G, { w: 9, ...o })
  for (const y of [-205, -170, -135]) k.pen([[-92, y], [-30, y - 6]], { ink: 'night', w: 2.6, p: 0.7 })
  for (const y of [-220, -170, -125]) k.pen([[0, y], [50, y - 10], [90, y + 6]], { ink: 'night', w: 2.8, p: 0.75 })
  for (const [x, y] of [[92, -210], [98, -160], [90, -112]]) part(k, [[x - 6, y - 12], [x + 30, y], [x - 6, y + 12]], C.ivory, { raw: true, w: 4, ...o })
  part(k, [[-70, -286], [-60, -344], [-34, -290]], R, { raw: true, ...o })
  part(k, [[-30, -288], [-14, -336], [6, -282]], R, { raw: true, ...o })
  part(k, [[-60, -272], [-130, -292], [-172, -262], [-162, -236], [-100, -226], [-54, -236]], R, { w: 9, ...o })
  k.pen([[-168, -250], [-120, -244], [-80, -250]], { ink: 'night', w: 2.6, p: 0.8 })
  eye(k, -122, -268, 5.5, C.butter)
  part(k, [[-70, -222], [-140, -192], [-168, -150], [-140, -150], [-80, -180]], R, { raw: true, ...o })
  for (let i = 0; i < 3; i++) part(k, [[-168 + i * 10, -152], [-176 + i * 10, -128], [-158 + i * 10, -150]], C.ivory, { raw: true, w: 4, ...o })
}

export function rayquazaRing(k, at, r) {
  const G = M.sky
  const a0 = -0.7
  const span = 5.5
  const P = (a, d = 0) => [at[0] + Math.cos(a) * (r + d), at[1] + Math.sin(a) * (r + d)]
  const body = []
  for (let i = 0; i <= 60; i++) body.push(P(a0 - (i / 60) * span))
  k.wax(body, { color: G, w: 40, p: 1.15, hand: 0.6 })
  k.wax(body.slice(46), { color: G, w: 24, p: 1.15, hand: 0.6 })
  k.wax(body.map((_, i) => P(a0 - (i / 60) * span, 9)), { color: C.leaf, w: 9, p: 0.7, hand: 0.8 })
  k.wax(body.map((_, i) => P(a0 - (i / 60) * span, -12)), { color: C.pine, w: 8, p: 0.6, hand: 0.8 })
  for (let i = 3; i < 56; i += 5) {
    const a = a0 - (i / 60) * span
    const [x, y] = P(a)
    k.ellipse(x, y, 9, 6, { tool: 'wax', color: C.butter, w: 3.4, p: 1, rot: a + Math.PI / 2 })
    if (i % 10 === 3) {
      const b = P(a, 20)
      const c = P(a - 0.1, 52)
      const d = P(a - 0.16, 20)
      part(k, [b, c, d], G, { raw: true, w: 5 })
      k.wax([P(a - 0.05, 30), P(a - 0.09, 46)], { color: C.scarlet, w: 4, p: 1 })
    }
  }
  k.pen(body.map((_, i) => P(a0 - (i / 60) * span, 21)), { ink: 'blue', w: 2.6, p: 0.6 })
  const tip = P(a0 - span - 0.12)
  part(k, [P(a0 - span, 12), P(a0 - span - 0.05, 40), tip, P(a0 - span - 0.05, -34), P(a0 - span, -12)], G, { raw: true, w: 6 })
  const h = P(a0)
  k.at({ x: h[0], y: h[1], rot: a0 + Math.PI / 2 }, () => {
    part(k, [[4, -18], [-44, -58], [-6, -22]], G, { raw: true, w: 5 })
    part(k, [[4, 18], [-44, 58], [-6, 22]], G, { raw: true, w: 5 })
    k.wax([[-8, -26], [-34, -50]], { color: C.scarlet, w: 3.4, p: 1 })
    k.wax([[-8, 26], [-34, 50]], { color: C.scarlet, w: 3.4, p: 1 })
    part(k, [[-10, -24], [50, -28], [100, -12], [106, 6], [56, 26], [-10, 24]], G, { w: 9 })
    k.pen([[104, 2], [60, 8], [30, 4]], { ink: 'night', w: 2.6, p: 0.8 })
    k.ellipse(30, -14, 9, 6, { tool: 'wax', color: C.butter, w: 3.4, p: 1 })
    eye(k, 66, -12, 5.5, C.butter)
  })
}

export function mew(k) {
  const P = M.mew
  k.wax([[20, 30], [62, 52], [92, 20], [82, -30], [100, -58]], { color: P, w: 7, p: 1.15 })
  k.pen([[20, 36], [62, 58], [98, 22], [88, -30]], { ink: 'blue', w: 2.2, p: 0.6 })
  oval(k, 102, -66, 9, 14, P)
  oval(k, -22, 46, 22, 12, P)
  oval(k, 26, 48, 22, 12, P)
  part(k, [[-22, -5], [0, -15], [24, -5], [30, 25], [15, 45], [-12, 45], [-28, 25]], P, { w: 7 })
  k.wax([[-20, 6], [-36, 20]], { color: P, w: 8, p: 1.15 })
  k.wax([[22, 6], [36, 18]], { color: P, w: 8, p: 1.15 })
  part(k, [[-30, -55], [-38, -84], [-14, -64]], P, { raw: true, w: 5 })
  part(k, [[14, -66], [30, -88], [34, -56]], P, { raw: true, w: 5 })
  part(k, [[-36, -40], [-20, -66], [10, -68], [34, -48], [36, -22], [14, -8], [-16, -8], [-36, -20]], P, { w: 8, tint: C.ivory, tp: 0.3, cover: 0.4 })
  eye(k, -10, -34, 6.5, C.sky)
  eye(k, 17, -34, 6.5, C.sky)
  k.pen([[0, -20], [4, -17], [8, -20]], { ink: 'blue', w: 2, p: 0.7 })
}

export function pikachu(k) {
  const Y = M.pika
  const o = { ink: 'night', lp: 0.75 }
  part(k, [[40, -40], [70, -50], [62, -78], [100, -92], [88, -130], [150, -150], [140, -95], [104, -70], [112, -44], [76, -30], [50, -20]], Y, { raw: true, ...o })
  part(k, [[40, -40], [70, -50], [66, -62], [76, -30], [50, -20]], C.umber, { raw: true, w: 5, ...o })
  const earL = [[-40, -165], [-82, -232], [-62, -242], [-22, -178]]
  const earR = [[38, -168], [96, -214], [104, -196], [50, -152]]
  part(k, earL, Y, { step: 4, ...o })
  part(k, earR, Y, { step: 4, ...o })
  part(k, [[-82, -232], [-62, -242], [-56, -220], [-70, -212]], C.black, { raw: true, w: 5, ...o })
  part(k, [[96, -214], [104, -196], [84, -190], [78, -202]], C.black, { raw: true, w: 5, ...o })
  oval(k, -30, -2, 22, 9, Y, o)
  oval(k, 30, -2, 22, 9, Y, o)
  part(k, [[-45, -90], [0, -105], [45, -90], [56, -30], [40, 0], [-40, 0], [-56, -30]], Y, { w: 12, tint: C.marigold, tp: 0.35, cover: 0.5, ...o })
  const arm = [[-40, -74], [-60, -46], [-46, -38], [-30, -60]]
  part(k, arm, Y, { step: 4, ...o })
  part(k, mx(arm), Y, { step: 4, ...o })
  part(k, [[-58, -130], [-40, -172], [0, -182], [40, -172], [58, -130], [40, -98], [0, -90], [-40, -98]], Y, { w: 12, ...o })
  spot(k, -42, -118, 11, C.scarlet)
  spot(k, 42, -118, 11, C.scarlet)
  for (const x of [-20, 20]) {
    spot(k, x, -140, 7.5, C.black)
    k.dot(x - 2, -143, 2.6, { ink: 'white' })
  }
  k.pen([[-2, -127], [2, -127]], { ink: 'night', w: 2.6, p: 0.9 })
  k.pen([[-12, -118], [-6, -112], [0, -118], [6, -112], [12, -118]], { ink: 'night', w: 2.4, p: 0.8 })
}

export function pokeball(k, at, r) {
  const top = arc(at[0], at[1], r, Math.PI, TAU, 24)
  const bot = arc(at[0], at[1], r, 0, Math.PI, 24)
  k.scribble(bot, { color: C.ivory, w: 14, p: 1.15, angle: 8, register: 0 })
  k.scribble(bot, { color: C.mist, w: 18, p: 0.4, angle: -30, register: 0.4, coverage: 0.5 })
  k.scribble(top, { color: C.scarlet, w: 14, p: 1.15, angle: 8, register: 0 })
  k.wax(arc(at[0], at[1], r * 0.7, 3.6, 4.6, 8), { color: C.rose, w: 12, p: 0.8 })
  k.wax([[at[0] - r, at[1]], [at[0] + r, at[1]]], { color: C.black, w: 14, p: 1.15, hand: 0.4 })
  k.ellipse(at[0], at[1], r * 0.26, r * 0.26, { tool: 'wax', color: C.black, w: 12, p: 1.15 })
  k.dot(at[0], at[1], r * 0.17, { tool: 'wax', color: C.ivory, p: 1.15 })
  k.ellipse(at[0], at[1], r * 0.1, r * 0.1, { ink: 'night', w: 2.4, p: 0.7 })
}
