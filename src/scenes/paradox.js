import { C } from '../kit/palette.js'
import { rng, TAU } from '../engine/rng.js'
import { arc, ellipse } from '../engine/geom.js'
import { bands, ridge, grassLine } from '../kit/paint.js'
import { treeFern, fern, cycad, bush } from '../kit/plants.js'
import { roundHole, ringVeil, ringRim, stars, NIGHT } from '../kit/space.js'
import { part } from '../kit/mon.js'
import { X, walkingWake, gougingFire, ragingBolt, ironLeaves, ironBoulder, ironCrown } from '../kit/mon-paradox.js'

const AT = [0, -70]
const BR = 116
const hole = roundHole(AT, BR, 'paradox')
const GY = 244
const LY = 12
const CYAN = '#6FE0F0'
const NEON = '#FF5FA8'
const CAST = [
  { n: 'bolt', d: ragingBolt, x: -215, y: LY },
  { n: 'wake', d: walkingWake, x: -222, y: GY },
  { n: 'fire', d: gougingFire, x: -78, y: GY },
  { n: 'leaves', d: ironLeaves, x: 215, y: LY, flip: true },
  { n: 'boulder', d: ironBoulder, x: 232, y: GY, flip: true },
  { n: 'crown', d: ironCrown, x: 80, y: GY, flip: true }
]
const at = (c, lx, ly) => [c.x + (c.flip ? -lx : lx), c.y + ly]
const TOWERS = [[262, 64, -310], [330, 70, -250], [420, 90, -380], [530, 80, -200], [620, 110, -460], [740, 90, -300]]

function tower(k, x, w, top, i) {
  part(k, [[x - w / 2, LY], [x - w / 2, top], [x + w / 2, top], [x + w / 2, LY]], '#1C2550', { raw: true, w: 16, line: false })
  for (const sx of [-1, 1]) k.wax([[x + (sx * w) / 2, LY], [x + (sx * w) / 2, top]], { color: '#3A4A8A', w: 3, p: 0.9, hand: 0.2 })
  k.wax([[x - w / 2, top], [x + w / 2, top]], { color: i % 2 ? NEON : CYAN, w: 4, p: 1.1, hand: 0.2 })
  k.wax([[x, top], [x, top - 40]], { color: '#1C2550', w: 5, p: 1.15, hand: 0.2 })
  const R = rng('paradox-tower', i)
  for (let y = top + 24; y < LY - 20; y += 26) {
    if (R() < 0.3) continue
    const a = x - w / 2 + 8 + R() * w * 0.3
    k.wax([[a, y], [a + w * (0.25 + 0.3 * R()), y]], { color: R() < 0.3 ? NEON : R() < 0.5 ? C.butter : CYAN, w: 3.4, p: 0.9, hand: 0.1 })
  }
}

export default {
  id: 'paradox',
  name: 'Out of the time machine',
  when: 'Paldea · Area Zero · the Zero Lab',
  mood: 'lab',
  ma: 0,
  ratio: 6,
  paper: NIGHT,
  center: [0, 0],
  alt: 'A round time machine gate stands between two worlds. On the left a primeval jungle with three ancient beasts: a yellow long-necked one with a purple cloud mane, a blue raptor with a flowing purple mane and an orange horned one with a frill of flame. On the right a cold neon city with three machines: a green and white one with pink blade horns, a gray one with orange blades and a blue one with gold blades.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('worlds', { rho: 1 })
    bands(k, -820, 6, [
      { y0: -800, y1: -480, color: '#F0C27A', w: 54, p: 1.1, len: 380 },
      { y0: -500, y1: -300, color: '#D8D08A', w: 46, p: 1.1, len: 340 },
      { y0: -320, y1: -220, color: '#A9C47A', w: 36, p: 1.05, len: 300 }
    ])
    bands(k, -6, 820, [
      { y0: -800, y1: -420, color: '#0E1430', w: 54, p: 1, len: 380 },
      { y0: -440, y1: -180, color: '#16224A', w: 46, p: 1, len: 340 },
      { y0: -200, y1: LY + 10, color: '#22326E', w: 40, p: 1, len: 320 }
    ])
    stars(k, 'paradox', 170, { r: 3.6, colors: [C.ivory, CYAN], skip: (x, y) => x < 30 || y > -40 || Math.hypot(x - AT[0], y - AT[1]) < 170 })
    ridge(k, [[-540, -290], [-410, -430], [-380, -416], [-350, -434], [-210, -290]], -200, { colors: ['#8FB0A0', '#A9C4A8'], w: 26, p: 1.1, ps: [1.15, 0.5], line: false })
    for (const [x, y, r] of [[-372, -470, 26], [-340, -520, 34], [-290, -570, 44]]) k.scribble(ellipse(x, y, r, r * 0.7, 14), { color: C.ivory, w: 12, p: 0.9, register: 0.3 })
    ridge(k, [[-820, -300], [-680, -340], [-560, -290], [-430, -330], [-310, -280], [-190, -310], [-90, -260], [6, -280]], LY + 10, { colors: [C.pine, '#1F4A3A', C.deep], w: 40, p: 1.1, ps: [1.15, 0.7, 0.3], line: false })
    const R = rng('paradox-jungle')
    for (let i = 0; i < 9; i++) bush(k, -800 + i * 92 + R() * 30, -250 + R() * 60, 60 + R() * 30, { colors: ['#245A44', C.pine], p: 0.9 })
    treeFern(k, -690, LY, 330, { ink: 'night' })
    treeFern(k, -520, LY, 400, { ink: 'night', lean: 0.1 })
    treeFern(k, -370, LY, 300, { ink: 'night', lean: -0.12 })
    TOWERS.forEach(([x, w, top], i) => tower(k, x, w, top, i))
    k.wax([[150, -300], [300, -330], [520, -520]], { color: CYAN, w: 3, p: 0.5, hand: 0.2 })
    ridge(k, [[-820, 0], [-500, LY - 6], [-300, LY], [-146, LY], [-132, 60]], GY + 10, { colors: ['#7C8A6A', C.slate, C.moss], w: 34, p: 1.1, ps: [1.15, 0.5, 0.4], angle: 80, line: false })
    for (const x of [-700, -560, -420, -290, -180]) k.wax([[x, LY + 10], [x + 14, 90], [x - 6, 170], [x + 8, GY]], { color: '#4E5A4A', w: 5, p: 0.7, hand: 1.2 })
    grassLine(k, [[-820, 2], [-500, LY - 4], [-300, LY + 2], [-146, LY + 2]], { colors: [C.leaf, C.moss, C.deep], h: 14, density: 0.9 })
    for (const x of [-170, -260, -152]) k.wax([[x, LY], [x - 6, LY + 40 + (x % 7) * 4], [x + 4, LY + 80 + (x % 5) * 6]], { color: C.deep, w: 4.5, p: 1, hand: 1 })
    part(k, [[146, LY], [820, LY], [820, GY + 10], [146, GY + 10]], '#3A4670', { raw: true, w: 26, tint: '#56659A', tp: 0.5, line: false })
    k.wax([[146, LY], [820, LY]], { color: CYAN, w: 5, p: 1.15, hand: 0.2 })
    k.wax([[146, LY + 4], [146, GY]], { color: CYAN, w: 3, p: 0.8, hand: 0.2 })
    k.wax([[160, 70], [820, 70]], { color: NEON, w: 3, p: 0.9, hand: 0.2 })
    for (let x = 200; x < 820; x += 90) k.pen([[x, LY + 6], [x, GY]], { ink: 'white', w: 2, p: 0.25, hand: 0.2 })
    for (let x = 320; x < 820; x += 180) k.scribble([[x, 100], [x + 50, 100], [x + 50, 150], [x, 150]], { color: '#1C2550', w: 8, p: 1.1, register: 0.2 })
    ridge(k, [[-820, GY + 6], [-400, GY - 2], [6, GY]], 900, { colors: ['#6A5A3A', C.bark, C.moss], w: 40, p: 1.1, ps: [1.15, 0.5, 0.4], angle: 4, line: false })
    ridge(k, [[-6, GY], [400, GY - 2], [820, GY + 6]], 900, { colors: ['#232B52', '#1A2040'], w: 40, p: 1.1, ps: [1.15, 0.5], angle: 4, line: false })
    for (let i = 0; i < 9; i++) k.wax([[10, GY + 14 + i * i * 7], [820, GY + 14 + i * i * 7]], { color: CYAN, w: 2.6, p: 0.55, hand: 0.2 })
    for (let i = 0; i < 9; i++) k.wax([[40 + i * 60, GY + 4], [40 + i * 190, 800]], { color: CYAN, w: 2.6, p: 0.45, hand: 0.2 })
    for (const [x, y, s] of [[-640, 330, 1.3], [-420, 400, 1.5], [-250, 340, 1], [-560, 520, 1.6], [-120, 430, 1.2], [-320, 560, 1.5], [-60, 600, 1.4]]) fern(k, x, y, s, { ink: 'night' })
    cycad(k, -500, GY + 30, 0.8, { ink: 'night' })
    part(k, [[-152, GY + 10], [-152, 40], [0, 40], [0, GY + 10]], '#8F9486', { raw: true, w: 13, tint: C.moss, tp: 0.5, line: false })
    part(k, [[0, GY + 10], [0, 40], [152, 40], [152, GY + 10]], '#5C6A9A', { raw: true, w: 13, tint: '#8FA0D0', tp: 0.4, line: false })
    for (const y of [84, 126, 168, 210]) {
      k.wax([[-150, y], [-2, y]], { color: '#5A6050', w: 3.4, p: 1, hand: 0.4 })
      k.wax([[-150, y + 5], [-2, y + 5]], { color: '#C9CDB8', w: 3, p: 0.9, hand: 0.4 })
      k.wax([[2, y], [150, y]], { color: '#2A3466', w: 3.4, p: 1, hand: 0.1 })
      k.wax([[2, y + 5], [150, y + 5]], { color: CYAN, w: 2.4, p: 0.9, hand: 0.1 })
    }
    k.wax([[0, 50], [0, GY + 8]], { color: C.ivory, w: 5, p: 1, hand: 0.3 })
    k.wax(arc(AT[0], AT[1], 129, Math.PI / 2, Math.PI * 1.5, 30), { color: '#9A9478', w: 21, p: 1.15, hand: 0.3 })
    k.wax(arc(AT[0], AT[1], 129, -Math.PI / 2, Math.PI / 2, 30), { color: '#8F9CC8', w: 21, p: 1.15, hand: 0.3 })
    k.wax(arc(AT[0], AT[1], 129, Math.PI / 2, Math.PI * 1.5, 30), { color: '#9A9478', w: 17, p: 1.15, hand: 0.3 })
    k.wax(arc(AT[0], AT[1], 129, -Math.PI / 2, Math.PI / 2, 30), { color: '#8F9CC8', w: 17, p: 1.15, hand: 0.3 })
    k.pen(ellipse(AT[0], AT[1], 140, 140, 44), { closed: true, ink: 'night', w: 2.6, p: 0.8 })
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU + 0.2
      const left = Math.cos(a) < 0
      k.pen([[AT[0] + Math.cos(a) * 121, AT[1] + Math.sin(a) * 121], [AT[0] + Math.cos(a) * 138, AT[1] + Math.sin(a) * 138]], { ink: 'night', w: 2.2, p: 0.6 })
      k.dot(AT[0] + Math.cos(a + 0.2) * 130, AT[1] + Math.sin(a + 0.2) * 130, 3.4, { tool: 'wax', color: left ? C.marigold : CYAN, p: 1.15 })
    }
    for (const [a0, a1, r] of [[2.0, 3.0, 134], [3.2, 4.3, 126], [2.6, 3.6, 141]]) k.wax(arc(AT[0], AT[1], r, a0, a1, 12).map(([x, y], j) => [x + (j % 2 ? 4 : -4), y]), { color: j3(r), w: 4.5, p: 1.05, hand: 1 })
    for (const a of [2.3, 2.9, 3.5, 4.0]) k.dot(AT[0] + Math.cos(a) * 136, AT[1] + Math.sin(a) * 136, 4, { tool: 'wax', color: C.leaf, p: 1.15 })
    for (const [x0, x1] of [[112, 150], [96, 170]]) {
      k.wax([[x0, AT[1] + 70], [x1 - 10, 40], [x1, LY + 2]], { color: '#141A36', w: 6, p: 1.15, hand: 0.6 })
      k.wax([[x0, AT[1] + 70], [x1 - 10, 40], [x1, LY + 2]], { color: CYAN, w: 2, p: 0.8, hand: 0.6 })
    }
    for (const c of CAST) k.scribble(ellipse(c.x, c.y + 3, 62, 7, 14), { color: c.flip ? '#10142C' : '#2E3A2A', w: 6, p: 1, angle: 2, register: 0.2 })
    S.portal()
    ringVeil(S, 'gate', AT, BR, ['#3A4AA0', CYAN, C.ivory])
    ringRim(S, 'gaterim', AT, BR, C.ivory)
    const P = S.puppet('six', {
      rho: 1.03,
      animate: (t, rig) => CAST.forEach((c, i) => rig.set(c.n, { sy: 1 + 0.022 * Math.sin(t * 1.5 + i * 1.3), rot: 0.018 * Math.sin(t * 0.9 + i * 2.1) }))
    })
    P.rig.bone('turn', { at: [0, 0] })
    for (const c of CAST) {
      P.rig.bone(c.n, { at: [c.x, c.y] })
      P.ink.bind(P.rig.rigid(c.n), () => P.ink.at({ x: c.x, y: c.y, flip: c.flip }, () => c.d(P.ink)))
    }
    S.live('gatefx', { rho: 1 }, (q, t) => {
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * TAU + t * (i % 2 ? 0.7 : -0.5)
        const r = BR - 2 + 5 * Math.sin(t * 2.2 + i * 1.7)
        q.dot(AT[0] + Math.cos(a) * r, AT[1] + Math.sin(a) * r, 3 + (i % 2), { tool: 'wax', color: Math.cos(a) < 0 ? C.butter : CYAN, p: 1, seed: i })
      }
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * TAU + 0.4
        const on = Math.sin(t * 3 - i * 0.8) > 0.3
        if (on) q.dot(AT[0] + Math.cos(a) * 130, AT[1] + Math.sin(a) * 130, 4.4, { tool: 'wax', color: C.ivory, p: 1.1, seed: 20 + i })
      }
      for (let i = 0; i < 12; i++) {
        const F = rng('paradox-fly', i)
        const x = -600 + F() * 560 + Math.sin(t * 0.6 + i * 2) * 20
        const y = -240 + F() * 520 + Math.cos(t * 0.8 + i) * 14
        const s = 0.5 + 0.5 * Math.sin(t * 2 + i * 1.9)
        if (s > 0.3) q.dot(x, y, 2 + 2 * s, { tool: 'wax', color: C.butter, p: s, seed: 40 + i })
      }
      TOWERS.forEach(([x, w, top], i) => {
        if (Math.sin(t * 1.4 + i * 2.2) > 0) q.dot(x, top - 42, 3.4, { tool: 'wax', color: C.scarlet, p: 1.1, seed: 60 + i })
        const y = top + 30 + ((t * 30 + i * 50) % Math.max(40, LY - top - 60))
        q.wax([[x - w / 2 + 6, y], [x + w / 2 - 6, y]], { color: CYAN, w: 2.4, p: 0.7, hand: 0, seed: 70 + i })
      })
      const u = (t * 0.25) % 1
      q.wax([[160 + u * 640, 70], [200 + u * 640, 70]], { color: C.ivory, w: 4, p: 1, hand: 0, seed: 80 })
    })
    S.live('beastfx', { rho: 1.03 }, (q, t) => {
      const frame = Math.floor(t * 6)
      const [bolt, wake, fire, leaves, boulder, crown] = CAST
      for (let i = 0; i < 4; i++) {
        const D = rng('paradox-zap', i, frame)
        if (D() < 0.4) continue
        const [x, y] = at(bolt, [-34, 4, 26, -66][i], [-96, -108, -176, -44][i])
        const dx = (D() - 0.5) * 30
        q.pen([[x, y], [x + dx * 0.3 + 6, y - 9], [x + dx * 0.5 - 5, y - 16], [x + dx, y - 28]], { color: i % 2 ? C.ivory : '#FFF08A', body: 0.9, w: 2.6, p: 1, hand: 0, seed: i })
      }
      for (let i = 0; i < 8; i++) {
        const a = -Math.PI * 1.08 + (i / 7) * Math.PI * 1.06
        const r = (i % 2 ? 40 : 50) + 4 + 7 * Math.sin(t * 6 + i * 2.1)
        const [x, y] = at(fire, 40 + Math.cos(a) * r, -60 + Math.sin(a) * r)
        q.dot(x, y, 3.4, { tool: 'wax', color: i % 2 ? C.butter : C.marigold, p: 1.1, seed: 10 + i })
      }
      for (let i = 0; i < 2; i++) {
        const ph = t * 2 + i * 1.6
        const pts = [0, 1, 2, 3].map((j) => at(wake, 20 - j * 18, -108 + i * 10 + Math.sin(ph + j * 1.1) * 4))
        q.wax(pts, { color: X.lilac, w: 3, p: 0.9, hand: 0.2, seed: 20 + i })
      }
      const tips = [[leaves, 4, -144, X.pink], [leaves, 30, -148, X.pink], [boulder, 84, -84, X.amber], [boulder, 72, -100, X.amber], [crown, -8, -144, X.gold], [crown, 20, -152, X.gold]]
      tips.forEach(([c, lx, ly, color], i) => {
        const s = 0.5 + 0.5 * Math.sin(t * 2.4 + i * 1.4)
        const [x, y] = at(c, lx, ly)
        q.dot(x, y, 2.5 + 2.5 * s, { tool: 'wax', color, p: 0.6 + 0.5 * s, seed: 30 + i })
        if (s > 0.55) {
          q.pen([[x - 8 * s, y], [x + 8 * s, y]], { ink: 'white', w: 2, p: s, hand: 0, seed: 40 + i * 2 })
          q.pen([[x, y - 8 * s], [x, y + 8 * s]], { ink: 'white', w: 2, p: s, hand: 0, seed: 41 + i * 2 })
        }
      })
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 430], [-720, 380], [-560, 440], [-430, 620]], 900, { colors: [C.pine, '#1F4A3A'], w: 34, p: 1.1, ps: [1.15, 0.5], line: false })
    fern(fr, -700, 420, 1.8, { ink: 'night' })
    part(fr, [[440, 900], [470, 470], [620, 400], [900, 400], [900, 900]], '#141A36', { raw: true, w: 30, line: false })
    fr.wax([[470, 470], [620, 400], [900, 400]], { color: CYAN, w: 5, p: 1.1, hand: 0.2 })
    fr.wax([[520, 520], [900, 520]], { color: NEON, w: 4, p: 1, hand: 0.2 })
  }
}

function j3(r) {
  return r > 138 ? C.leaf : r > 130 ? C.deep : C.moss
}
