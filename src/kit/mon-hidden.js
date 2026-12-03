import { C } from './palette.js'
import { ellipse } from '../engine/geom.js'
import { part } from './mon.js'

export const H = {
  iron: '#8A3B2A',
  rust: '#5E2A22',
  steel: '#A4A9B0',
  lava: '#F28A1E',
  mana: '#3C86D6',
  manaL: '#7FC6EE',
  phi: '#A9DDF2',
  deepEye: '#1E2F6E',
  grass: '#6BBF3A',
  pink: '#EE6FA0',
  white: '#FAF6EC'
}

const N = { ink: 'night', lp: 0.8 }
const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.7), p: 1.15, register: 0 })

export function heatran(k) {
  const leg = (x, far) => {
    part(k, [[x - 22, -92], [x + 22, -92], [x + 27, -26], [x + 34, -6], [x - 34, -6], [x - 27, -26]], far ? H.rust : H.iron, { raw: true, w: 9, ...N })
    part(k, [[x - 31, -44], [x + 31, -44], [x + 33, -26], [x - 33, -26]], H.steel, { raw: true, w: 6, ...N })
    for (const dx of [-25, 0, 25]) part(k, [[x + dx - 12, -6], [x + dx, -22], [x + dx + 12, -6], [x + dx, 6]], H.steel, { raw: true, w: 5, ...N })
    if (!far) {
      spot(k, x, -68, 10, 9, H.lava)
      spot(k, x, -68, 4.5, 4, C.butter)
    }
  }
  leg(-44, true)
  leg(86, true)
  part(k, [[-120, -112], [-88, -154], [-10, -168], [62, -154], [92, -118], [74, -82], [0, -70], [-88, -76]], H.iron, { w: 13, ...N })
  k.wax([[-92, -88], [-20, -76], [50, -84]], { color: H.rust, w: 9, p: 0.9 })
  for (const [x, y] of [[-76, -146], [-26, -164], [26, -160]]) part(k, [[x - 26, y + 14], [x - 16, y - 16], [x + 18, y - 18], [x + 28, y + 12]], H.steel, { raw: true, w: 7, ...N })
  for (const [x, y, r] of [[-56, -110, 15], [6, -112, 13], [-100, -106, 9]]) {
    spot(k, x, y, r, r * 0.85, H.lava)
    spot(k, x - 1, y - 1, r * 0.45, r * 0.4, C.butter)
  }
  leg(-96, false)
  leg(30, false)
  part(k, [[48, -150], [92, -178], [142, -164], [170, -122], [158, -78], [112, -60], [62, -80], [44, -116]], H.iron, { w: 11, ...N })
  part(k, [[70, -170], [96, -186], [140, -172], [150, -150], [112, -158], [78, -150]], H.steel, { raw: true, w: 7, ...N })
  part(k, [[92, -108], [172, -118], [166, -82], [140, -62], [100, -64], [84, -84]], H.steel, { raw: true, w: 7, ...N })
  k.pen([[92, -90], [130, -86], [166, -96]], { ink: 'night', w: 2.8, p: 0.9 })
  for (const x of [106, 122, 138, 152]) part(k, [[x - 6, -90], [x, -78], [x + 6, -90]], C.ivory, { raw: true, w: 3, ...N })
  for (const [x, y] of [[100, -132], [140, -134]]) {
    spot(k, x, y, 10, 8, H.lava)
    spot(k, x + 1, y, 4, 4.5, C.black)
  }
  k.pen([[86, -146], [112, -140]], { ink: 'night', w: 3, p: 0.9 })
  k.pen([[128, -142], [152, -150]], { ink: 'night', w: 3, p: 0.9 })
  spot(k, 62, -120, 8, 9, H.lava)
}

export function manaphy(k) {
  const o = { ink: 'night', lp: 0.75 }
  for (const s of [-1, 1]) {
    const a = [[s * 10, -100], [s * 36, -134], [s * 70, -112], [s * 76, -62]]
    k.wax(a, { color: H.manaL, w: 7, p: 1.15, hand: 0.5 })
    k.wax(a, { color: H.manaL, w: 5, p: 1.15, hand: 0.5 })
    k.pen(a.map(([x, y]) => [x + s * 5, y - 3]), { ink: 'night', w: 2, p: 0.55 })
    part(k, ellipse(s * 77, -52, 9, 11, 12), H.manaL, { raw: true, w: 5, ...o })
    spot(k, s * 77, -46, 5.5, 5, C.marigold)
  }
  for (const s of [-1, 1]) part(k, [[s * 14, -46], [s * 38, -34], [s * 48, 4], [s * 38, 16], [s * 24, -8]], H.mana, { raw: true, w: 6, ...o })
  for (const s of [-1, 1]) part(k, ellipse(s * 11, 16, 10, 6, 10), H.mana, { raw: true, w: 4, ...o })
  part(k, [[-18, -50], [18, -50], [27, -14], [15, 12], [-15, 12], [-27, -14]], H.mana, { w: 8, ...o })
  spot(k, 0, -24, 8, 8, C.scarlet)
  k.dot(-2, -26, 2, { ink: 'white' })
  spot(k, 0, -8, 3.4, 3.4, C.marigold)
  part(k, ellipse(0, -78, 35, 31, 20), H.manaL, { raw: true, w: 10, ...o })
  for (const x of [-15, 15]) {
    spot(k, x, -75, 6.5, 8.5, H.deepEye)
    k.dot(x - 2, -78, 2, { ink: 'white' })
    k.wax([[x - 7, -92], [x + 7, -93]], { color: C.marigold, w: 4.5, p: 1.15, hand: 0.2 })
  }
  k.pen([[-6, -60], [0, -56], [6, -60]], { ink: 'night', w: 2.2, p: 0.8 })
}

export function phione(k) {
  const o = { ink: 'night', lp: 0.75 }
  k.wax([[0, -100], [4, -116]], { color: H.phi, w: 6, p: 1.15 })
  part(k, ellipse(6, -128, 11, 14, 12), H.phi, { raw: true, w: 6, ...o })
  for (const s of [-1, 1]) part(k, [[s * 12, -44], [s * 34, -36], [s * 46, -2], [s * 36, 10], [s * 22, -12]], H.manaL, { raw: true, w: 6, ...o })
  part(k, [[-16, -48], [16, -48], [24, -14], [12, 12], [-12, 12], [-24, -14]], H.manaL, { w: 8, ...o })
  spot(k, 0, -24, 6.5, 6.5, C.scarlet)
  part(k, ellipse(0, -74, 32, 28, 18), H.phi, { raw: true, w: 9, ...o })
  for (const s of [-1, 1]) k.wax([[s * 28, -84], [s * 44, -76], [s * 40, -62]], { color: H.manaL, w: 6, p: 1.15 })
  for (const x of [-13, 13]) {
    spot(k, x, -72, 7, 8, H.deepEye)
    k.dot(x - 2, -75, 2.2, { ink: 'white' })
  }
  k.pen([[-5, -58], [0, -55], [5, -58]], { ink: 'night', w: 2.2, p: 0.8 })
}

function flower(k, x, y, r) {
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i / 5) * Math.PI * 2
    spot(k, x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.7, r * 0.7, H.pink)
  }
  spot(k, x, y, r * 0.5, r * 0.5, C.marigold)
}

export function shaymin(k) {
  const W = H.white
  for (const x of [-34, -14, 18, 36]) {
    k.wax([[x, -10], [x, 0]], { color: W, w: 11, p: 1.15, hand: 0.2 })
    k.pen([[x - 6, -8], [x - 6, 1], [x + 6, 1], [x + 6, -8]], { ink: 'night', w: 2, p: 0.7 })
  }
  part(k, [[-50, -22], [-40, -46], [0, -54], [40, -42], [54, -20], [38, -5], [-38, -5]], W, { w: 9, ...N })
  const back = [[-34, -36], [-42, -62], [-24, -52], [-16, -78], [-2, -56], [12, -82], [24, -56], [40, -70], [44, -44], [58, -40], [44, -26], [14, -30], [-14, -32]]
  part(k, back, H.grass, { raw: true, w: 7, ...N })
  for (const [x, y] of [[-18, -46], [8, -50], [30, -42]]) k.wax([[x, y + 10], [x + 2, y - 8]], { color: C.deep, w: 4, p: 1 })
  part(k, ellipse(-46, -28, 23, 21, 16), W, { raw: true, w: 8, ...N })
  part(k, [[-40, -46], [-34, -62], [-26, -44]], W, { raw: true, w: 4, ...N })
  spot(k, -54, -31, 6.5, 7.5, C.deep)
  k.dot(-55, -32, 2.6, { ink: 'night' })
  k.dot(-56, -34, 1.2, { ink: 'white' })
  spot(k, -68, -24, 3, 2.6, C.black)
  k.pen([[-66, -18], [-58, -15]], { ink: 'night', w: 2, p: 0.7 })
  flower(k, -30, -58, 8)
}

export function shayminSky(k) {
  const W = H.white
  const leg = (pts) => {
    k.wax(pts, { color: W, w: 8, p: 1.15, hand: 0.3 })
    k.wax(pts, { color: W, w: 6, p: 1.15, hand: 0.3 })
    k.pen(pts.map(([x, y]) => [x - 4, y + 3]), { ink: 'night', w: 2, p: 0.6 })
    const e = pts[pts.length - 1]
    k.wax([[e[0] - 3, e[1] - 2], [e[0] + 3, e[1] + 2]], { color: H.grass, w: 8, p: 1.15, hand: 0.2 })
  }
  part(k, [[48, -8], [78, -30], [70, -6], [84, 6], [52, 6]], H.grass, { raw: true, w: 5, ...N })
  leg([[34, 6], [54, 20], [72, 22]])
  leg([[-22, 6], [-40, 26], [-58, 30]])
  part(k, [[-40, -12], [-10, -24], [40, -18], [58, -4], [40, 10], [-6, 14], [-40, 8]], W, { w: 9, ...N })
  k.wax([[-30, 8], [0, 12], [38, 8]], { color: H.grass, w: 6, p: 1.15 })
  leg([[24, 8], [40, 26], [58, 32]])
  leg([[-30, 6], [-52, 18], [-72, 16]])
  part(k, [[-30, -28], [-4, -72], [36, -92], [18, -58], [-10, -30]], W, { raw: true, w: 8, ...N })
  k.pen([[-18, -34], [4, -64], [28, -84]], { ink: 'night', w: 2, p: 0.5 })
  part(k, [[-46, -12], [-30, -22], [-18, -4], [-30, 10]], C.scarlet, { raw: true, w: 5, ...N })
  part(k, [[-32, -8], [-14, -14], [-4, 4], [-22, 10]], C.scarlet, { raw: true, w: 5, ...N })
  part(k, ellipse(-56, -24, 19, 17, 14), W, { raw: true, w: 8, ...N })
  part(k, [[-70, -30], [-80, -22], [-70, -14]], W, { raw: true, w: 4, ...N })
  part(k, [[-70, -36], [-62, -62], [-50, -42], [-40, -58], [-38, -34]], H.grass, { raw: true, w: 5, ...N })
  part(k, [[-48, -38], [-34, -84], [-10, -100], [-22, -64], [-36, -36]], W, { raw: true, w: 7, ...N })
  spot(k, -62, -25, 4.5, 5.5, C.deep)
  k.dot(-63, -26, 2, { ink: 'night' })
  spot(k, -80, -22, 2.6, 2.4, C.black)
}
