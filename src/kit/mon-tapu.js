import { C } from './palette.js'
import { ellipse, arc } from '../engine/geom.js'
import { part, M } from './mon.js'

export const T = {
  black: '#2A2630',
  yellow: '#F6CF3C',
  pink: '#F08CB4',
  pinkD: '#D0508C',
  red: '#C8372D',
  redD: '#8E2B24',
  purple: '#9070CC',
  purpleD: '#5E44A0',
  aqua: '#7FD0EE',
  gasA: '#3A3F9A',
  gasB: '#6A4FC0',
  gasC: '#5FB6E8'
}

const o = { ink: 'night', lp: 0.7 }
const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.7), p: 1.15, register: 0 })
const mxs = (pts, s) => pts.map(([x, y]) => [x * s, y])

function arms(k) {
  for (const s of [-1, 1]) k.wax([[s * 10, -14], [s * 24, -18], [s * 36, -10]], { color: T.black, w: 6, p: 1.15, hand: 0.3 })
}

function body(k, eye, tail) {
  part(k, [[-9, 16], [9, 16], [4, 44], [0, 62], [-4, 44]], tail, { raw: true, w: 5, ...o })
  part(k, [[-15, -22], [15, -22], [12, 12], [0, 30], [-12, 12]], T.black, { raw: true, w: 7, line: false })
  part(k, ellipse(0, -38, 19, 17, 14), T.black, { raw: true, w: 7, line: false })
  for (const s of [-1, 1]) {
    spot(k, s * 8, -38, 5, 4, C.ivory)
    spot(k, s * 8, -38, 2.4, 2.6, eye)
  }
}

export function koko(k) {
  arms(k)
  for (const s of [-1, 1]) {
    part(k, mxs([[28, -58], [60, -72], [86, -42], [84, 8], [62, 50], [30, 78], [36, 30], [28, -6]], s), T.yellow, { w: 9, ...o })
    k.wax(mxs([[60, -64], [78, -40], [76, 6], [58, 44]], s), { color: C.tangerine, w: 6, p: 1.1, hand: 0.4 })
    k.ellipse(s * 54, -24, 12, 14, { tool: 'wax', color: C.tangerine, w: 4.5, p: 1.1 })
    spot(k, s * 54, -24, 6, 7, C.ivory)
    spot(k, s * 54, -24, 3, 3.5, T.black)
    k.wax(mxs([[38, 20], [52, 30], [40, 56]], s), { color: C.ivory, w: 5, p: 1.1, hand: 0.3 })
  }
  part(k, [[-16, -50], [-26, -92], [-8, -126], [2, -96], [16, -122], [28, -92], [16, -50]], C.tangerine, { w: 7, ...o })
  k.wax([[-6, -58], [-8, -96]], { color: T.yellow, w: 5, p: 1.1, hand: 0.3 })
  k.wax([[10, -58], [14, -96]], { color: C.ivory, w: 4, p: 1.1, hand: 0.3 })
  body(k, C.sky, C.tangerine)
  k.wax([[-8, -48], [0, -44], [8, -48]], { color: C.ivory, w: 3, p: 1.1, hand: 0.2 })
}

export function lele(k) {
  arms(k)
  for (const s of [-1, 1]) {
    part(k, mxs([[24, -60], [56, -82], [88, -56], [92, 0], [72, 50], [38, 68], [26, 24], [34, -16]], s), T.pink, { w: 9, ...o })
    k.scribble(mxs([[44, -62], [78, -50], [80, -14], [50, -8]], s), { color: C.ivory, w: 6, p: 1.1, angle: 30, register: 0.2 })
    k.scribble(mxs([[48, 8], [78, 12], [64, 44], [42, 52]], s), { color: T.pinkD, w: 6, p: 1.05, angle: -30, register: 0.2 })
    spot(k, s * 62, -34, 6, 7, T.purpleD)
    k.wax(mxs([[-2, -54], [10, -90], [34, -106], [46, -94]], s), { color: T.pinkD, w: 6, p: 1.15, hand: 0.4 })
  }
  part(k, [[-20, -48], [-12, -66], [0, -58], [12, -66], [20, -48]], T.pink, { raw: true, w: 5, ...o })
  body(k, T.pinkD, T.pink)
}

export function bulu(k) {
  arms(k)
  for (const s of [-1, 1]) {
    part(k, mxs([[52, -52], [80, -64], [98, -108], [104, -70], [84, -40]], s), T.redD, { raw: true, w: 6, ...o })
    part(k, mxs([[92, -92], [98, -112], [104, -86]], s), T.yellow, { raw: true, w: 4, ...o })
    part(k, mxs([[24, -54], [70, -60], [88, -24], [84, 30], [58, 62], [28, 58], [24, 10]], s), T.red, { w: 9, ...o })
    k.wax(mxs([[34, -40], [64, -44], [76, -18]], s), { color: T.yellow, w: 5.5, p: 1.1, hand: 0.3 })
    k.wax(mxs([[36, 40], [58, 44], [76, 20]], s), { color: T.yellow, w: 5.5, p: 1.1, hand: 0.3 })
    spot(k, s * 54, -6, 7, 8, T.yellow)
    spot(k, s * 54, -6, 3, 3.5, T.black)
  }
  part(k, [[-18, -50], [-10, -72], [0, -60], [10, -72], [18, -50]], T.red, { raw: true, w: 5, ...o })
  body(k, T.yellow, T.redD)
  k.wax([[0, 58], [0, 70]], { color: T.black, w: 3.4, p: 1.15, hand: 0.2 })
  part(k, [[-8, 68], [8, 68], [15, 92], [-15, 92]], M.gold, { w: 6, ink: 'sepia', lp: 0.8 })
  spot(k, 0, 96, 4, 4, T.redD)
  k.pen([[-10, 82], [10, 82]], { ink: 'sepia', w: 2, p: 0.7 })
}

export function fini(k) {
  arms(k)
  for (const s of [-1, 1]) {
    part(k, mxs([[82, -24], [108, -8], [84, 16]], s), T.aqua, { raw: true, w: 5, ...o })
    part(k, mxs([[4, -70], [6, -128], [22, -96], [50, -78], [80, -50], [86, 0], [72, 44], [40, 68], [26, 24], [32, -14], [22, -52]], s), T.purple, { step: 4, w: 9, ...o })
    k.wax(mxs([[10, -112], [20, -84], [40, -68]], s), { color: T.purpleD, w: 5, p: 1.1, hand: 0.3 })
    k.scribble(mxs([[46, -56], [74, -40], [76, -8], [50, -14]], s), { color: T.aqua, w: 6, p: 1.1, angle: 30, register: 0.2 })
    k.wax(mxs([[44, 14], [70, 16], [54, 48]], s), { color: T.purpleD, w: 6, p: 1.05, hand: 0.3 })
    spot(k, s * 60, -30, 5, 6, C.ivory)
    k.wax(mxs([[10, -44], [22, -20], [18, 14], [28, 40]], s), { color: T.aqua, w: 6, p: 1.15, hand: 0.5 })
  }
  body(k, T.aqua, T.aqua)
}

export function cosmoem(k) {
  const G = M.gold
  part(k, ellipse(0, 0, 52, 52, 26), '#151B52', { raw: true, w: 12, line: false })
  k.ellipse(0, 0, 58, 58, { tool: 'wax', color: G, w: 10, p: 1.15, n: 36 })
  k.wax(arc(0, 0, 58, 3.4, 4.6, 8), { color: C.butter, w: 4, p: 1, hand: 0.3 })
  k.ellipse(0, 0, 39, 39, { tool: 'wax', color: G, w: 6, p: 1.15, n: 30 })
  k.scribble(ellipse(-2, 2, 22, 19, 14), { color: T.gasA, w: 8, p: 1.1, angle: 30, register: 0 })
  k.scribble(ellipse(2, -2, 12, 10, 12), { color: T.gasB, w: 5, p: 1.1, angle: -30, register: 0 })
  spot(k, 0, 0, 5.5, 5.5, T.gasC)
  spot(k, 0, 0, 2.6, 2.6, C.ivory)
  for (const [x, y, r] of [[-20, -14, 2.8], [16, -20, 2.4], [22, 10, 2.8], [-14, 20, 2.4], [-26, 6, 2], [6, 26, 2], [-4, -26, 2]]) spot(k, x, y, r, r, C.butter)
  for (const r of [64, 52, 43, 35]) k.ellipse(0, 0, r, r, { ink: 'night', w: 2.2, p: r > 60 ? 0.75 : 0.5, n: 36 })
  for (const s of [-1, 1]) part(k, [[s * 60, -9], [s * 76, -6], [s * 80, 0], [s * 76, 6], [s * 60, 9]], G, { raw: true, w: 5, ink: 'night', lp: 0.7 })
}
