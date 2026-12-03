import { C } from '../kit/palette.js'
import { rng, TAU, lerp } from '../engine/rng.js'
import { ellipse } from '../engine/geom.js'
import { glow, cloud, ridge } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim } from '../kit/space.js'
import { part } from '../kit/mon.js'
import { reshiram, zekrom, U } from '../kit/mon-unova.js'

const AT = [0, -90]
const BR = 116
const hole = roundHole(AT, BR, 'unova')
const H = Math.PI / 2
const SC = 0.8
const RX = -330
const ZX = 330
const FY = 204
const RS = [RX + 160 * SC, FY - 350 * SC]
const ZS = [ZX - 168 * SC, FY - 334 * SC]
const RT = [RX - 158 * SC, FY - 164 * SC]
const ZT = [ZX + 160 * SC, FY - 168 * SC]
const STONE = '#2B2733'
const WALL = '#3F3A4E'
const TOWERS = [[-168, 176, 34], [-104, 132, 30], [104, 132, 30], [168, 176, 34], [0, 96, 60]]

function castle(k) {
  const o = { raw: true, ink: 'white', lp: 0.35 }
  part(k, [[-200, 330], [-200, 210], [200, 210], [200, 330]], STONE, { ...o, w: 14 })
  for (let x = -190; x < 200; x += 28) part(k, [[x, 212], [x, 196], [x + 16, 196], [x + 16, 212]], STONE, { ...o, w: 6, line: false })
  for (const [x, top, w] of TOWERS) {
    part(k, [[x - w / 2, 330], [x - w / 2, top], [x + w / 2, top], [x + w / 2, 330]], x === 0 ? WALL : STONE, { ...o, w: 10 })
    part(k, [[x - w / 2 - 8, top + 2], [x, top - (x === 0 ? 40 : 56)], [x + w / 2 + 8, top + 2]], '#4A3F6A', { ...o, w: 7, lp: 0.5 })
    for (let y = top + 22; y < 300; y += 46) k.scribble([[x - 5, y], [x - 5, y + 16], [x + 5, y + 16], [x + 5, y]], { color: x < 0 ? C.marigold : U.ice, w: 5, p: 1.15, register: 0 })
  }
  k.scribble([[-18, 330], [-18, 262], [0, 244], [18, 262], [18, 330]], { color: C.black, w: 8, p: 1.15, register: 0 })
}

function bolt(q, a, b, F, o) {
  const pts = [a]
  const n = o.n ?? 5
  for (let i = 1; i < n; i++) {
    const u = i / n
    pts.push([lerp(a[0], b[0], u) + (F() - 0.5) * (o.j ?? 30), lerp(a[1], b[1], u) + (F() - 0.5) * (o.j ?? 30)])
  }
  pts.push(b)
  q.wax(pts, { color: '#2443A8', w: (o.w ?? 7) * 2, p: 1, hand: 0, seed: o.seed })
  q.wax(pts, { color: U.volt, w: o.w ?? 7, p: 1.15, hand: 0, seed: o.seed + 2 })
  q.pen(pts, { ink: 'white', w: 3.2, p: 1, hand: 0, seed: o.seed + 1 })
}

export default {
  id: 'unova',
  name: 'Truth and ideals',
  when: 'Unova · the castle',
  mood: 'clash',
  ma: 0,
  ratio: 6,
  center: [0, -20],
  alt: 'Above a dark castle that has torn itself out of the ground, two dragons face each other. On the left a white feathered dragon breathes a stream of fire; on the right a black armored dragon hurls blue lightning. Where fire and lightning meet, a ball of light burns between them.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('halves', { rho: 1 })
    glow(k, AT[0], AT[1], [{ r: 130, color: C.butter, p: 0.9 }, { r: 190, color: C.marigold, p: 0.85 }, { r: 290, color: C.tangerine, p: 0.85 }, { r: 470, color: C.scarlet, p: 0.75 }, { r: 760, color: '#7A2420', p: 0.7 }, { r: 1150, color: '#4A1B1E', p: 0.6 }], { a0: H, a1: 3 * H, r0: 124, r1: 1150, w: 30, mix: 50, len: 180 })
    glow(k, AT[0], AT[1], [{ r: 130, color: U.ice, p: 0.9 }, { r: 190, color: C.sky, p: 0.85 }, { r: 290, color: '#5AA7E0', p: 0.85 }, { r: 470, color: '#3C74C4', p: 0.75 }, { r: 760, color: '#2F4E86', p: 0.7 }, { r: 1150, color: C.navy, p: 0.6 }], { a0: -H, a1: H, r0: 124, r1: 1150, w: 30, mix: 50, len: 180 })
    const R = rng('unova-sky')
    for (let i = 0; i < 12; i++) {
      const left = i < 6
      const x = (left ? -760 : 130) + (i % 6) * 126 + R() * 50
      cloud(k, x, -330 - (i % 2) * 110 - R() * 50, 100 + R() * 50, { color: left ? '#5A2026' : '#27376A', shade: C.black, p: 0.95, n: 4 })
    }
    ridge(k, [[-820, 262], [-560, 244], [-380, 268], [-230, 250], [-200, 262], [200, 262], [230, 250], [380, 268], [560, 244], [820, 262]], 900, { colors: ['#3A3240', '#26222C', '#4A4258'], w: 40, p: 1.1, ps: [1.15, 0.6, 0.35], angle: 4, line: false })
    castle(k)
    for (const [x, y, rot, s] of [[-250, 268, -0.5, 1], [-300, 280, -0.2, 0.7], [250, 268, 0.5, 1], [306, 282, 0.25, 0.7], [-228, 300, -0.8, 0.6], [226, 300, 0.8, 0.6]]) k.at({ x, y, rot, s }, () => part(k, [[-26, 20], [-14, -44], [8, -62], [26, 20]], '#4A4258', { raw: true, w: 9, ink: 'white', lp: 0.35 }))
    for (const [x, y, r] of [[-236, 196, 9], [-282, 150, 6], [-262, 228, 7], [240, 190, 9], [276, 140, 6], [266, 226, 7], [-214, 160, 5], [216, 150, 5]]) {
      k.scribble(ellipse(x, y, r, r * 0.8, 8), { color: '#4A4258', w: 5, p: 1.15, register: 0 })
      k.pen([[x - r, y + r + 4], [x - r, y + r + 18]], { ink: 'white', w: 2, p: 0.5 })
      k.pen([[x + r, y + r + 6], [x + r, y + r + 16]], { ink: 'white', w: 2, p: 0.4 })
    }
    for (const x of [RX, ZX]) k.scribble(ellipse(x, 270, 120, 10, 16), { color: C.black, w: 8, p: 0.9, angle: 2, register: 0.2 })
    S.portal()
    ringVeil(S, 'clash', AT, BR, [C.tangerine, U.volt, U.white])
    ringRim(S, 'clashrim', AT, BR, U.white)
    const A = S.puppet('reshiram', { rho: 1.04, animate: (t, rig) => rig.set('root', { ty: 7 * Math.sin(t * 1.3), rot: 0.02 * Math.sin(t * 0.8) }) })
    A.rig.bone('turn', { at: [RX, FY - 150] })
    A.rig.get('root').at = [RX, FY - 150]
    A.ink.at({ x: RX, y: FY, s: SC }, () => reshiram(A.ink))
    const Z = S.puppet('zekrom', { rho: 1.04, animate: (t, rig) => rig.set('root', { ty: 7 * Math.sin(t * 1.3 + 2), rot: 0.02 * Math.sin(t * 0.8 + 1) }) })
    Z.rig.bone('turn', { at: [ZX, FY - 150] })
    Z.rig.get('root').at = [ZX, FY - 150]
    Z.ink.at({ x: ZX, y: FY, s: SC }, () => zekrom(Z.ink))
    S.live('power', { rho: 1 }, (q, t) => {
      const by = 7 * Math.sin(t * 1.3)
      const zy = 7 * Math.sin(t * 1.3 + 2)
      const a = [RS[0], RS[1] + by]
      const b = [AT[0] - BR - 2, AT[1] + 6]
      const FL = [[C.scarlet, 40, 1], [C.tangerine, 28, 0.8], [C.butter, 16, 0.6], [U.white, 7, 0.35]]
      FL.forEach(([color, w, amp], i) => {
        const pts = []
        for (let j = 0; j <= 8; j++) {
          const u = j / 8
          pts.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * 7 - t * 10 + i * 1.3) * 12 * amp * (0.3 + u)])
        }
        q.wax(pts, { color, w: w * (0.7 + 0.5 * Math.abs(Math.sin(t * 5 + i))), p: 1.15, hand: 0.6, seed: i })
      })
      for (let i = 0; i < 5; i++) {
        const an = Math.PI + (i - 2) * 0.34
        const l = 26 + 16 * Math.sin(t * 6 + i * 2.1)
        const x = AT[0] + Math.cos(an) * (BR + 6)
        const y = AT[1] + Math.sin(an) * (BR + 6)
        q.wax([[x, y], [x - l * 0.5, y + Math.sin(an) * l - 6], [x - l * 0.2, y + Math.sin(an) * l * 1.6 - l * 0.6]], { color: i % 2 ? C.tangerine : C.scarlet, w: 12, p: 1.1, hand: 0.8, seed: 10 + i })
      }
      const n = Math.floor(t * 6)
      const z = [ZS[0], ZS[1] + zy]
      bolt(q, z, [AT[0] + BR + 4, AT[1] - 10], rng('unova-a', n), { seed: 20 })
      if (n % 3 !== 1) bolt(q, [z[0] + 30, z[1] + 120], [AT[0] + BR - 2, AT[1] + 44], rng('unova-b', n), { seed: 24, w: 6 })
      if (n % 4 === 0) {
        const F = rng('unova-c', n)
        bolt(q, [ZT[0], ZT[1] + zy], [ZT[0] - 120 + F() * 200, ZT[1] - 150 - F() * 120], F, { seed: 28, w: 5, n: 5, j: 90 })
      }
      for (let i = 0; i < 6; i++) {
        const an = (i / 6) * TAU + t * 3
        const r = 40 * SC + 5 * Math.sin(t * 7 + i)
        q.pen([[ZT[0] + Math.cos(an) * r, ZT[1] + zy + Math.sin(an) * r], [ZT[0] + Math.cos(an + 0.5) * (r + 9), ZT[1] + zy + Math.sin(an + 0.5) * (r + 9)]], { ink: 'white', w: 2.4, p: 0.9, hand: 0, seed: 40 + i })
      }
      for (let i = 0; i < 4; i++) {
        const l = 26 + 12 * Math.sin(t * 5 + i * 1.9)
        const x = RT[0] - 22 + i * 6
        const y = RT[1] + by - 14 + i * 8
        q.wax([[x, y], [x - l * 0.6, y - 6 + Math.sin(t * 4 + i) * 6], [x - l, y - 12]], { color: i % 2 ? C.marigold : C.tangerine, w: 9, p: 1.1, hand: 0.8, seed: 50 + i })
      }
      for (let i = 0; i < 24; i++) {
        const an = (i / 24) * TAU + t * (i % 2 ? 0.6 : -0.5)
        const r = BR + 20 + 12 * Math.sin(t * 2.4 + i)
        const left = Math.cos(an) < 0
        q.dot(AT[0] + Math.cos(an) * r, AT[1] + Math.sin(an) * r, 3 + (i % 3), { tool: 'wax', color: left ? (i % 2 ? C.butter : C.tangerine) : i % 2 ? U.ice : U.volt, p: 1, seed: 60 + i })
      }
      for (let i = 0; i < 14; i++) {
        const F = rng('unova-dust', i)
        const u = (t * (0.1 + 0.1 * F()) + F()) % 1
        const side = i % 2 ? 1 : -1
        q.dot(side * (210 + F() * 90), lerp(250, 60, u), 3 + F() * 3, { tool: 'wax', color: '#4A4258', p: 1.1 - u, seed: 90 + i })
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 440], [-720, 392], [-560, 450], [-430, 620]], 900, { colors: [C.black, '#3A3240'], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
    ridge(fr, [[430, 620], [560, 450], [720, 392], [900, 440]], 900, { colors: [C.black, '#3A3240'], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
  }
}
