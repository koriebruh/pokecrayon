import { C } from '../kit/palette.js'
import { rng, TAU } from '../engine/rng.js'
import { ellipse, arc, spline } from '../engine/geom.js'
import { bands, ridge, glow, grassLine } from '../kit/paint.js'
import { conifer } from '../kit/plants.js'
import { roundHole, ringVeil, ringRim, stars, twinkles, NIGHT } from '../kit/space.js'
import { part } from '../kit/mon.js'
import { snorlax, gengar, dragonite, gyarados, F, SNOOZE } from '../kit/mon-kantofav.js'

const AT = [0, -146]
const BR = 116
const hole = roundHole(AT, BR, 'kantofav')
const HOR = 66
const SN = { x: 40, y: 240, s: 0.92 }
const GE = { x: 226, y: 246, s: 0.84 }
const DR = { x: 205, y: -118, s: 0.78 }
const GY = { x: -222, y: 196, s: 0.68 }
const POND = [-206, 204, 140, 36]
const LILAC = '#9A7FC8'
const WALL = '#C9C2D8'
const DARK = '#141A30'
const TW = [[-420, -260, 11], [-300, -120, 9], [-480, -60, 10], [140, -290, 10], [420, -270, 12], [470, -120, 9], [-200, -300, 9], [360, -20, 8]]
const nose = [SN.x + SNOOZE[0] * SN.s, SN.y + SNOOZE[1] * SN.s]

function house(k, x, w, h) {
  part(k, [[x - w / 2, HOR + 4], [x - w / 2, HOR - h], [x + w / 2, HOR - h], [x + w / 2, HOR + 4]], WALL, { raw: true, w: 8, tint: C.dusk, tp: 0.5, ink: 'night', lp: 0.5 })
  part(k, [[x - w * 0.62, HOR - h + 2], [x - w * 0.3, HOR - h - w * 0.4], [x + w * 0.3, HOR - h - w * 0.4], [x + w * 0.62, HOR - h + 2]], LILAC, { raw: true, w: 7, ink: 'white', lp: 0.4 })
  for (const dx of [-0.22, 0.22]) k.scribble([[x + dx * w - 6, HOR - h * 0.3], [x + dx * w - 6, HOR - h * 0.72], [x + dx * w + 6, HOR - h * 0.72], [x + dx * w + 6, HOR - h * 0.3]], { color: C.butter, w: 5, p: 1.15, register: 0 })
}

function tower(k, x) {
  for (let i = 0; i < 4; i++) {
    const hw = 34 - i * 5
    const y = HOR - i * 42
    part(k, [[x - hw, y + 4], [x - hw + 3, y - 38], [x + hw - 3, y - 38], [x + hw, y + 4]], '#6E5E9A', { raw: true, w: 9, tint: C.navy, tp: 0.4, cover: 0.5, line: false })
    k.wax([[x - hw - 6, y - 38], [x + hw + 6, y - 38]], { color: LILAC, w: 7, p: 1.15, hand: 0.3 })
    for (const dx of [-0.45, 0.45]) k.scribble([[x + dx * hw - 4, y - 8], [x + dx * hw - 4, y - 26], [x + dx * hw + 4, y - 26], [x + dx * hw + 4, y - 8]], { color: i % 2 ? C.butter : C.marigold, w: 4, p: 1.15, register: 0 })
  }
  part(k, [[x - 22, HOR - 164], [x, HOR - 214], [x + 22, HOR - 164]], LILAC, { raw: true, w: 7, ink: 'white', lp: 0.4 })
}

export default {
  id: 'kantofav',
  name: 'Old friends',
  when: 'Kanto · Lavender Town road at night',
  mood: 'meadow',
  ma: 0,
  ratio: 6,
  paper: NIGHT,
  center: [0, -20],
  alt: 'A quiet road at night under a huge full moon, with a small town of lilac roofs and a tower in the distance. A huge round teal creature with a cream belly sleeps on its back right across the road. A grinning purple ghost with red eyes pops out of its shadow, an orange dragon with small wings flies past carrying a letter bag, and a blue sea serpent with a gaping mouth rises from a pond.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('night', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -330, color: '#18203E', w: 54, p: 0.95, len: 420 },
      { y0: -360, y1: -120, color: C.navy, w: 46, p: 0.95, len: 380 },
      { y0: -150, y1: HOR + 10, color: '#463E7E', w: 38, p: 0.95, len: 340 },
      { y0: -10, y1: HOR + 6, color: '#6A5A9A', w: 22, p: 0.6, len: 280, n: 3 }
    ])
    stars(k, 'kantofav', 150, { r: 3, skip: (x, y) => y > HOR - 30 || Math.hypot(x - AT[0], y - AT[1]) < 236 })
    glow(k, AT[0], AT[1], [{ r: 126, color: C.ivory, p: 1 }, { r: 150, color: C.butter, p: 0.8 }, { r: 190, color: C.dusk, p: 0.7 }, { r: 230, color: '#3A4A80', p: 0.5 }], { r0: 122, r1: 232, w: 18, mix: 26, len: 120 })
    ridge(k, [[-820, 30], [-640, -10], [-460, 30], [-280, 6], [-80, 40], [140, 20], [330, 44], [560, 4], [820, 36]], HOR + 30, { colors: ['#3A3468', '#2A2A56'], w: 26, p: 1.05, ps: [1.1, 0.5], line: false })
    const R = rng('kantofav-land')
    for (const [x, h] of [[-560, 150], [-492, 190], [-424, 140], [-372, 170], [-640, 180], [-720, 150], [640, 170], [720, 150]]) conifer(k, x, HOR + 14, h, { colors: ['#1C3A3A', '#24484A'], trunk: '#2A2630', line: false, needles: false })
    tower(k, 404)
    for (const [x, w, h] of [[284, 50, 34], [340, 44, 30], [470, 52, 36], [540, 46, 30], [226, 40, 26]]) house(k, x, w, h)
    bands(k, -820, 820, [
      { y0: HOR, y1: 170, color: '#2E5A4C', w: 30, p: 1.05, len: 340 },
      { y0: 150, y1: 820, color: '#28503F', w: 46, p: 1.05, len: 420 },
      { y0: HOR + 6, y1: 800, color: C.pine, w: 36, p: 0.5, len: 360, n: 12 },
      { y0: HOR + 4, y1: 130, color: '#4A7A62', w: 12, p: 0.5, len: 220, n: 3 }
    ])
    const left = spline([[176, HOR + 2], [130, 104], [10, 160], [-150, 256], [-330, 420], [-430, 820]], false, 8)
    const right = spline([[204, HOR + 2], [200, 104], [180, 160], [236, 256], [380, 420], [480, 820]], false, 8)
    const road = [...left, ...right.slice().reverse()]
    k.scribble(road, { color: '#8E88A6', w: 26, p: 1.1, angle: 4, register: 0.1 })
    k.scribble(road, { color: '#8E88A6', w: 22, p: 1.1, angle: 80, register: 0.1 })
    k.scribble(road, { color: C.mist, w: 14, p: 0.35, angle: -12, register: 0.3, coverage: 0.6 })
    k.pen(left, { ink: 'white', w: 2.4, p: 0.4 })
    k.pen(right, { ink: 'white', w: 2.4, p: 0.4 })
    for (let i = 0; i < 14; i++) {
      const y = 300 + R() * 480
      const x = -200 + R() * 500
      k.wax([[x, y], [x + 30 + R() * 40, y + 3]], { color: '#6E6890', w: 6, p: 0.6, hand: 0.8 })
    }
    const pond = ellipse(POND[0], POND[1], POND[2], POND[3], 26)
    part(k, pond, '#2B4C8C', { raw: true, w: 16, angle: 2, tint: C.navy, tp: 0.5, cover: 0.5, ink: 'white', lp: 0.35 })
    for (const [dx, dy, l] of [[-70, -12, 60], [50, 14, 70], [-30, 20, 50], [84, -8, 40]]) k.wax([[POND[0] + dx - l / 2, POND[1] + dy], [POND[0] + dx + l / 2, POND[1] + dy - 1]], { color: C.butter, w: 4, p: 0.8, hand: 0.6 })
    grassLine(k, [[-360, 214], [-300, 236], [-206, 244], [-110, 236], [-60, 216]], { h: 22, colors: ['#3F7D62', C.pine], w: 5, density: 0.9 })
    for (let i = 0; i < 60; i++) {
      const x = -780 + R() * 1560
      const y = HOR + 30 + R() * 700
      const onRoad = y > 100 && x > -120 - (y - 100) * 0.8 && x < 220 + (y - 250) * 0.6
      if (onRoad) continue
      k.wax([[x, y], [x + 4 - R() * 8, y - 12 - R() * 10]], { color: R() < 0.5 ? '#3F7D62' : '#1C3A3A', w: 4.5, p: 0.9, hand: 0.4 })
      if (i % 4 === 0) k.dot(x + 8, y - 4, 3.4, { tool: 'wax', color: i % 8 ? LILAC : C.ivory, p: 1.1 })
    }
    k.scribble(ellipse(SN.x + 30, SN.y + 8, 200, 20, 20), { color: DARK, w: 10, p: 1.1, angle: 3, register: 0.2 })
    S.portal()
    ringVeil(S, 'moon', AT, BR, [C.butter, C.ivory, C.mist])
    ringRim(S, 'moonrim', AT, BR, C.ivory)
    const GP = S.puppet('gyarados', {
      rho: 1.03,
      animate: (t, rig) => {
        rig.set('root', { rot: 0.03 * Math.sin(t * 0.9), sy: 1 + 0.02 * Math.sin(t * 1.3) })
        rig.set('head', { rot: 0.08 * Math.sin(t * 1.3 + 1) })
      }
    })
    GP.rig.get('root').at = [GY.x, GY.y]
    GP.rig.bone('head', { at: [GY.x + 40 * GY.s, GY.y - 216 * GY.s] })
    GP.ink.at(GY, () => gyarados(GP.ink, (fn) => GP.ink.bind(GP.rig.rigid('head'), fn)))
    const SP = S.puppet('snorlax', { rho: 1.03, animate: (t, rig) => rig.set('root', { sy: 1 + 0.035 * Math.sin(t * 1.1), sx: 1 - 0.008 * Math.sin(t * 1.1) }) })
    SP.rig.bone('turn', { at: [SN.x, SN.y] })
    SP.rig.get('root').at = [SN.x, SN.y]
    SP.ink.at(SN, () => snorlax(SP.ink))
    const EP = S.puppet('gengar', { rho: 1.03, animate: (t, rig) => rig.set('root', { ty: -2 - 7 * Math.sin(t * 1.7), rot: 0.06 * Math.sin(t * 2.3) }) })
    EP.rig.bone('turn', { at: [GE.x, GE.y - 40] })
    EP.rig.get('root').at = [GE.x, GE.y - 40]
    EP.ink.at(GE, () => gengar(EP.ink))
    const DP = S.puppet('dragonite', {
      rho: 1.02,
      animate: (t, rig) => {
        rig.set('root', { ty: 10 * Math.sin(t * 1.4), tx: 8 * Math.sin(t * 0.7), rot: 0.04 * Math.sin(t * 1.4 + 1) })
        rig.set('wing', { rot: 0.3 * Math.sin(t * 7), sy: 1 - 0.14 * (Math.sin(t * 7) + 1) })
      }
    })
    DP.rig.get('root').at = [DR.x, DR.y]
    DP.rig.bone('wing', { at: [DR.x + 18 * DR.s, DR.y - 36 * DR.s] })
    DP.ink.at(DR, () => dragonite(DP.ink, (name, fn) => DP.ink.bind(DP.rig.rigid(name), fn)))
    const sh = S.layer('shade', { rho: 1.03 })
    sh.scribble(ellipse(GE.x, GE.y + 16, 92, 15, 16), { color: DARK, w: 9, p: 1.15, angle: 3, register: 0.1 })
    sh.scribble(ellipse(GE.x, GE.y + 16, 92, 15, 16), { color: DARK, w: 9, p: 1.15, angle: 70, register: 0.1 })
    sh.scribble(ellipse(GE.x - 4, GE.y + 14, 70, 8, 14), { color: F.ghostDark, w: 5, p: 0.8, angle: 3, register: 0.3 })
    for (const dx of [-0.2, 0.3]) sh.scribble(ellipse(GY.x + dx * 150, GY.y + 16, 62, 10, 14), { color: '#2B4C8C', w: 8, p: 1.15, angle: 2, register: 0.2 })
    S.live('alive', { rho: 1.03 }, (q, t) => {
      twinkles(q, t, TW, 0)
      for (let i = 0; i < 4; i++) {
        const u = (t * 0.3 + i / 4) % 1
        const cx = GY.x + (i % 2 ? 70 : -10)
        q.wax(arc(cx, GY.y + 14, 40 + 60 * u, 0.2, Math.PI - 0.2, 10, 8 + 12 * u), { color: i % 2 ? C.mist : C.ivory, w: 3.4, p: 1 - u, hand: 0.3, seed: 20 + i })
      }
      for (let i = 0; i < 8; i++) {
        const D = rng('kantofav-drip', i)
        const u = (t * (0.5 + 0.4 * D()) + D()) % 1
        const dx = GY.x - 40 + D() * 150
        const dy = GY.y - 150 + D() * 60 + u * 130
        q.wax([[dx, dy], [dx, dy + 12]], { color: C.mist, w: 3, p: 1 - u * 0.7, hand: 0, seed: 30 + i })
      }
      const b = 0.5 + 0.5 * Math.sin(t * 1.1 - 0.6)
      const r = 7 + 15 * b
      q.ellipse(nose[0] + r * 0.8, nose[1] - r * 0.8, r, r, { tool: 'wax', color: C.mist, w: 3.4, p: 0.95, seed: 40 })
      q.wax(arc(nose[0] + r * 0.8, nose[1] - r * 0.8, r * 0.6, -2.4, -1.2, 4), { color: C.ivory, w: 2.6, p: 1, hand: 0.2, seed: 41 })
      for (let i = 0; i < 3; i++) {
        const u = (t * 0.22 + i / 3) % 1
        const x = SN.x - 40 + i * 14 + Math.sin(t + i * 2) * 8 - 50 * u
        const y = SN.y - 150 - 110 * u
        q.ellipse(x, y, 5 + 7 * u, 5 + 7 * u, { tool: 'wax', color: C.mist, w: 2.6, p: 0.9 * (1 - u), seed: 44 + i })
      }
      for (let i = 0; i < 16; i++) {
        const D = rng('kantofav-fly', i)
        const x = -460 + D() * 920 + Math.sin(t * (0.3 + D() * 0.4) + i) * 40
        const y = 60 + D() * 150 + Math.sin(t * (0.5 + D() * 0.5) + i * 2) * 18
        const a = 0.5 + 0.5 * Math.sin(t * (1.5 + D()) + i * 3)
        if (a < 0.35) continue
        q.dot(x, y, 3 + 2 * a, { tool: 'wax', color: i % 3 ? C.butter : '#C8F08A', p: a * 1.1, seed: 50 + i })
      }
      for (let i = 0; i < 5; i++) {
        const u = (t * 0.25 + i / 5) % 1
        const x = GE.x - 70 + i * 34 + Math.sin(t * 1.3 + i) * 6
        q.wax([[x, GE.y + 2 - 10 * u], [x + 6 * Math.sin(t * 2 + i), GE.y - 12 - 26 * u], [x - 4, GE.y - 22 - 40 * u]], { color: F.ghost, w: 5 * (1 - u) + 1.5, p: 0.9 * (1 - u), hand: 0.5, seed: 70 + i })
      }
      for (let i = 0; i < 6; i++) {
        const u = (t * 0.6 + i / 6) % 1
        q.pen([[DR.x + 110 + u * 120, DR.y - 30 + i * 22 + 10 * Math.sin(t * 1.4)], [DR.x + 150 + u * 120, DR.y - 32 + i * 22 + 10 * Math.sin(t * 1.4)]], { ink: 'white', w: 2.2, p: 0.7 * (1 - u), hand: 0.2, seed: 80 + i })
      }
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * TAU + t * 0.2
        const s = 0.5 + 0.5 * Math.sin(t * 1.6 + i * 2.2)
        q.wax([[AT[0] + Math.cos(a) * (BR + 16), AT[1] + Math.sin(a) * (BR + 16)], [AT[0] + Math.cos(a) * (BR + 26 + 14 * s), AT[1] + Math.sin(a) * (BR + 26 + 14 * s)]], { color: C.ivory, w: 3.4, p: 0.5 + 0.5 * s, hand: 0.2, seed: 90 + i })
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 440], [-720, 396], [-560, 450], [-430, 600]], 900, { colors: ['#14302E', '#1C3A3A'], w: 34, p: 1.1, ps: [1.15, 0.5], line: false })
    ridge(fr, [[430, 600], [560, 450], [720, 396], [900, 440]], 900, { colors: ['#14302E', '#1C3A3A'], w: 34, p: 1.1, ps: [1.15, 0.5], line: false })
  }
}
