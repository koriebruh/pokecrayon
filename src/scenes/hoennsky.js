import { C } from '../kit/palette.js'
import { rng, TAU, lerp } from '../engine/rng.js'
import { ellipse } from '../engine/geom.js'
import { bands, ridge, glow, heightAt, grassLine } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim, stars, twinkles, NIGHT } from '../kit/space.js'
import { lati, jirachi, deoxys, DEO_SH, H } from '../kit/mon-hoennsky.js'

const AT = [40, -110]
const BR = 116
const hole = roundHole(AT, BR, 'hoennsky')
const SEA = 196
const TA = -0.47
const DEO = { x: -168, y: -160, s: 0.86 }
const JIR = { x: -200, s: 0.82 }
const LOS = { x: 160, y: 62, s: 0.8, flip: true }
const LAS = { x: 122, y: 158, s: 0.7, flip: true }
const TW = [[-420, -260, 11], [-60, -280, 9], [-330, 20, 9], [-80, 80, 8], [330, 150, 8], [460, -40, 10], [-500, -60, 9], [200, -300, 8]]
const tailPt = (d, off) => [AT[0] + Math.cos(TA) * d - Math.sin(TA) * off, AT[1] + Math.sin(TA) * d + Math.cos(TA) * off]

export default {
  id: 'hoennsky',
  name: 'Wishes and visitors',
  when: 'Hoenn · the night sky',
  mood: 'cosmic',
  ma: 0,
  ratio: 6,
  paper: NIGHT,
  center: [0, -20],
  alt: 'A huge comet with a long pale tail crosses a starry night sky above the sea. On a grassy hill a small white creature with a yellow star-shaped head and teal tags sleeps, its ribbons spread out. A red and white dragon and a blue and white dragon, shaped like jets, fly side by side over the water, and an orange and teal alien with tentacle arms and a purple crystal in its chest comes down from space.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('night', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -330, color: '#141B36', w: 56, p: 0.9, len: 400 },
      { y0: -360, y1: -80, color: C.navy, w: 48, p: 0.95, len: 360 },
      { y0: -110, y1: 110, color: '#35447E', w: 40, p: 0.95, len: 320 },
      { y0: 90, y1: SEA + 6, color: '#4E5A9A', w: 30, p: 0.9, len: 300 }
    ])
    stars(k, 'hoennsky', 170, { r: 3, skip: (x, y) => y > SEA - 14 || Math.hypot(x - AT[0], y - AT[1]) < 190 })
    const R = rng('hoennsky-tail')
    for (const [spread, color, w, p, n] of [[150, H.tail, 30, 0.75, 12], [100, H.cyan, 22, 0.85, 10], [52, C.ivory, 16, 1, 7]]) {
      for (let i = 0; i < n; i++) {
        const u = (i + 0.5) / n - 0.5
        const L = (1 - Math.abs(u) * 0.9) * (700 + R() * 260)
        const off = u * spread * 2
        k.wax([tailPt(40, off * 0.75), tailPt(L * 0.35, off * 1.2), tailPt(L * 0.7, off * 1.9 + (R() - 0.5) * 20), tailPt(L, off * 2.8)], { color, w: w * (0.8 + 0.4 * R()), p: p * (0.85 + 0.2 * R()), hand: 1 })
      }
    }
    for (let i = 0; i < 9; i++) {
      const off = (i - 4) * 22
      k.pen([tailPt(150 + R() * 60, off), tailPt(420 + R() * 300, off * 2.2)], { ink: 'white', w: 2.2, p: 0.6, hand: 0.6 })
    }
    glow(k, AT[0], AT[1], [{ r: 126, color: C.ivory, p: 1.05 }, { r: 150, color: H.cyan, p: 0.95 }, { r: 186, color: H.tail, p: 0.8 }, { r: 226, color: C.navy, p: 0.5 }], { r0: 122, r1: 226, w: 18, mix: 24, len: 120 })
    bands(k, -820, 820, [
      { y0: SEA, y1: SEA + 110, color: '#24407A', w: 24, p: 1.05, len: 320 },
      { y0: SEA + 100, y1: 800, color: '#1C3264', w: 50, p: 1.05, len: 420 },
      { y0: SEA + 4, y1: SEA + 90, color: '#5E7FC0', w: 5, p: 0.7, len: 120, n: 7 }
    ])
    k.pen([[-820, SEA], [820, SEA]], { ink: 'white', w: 2, p: 0.35, hand: 0.3 })
    for (let i = 0; i < 12; i++) {
      const y = SEA + 6 + i * 8
      const hw = 16 + i * 5 + R() * 16
      const x = AT[0] + 30 + (R() - 0.5) * 24
      k.wax([[x - hw, y], [x + hw, y + (R() - 0.5) * 3]], { color: i % 3 ? C.ivory : H.cyan, w: 5, p: 1 - i * 0.05, hand: 0.5 })
    }
    for (const [x, y, w, h] of [[430, SEA, 150, 26], [620, SEA, 190, 44], [-700, SEA, 160, 30]]) ridge(k, [[x - w, y + 2], [x - w * 0.4, y - h], [x + w * 0.3, y - h * 0.7], [x + w, y + 2]], y + 4, { colors: ['#2A3460', '#1B2444'], w: 14, p: 1.05, line: false })
    const hill = ridge(k, [[-830, 150], [-600, 128], [-400, 150], [-212, 166], [-80, 196], [30, 236], [130, 268], [260, 300], [420, 340], [600, 400], [830, 470]], 900, { colors: ['#2C5A5C', '#1F4048', '#16283A'], w: 36, p: 1.1, ps: [1.1, 0.6, 0.5], angle: 6, line: false })
    grassLine(k, [[-600, 132], [-400, 152], [-300, 160]], { colors: ['#3E7A70', '#2C5A5C'], h: 16, density: 0.7 })
    grassLine(k, [[-130, 186], [30, 238], [130, 270], [300, 312]], { colors: ['#3E7A70', '#2C5A5C'], h: 16, density: 0.7 })
    for (let i = 0; i < 40; i++) {
      const x = -780 + R() * 1300
      const y = heightAt(hill.top, x) + 26 + R() * 260
      k.wax([[x, y], [x + 4, y - 12 - R() * 8]], { color: i % 3 ? '#3E7A70' : '#58988A', w: 4, p: 0.8, hand: 0.5 })
    }
    const JY = heightAt(hill.top, JIR.x) + 4 - 54 * JIR.s
    k.scribble(ellipse(JIR.x, JY + 54 * JIR.s, 84, 10, 14), { color: '#12202E', w: 7, p: 1, angle: 3, register: 0.2 })
    S.portal()
    ringVeil(S, 'comet', AT, BR, [H.tail, H.cyan, C.ivory])
    ringRim(S, 'cometrim', AT, BR, C.ivory)
    const dbob = (t) => 12 * Math.sin(t * 0.9) + 5 * Math.sin(t * 0.37)
    S.live('arms', { rho: 1.03 }, (q, t) => {
      const by = dbob(t)
      DEO_SH.forEach(([sx, sy], si) => {
        const s = si ? 1 : -1
        for (let j = 0; j < 2; j++) {
          const pts = []
          for (let i = 0; i <= 7; i++) {
            const u = i / 7
            const sw = Math.sin(t * 2.6 - i * 0.85 + j * Math.PI + si) * 13 * u
            pts.push([DEO.x + (sx + s * (i * 16 + 4 * Math.sin(t * 1.3 + si) * u)) * DEO.s, DEO.y + by + (sy + i * 11 + sw + 10 * u * Math.sin(t * 0.9 + si * 2)) * DEO.s])
          }
          const color = j ? H.teal : H.orange
          q.wax(pts, { color, w: 10, p: 1.15, hand: 0.2, seed: si * 8 + j * 3 })
          q.wax(pts, { color, w: 7, p: 1.15, hand: 0.2, seed: si * 8 + j * 3 + 1 })
        }
      })
      for (let i = 0; i < 5; i++) {
        const u = (t * 0.9 + i * 0.2) % 1
        const x = DEO.x + (i - 2) * 26
        const y = DEO.y + by - 96 - 80 * u - Math.abs(i - 2) * 10
        q.pen([[x, y], [x + 2, y - 34 * (1 - u)]], { ink: 'white', w: 2.2, p: 0.8 * (1 - u), hand: 0, seed: 40 + i })
      }
    })
    const D = S.puppet('deoxys', { rho: 1.03, animate: (t, rig) => rig.set('root', { ty: dbob(t), rot: 0.03 * Math.sin(t * 0.7) }) })
    D.rig.get('root').at = [DEO.x, DEO.y]
    D.ink.at(DEO, () => deoxys(D.ink))
    const J = S.puppet('jirachi', { rho: 1.02, animate: (t, rig) => rig.set('root', { rot: 0.05 * Math.sin(t * 0.8), sy: 1 + 0.025 * Math.sin(t * 1.6) }) })
    J.rig.get('root').at = [JIR.x, JY + 54 * JIR.s]
    J.ink.at({ x: JIR.x, y: JY, s: JIR.s }, () => jirachi(J.ink))
    ;[[LOS, false, 0], [LAS, true, 0.9]].forEach(([P, girl, ph], i) => {
      const L = S.puppet(`lati${i}`, { rho: 1.03, animate: (t, rig) => rig.set('root', { tx: 14 * Math.sin(t * 0.5 + ph), ty: 10 * Math.sin(t * 1.3 + ph), rot: 0.07 * Math.sin(t * 1.3 + ph + 1.2) + 0.1 }) })
      L.rig.get('root').at = [P.x, P.y]
      L.ink.at(P, () => lati(L.ink, girl))
    })
    S.live('sky', { rho: 1 }, (q, t) => {
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU + t * (i % 2 ? 0.6 : -0.45)
        const r = BR + 16 + 10 * Math.sin(t * 2.2 + i * 1.7)
        q.dot(AT[0] + Math.cos(a) * r, AT[1] + Math.sin(a) * r, 2.6 + (i % 3), { tool: 'wax', color: i % 2 ? C.ivory : H.cyan, p: 1.1, seed: i })
      }
      for (let i = 0; i < 22; i++) {
        const F = rng('hoennsky-spark', i)
        const u = (t * (0.1 + 0.12 * F()) + F()) % 1
        const [x, y] = tailPt(120 + u * 620, (F() - 0.5) * (60 + 260 * u))
        q.dot(x, y, 2.2 + 2.6 * F(), { tool: 'wax', color: i % 3 ? C.ivory : H.cyan, p: 1.1 * (1 - u), seed: 20 + i })
      }
      twinkles(q, t, TW, 50)
      for (let i = 0; i < 9; i++) {
        const F = rng('hoennsky-wave', i)
        const x = -40 + F() * 560 + Math.sin(t * 0.6 + i) * 22
        const y = SEA + 10 + F() * 70
        const u = 0.5 + 0.5 * Math.sin(t * 1.4 + i * 2)
        q.wax([[x - 22, y], [x - 7, y - 3 - 2 * u], [x + 7, y - 3 - 2 * u], [x + 22, y]], { color: C.ivory, w: 3.6, p: 0.3 + 0.6 * u, hand: 0.3, seed: 70 + i })
      }
      for (let i = 0; i < 6; i++) {
        const F = rng('hoennsky-wish', i)
        const u = (t * (0.12 + 0.08 * F()) + F()) % 1
        const x = JIR.x - 60 + F() * 120 + Math.sin(t * 1.5 + i) * 8
        const y = lerp(JY - 90, JY - 190, u)
        const l = 7 * Math.sin(u * Math.PI)
        q.pen([[x - l, y], [x + l, y]], { color: C.butter, body: 0.9, w: 2.4, p: 1, hand: 0, seed: 90 + i * 2 })
        q.pen([[x, y - l], [x, y + l]], { color: C.butter, body: 0.9, w: 2.4, p: 1, hand: 0, seed: 91 + i * 2 })
      }
      ;[LOS, LAS].forEach((P, n) => {
        for (let i = 0; i < 4; i++) {
          const u = (t * 0.8 + i / 4) % 1
          const x = P.x + (90 + 90 * u) * P.s * 1.2
          const y = P.y + 10 * Math.sin(t * 1.3 + n * 0.9) + (i - 1.5) * 9 - 8
          q.pen([[x, y], [x + 30 * (1 - u), y - 2]], { ink: 'white', w: 2, p: 0.7 * (1 - u), hand: 0, seed: 110 + n * 4 + i })
        }
      })
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 430], [-720, 390], [-560, 440], [-430, 600]], 900, { colors: ['#16283A', '#101A2A'], w: 34, p: 1.1, ps: [1.15, 0.5], line: false })
    ridge(fr, [[430, 620], [560, 480], [720, 440], [900, 470]], 900, { colors: ['#16283A', '#101A2A'], w: 34, p: 1.1, ps: [1.15, 0.5], line: false })
  }
}
