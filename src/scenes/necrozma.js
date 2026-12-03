import { C } from '../kit/palette.js'
import { rng, TAU } from '../engine/rng.js'
import { ellipse, arc } from '../engine/geom.js'
import { glow, ridge, lay, sunRays } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim, stars, twinkles } from '../kit/space.js'
import { part } from '../kit/mon.js'
import { necrozma, necrozmaArm, N } from '../kit/mon-necrozma.js'

const AT = [0, -110]
const BR = 116
const hole = roundHole(AT, BR, 'necrozma')
const GROUND = 236
const NX = 0
const NY = 300
const NS = 1.05
const WALL = '#1A1B3C'
const EDGE = '#2C2F66'
const FRONT = '#0B0A16'
const TOWERS = [[-268, 46, -236], [268, 46, -236], [-392, 70, -330], [392, 70, -330], [-506, 56, -120], [506, 56, -120], [-640, 90, -260], [640, 90, -260], [-760, 70, -40], [760, 70, -40]]
const SRC = [[-268, -250], [268, -250], [-392, -344], [392, -344], [-506, -134], [506, -134], [-420, 60], [420, 60], [-300, 262], [300, 262], [-150, -296], [150, -296], [-520, 250], [520, 250], [-60, -470], [60, -470], [-230, 420], [230, 420]]
const TINT = [C.ivory, C.butter, N.cyan, N.pink]

function tower(k, x, hw, top) {
  const R = rng('necro-tower', x)
  part(k, [[x - hw, GROUND + 10], [x - hw, top + 150], [x - hw * 0.62, top + 130], [x - hw * 0.62, top + 50], [x - hw * 0.24, top + 30], [x - hw * 0.14, top], [x + hw * 0.14, top], [x + hw * 0.24, top + 30], [x + hw * 0.62, top + 50], [x + hw * 0.62, top + 130], [x + hw, top + 150], [x + hw, GROUND + 10]], WALL, { raw: true, w: 14, tint: EDGE, tp: 0.6, cover: 0.5, line: false })
  k.wax([[x, top], [x, top - 56]], { color: WALL, w: 6, p: 1.15, hand: 0.2 })
  k.wax([[x, top + 40], [x, GROUND - 16]], { color: N.cyan, w: 3.4, p: 0.8, hand: 0.2 })
  for (const s of [-1, 1]) k.wax([[x + s * hw * 0.62, top + 56], [x + s * hw * 0.62, top + 126], [x + s * hw, top + 150], [x + s * hw, GROUND]], { color: N.blue, w: 3, p: 0.6, hand: 0.2 })
  for (let y = top + 170; y < GROUND - 20; y += 30) for (const d of [-0.55, 0.5]) if (R() < 0.55) k.wax([[x + d * hw - 6, y], [x + d * hw + 8, y]], { color: R() < 0.3 ? C.butter : N.cyan, w: 3.4, p: 0.6, hand: 0.1 })
  k.dot(x, top - 58, 4, { tool: 'wax', color: C.butter, p: 1.1 })
}

const bend = (a, b, u, side) => {
  const mx = (a[0] + b[0]) / 2 - (b[1] - a[1]) * 0.22 * side
  const my = (a[1] + b[1]) / 2 + (b[0] - a[0]) * 0.22 * side
  const v = 1 - u
  return [v * v * a[0] + 2 * v * u * mx + u * u * b[0], v * v * a[1] + 2 * v * u * my + u * u * b[1]]
}

const rimPoint = (a) => {
  const d = Math.hypot(a[0] - AT[0], a[1] - AT[1])
  return [AT[0] + ((a[0] - AT[0]) / d) * (BR + 8), AT[1] + ((a[1] - AT[1]) / d) * (BR + 8)]
}

export default {
  id: 'necrozma',
  name: 'The one who steals the light',
  when: 'Alola · Ultra Megalopolis',
  mood: 'cosmic',
  ma: 0,
  ratio: 6,
  paper: '#0E0C18',
  center: [0, 10],
  alt: 'In a city of dark towers under a sky with no sun, a black crystal creature with huge clawed arms and a face like a colored prism holds its claws up under a blinding ball of light. Thin streams of light bend out of every tower, lamp and star and flow into the ball.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('city', { rho: 1 })
    glow(k, AT[0], AT[1], [{ r: 300, color: '#4A58A8', p: 0.8 }, { r: 460, color: '#2B3278', p: 0.8 }, { r: 700, color: '#1C1E4C', p: 0.7 }, { r: 1150, color: '#12112A', p: 0.6 }], { r0: 290, r1: 1150, w: 34, mix: 60, len: 220 })
    stars(k, 'necrozma', 70, { r: 2, colors: [C.mist, C.dusk, C.ivory], skip: (x, y) => y > GROUND - 60 || Math.hypot(x - AT[0], y - AT[1]) < 300 })
    part(k, [[-96, GROUND + 10], [-84, -420], [-40, -520], [40, -520], [84, -420], [96, GROUND + 10]], WALL, { raw: true, w: 16, tint: EDGE, tp: 0.6, cover: 0.5, line: false })
    k.wax([[0, -520], [0, -640]], { color: WALL, w: 9, p: 1.15, hand: 0.2 })
    for (const x of [-50, 0, 50]) k.wax([[x * 0.8, -500], [x, -410]], { color: x ? N.blue : N.cyan, w: 3.4, p: 0.7, hand: 0.2 })
    k.scribble(ellipse(AT[0], AT[1], 262, 262, 30), { color: '#6F80C4', w: 30, p: 1.05, angle: 20, register: 0.3 })
    glow(k, AT[0], AT[1], [{ r: 126, color: '#FFFBE8', p: 1 }, { r: 150, color: C.butter, p: 1 }, { r: 186, color: '#F1D9A0', p: 0.95 }, { r: 240, color: '#8F9FD8', p: 0.9 }, { r: 300, color: '#4A58A8', p: 0.85 }], { r0: 122, r1: 300, w: 18, mix: 22, len: 120, pitch: 0.46 })
    for (const [x, hw, top] of [...TOWERS].reverse()) tower(k, x, hw, top)
    sunRays(k, AT[0], AT[1], 126, 196, 30, { color: C.ivory, w: 5, p: 0.95 })
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * TAU + 0.3
      k.wax(arc(AT[0], AT[1], 142 + (i % 3) * 14, a, a + 0.5, 6), { color: [N.pink, N.cyan, N.yellow][i % 3], w: 5, p: 0.85, hand: 0.4 })
    }
    ridge(k, [[-820, GROUND + 4], [-400, GROUND - 2], [0, GROUND + 2], [400, GROUND - 2], [820, GROUND + 4]], 900, { colors: ['#23264F', '#15152E', '#30356E'], w: 40, p: 1.05, ps: [1.1, 0.6, 0.3], line: false })
    for (let i = -8; i <= 8; i++) k.wax([[i * 26, GROUND + 6], [i * 190, 820]], { color: N.blue, w: 3, p: 0.35, hand: 0.3 })
    for (const y of [262, 300, 356, 440, 560, 720]) k.wax([[-820, y], [0, y - 4], [820, y]], { color: N.blue, w: 3, p: 0.3, hand: 0.4 })
    k.scribble(ellipse(0, 300, 230, 40, 22), { color: C.butter, w: 14, p: 0.35, angle: 3, register: 0.4 })
    k.scribble(ellipse(NX, NY + 12, 120, 11, 16), { color: FRONT, w: 7, p: 1, angle: 2, register: 0.2 })
    SRC.forEach((a, i) => {
      const pts = []
      for (let j = 0; j <= 10; j++) pts.push(bend(a, rimPoint(a), j / 10, i % 2 ? 1 : -1))
      k.wax(pts, { color: TINT[i % 4], w: 4, p: 0.5, hand: 0.5 })
    })
    S.portal()
    ringVeil(S, 'ball', AT, BR, [C.butter, '#FFF3B8', '#FFFDF2'])
    ringRim(S, 'ballrim', AT, BR, '#FFFDF2')
    const bob = (t) => 5 * Math.sin(t * 1.3)
    for (const s of [-1, 1]) {
      const W = S.puppet(s < 0 ? 'arml' : 'armr', { rho: 1.03, animate: (t, rig) => rig.set('root', { ty: bob(t), rot: s * (0.03 + 0.04 * Math.sin(t * 1.3 + 1.2)) }) })
      const sh = [NX + s * 66 * NS, NY - 186 * NS]
      W.rig.bone('turn', { at: sh })
      W.rig.get('root').at = sh
      W.ink.at({ x: NX, y: NY, s: NS }, () => necrozmaArm(W.ink, s))
    }
    const B = S.puppet('necrozma', { rho: 1.03, animate: (t, rig) => rig.set('root', { ty: bob(t) }) })
    B.rig.bone('turn', { at: [NX, NY - 120] })
    B.rig.get('root').at = [NX, NY - 120]
    B.ink.at({ x: NX, y: NY, s: NS }, () => necrozma(B.ink))
    S.live('steal', { rho: 1 }, (q, t) => {
      SRC.forEach((a, i) => {
        const b = rimPoint(a)
        const side = i % 2 ? 1 : -1
        for (let j = 0; j < 3; j++) {
          const u = (t * (0.16 + 0.02 * (i % 5)) + j / 3 + i * 0.37) % 1
          const e = u * u
          const p0 = bend(a, b, e, side)
          const p1 = bend(a, b, Math.min(1, e + 0.05 + 0.08 * u), side)
          q.wax([p0, p1], { color: TINT[(i + j) % 4], w: 3 + 4 * u, p: Math.min(1.1, 0.3 + u * 1.4), hand: 0.2, seed: i * 3 + j })
        }
      })
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * TAU + t * 0.35
        const s = 0.5 + 0.5 * Math.sin(t * 3 + i * 2.1)
        const r0 = BR + 10
        const r1 = BR + 26 + 46 * s
        q.pen([[AT[0] + Math.cos(a) * r0, AT[1] + Math.sin(a) * r0], [AT[0] + Math.cos(a) * r1, AT[1] + Math.sin(a) * r1]], { ink: 'white', w: 2.4, p: 0.5 + 0.5 * s, hand: 0, seed: 60 + i })
      }
      twinkles(q, t, [[NX - 18 * NS, NY - 220 * NS + 5 * Math.sin(t * 1.3), 9], [NX + 18 * NS, NY - 220 * NS + 5 * Math.sin(t * 1.3), 9], [NX, NY - 178 * NS + 5 * Math.sin(t * 1.3), 8]], 80)
      SRC.slice(0, 10).forEach(([x, y], i) => {
        const s = 0.5 + 0.5 * Math.sin(t * 2.2 + i * 1.3)
        q.dot(x, y, 3 + 3 * s, { tool: 'wax', color: i % 2 ? C.butter : C.ivory, p: 0.4 + 0.7 * s, seed: 90 + i })
      })
    })
    const fr = S.layer('front', { rho: 1.35 })
    for (const s of [-1, 1]) {
      lay(fr, [[s * 900, 900], [s * 900, 380], [s * 720, 380], [s * 720, 440], [s * 580, 440], [s * 560, 520], [s * 440, 620], [s * 430, 900]], [FRONT, WALL], { w: 34, p: 1.1, ps: [1.15, 0.4] })
      fr.wax([[s * 880, 390], [s * 724, 390], [s * 724, 450], [s * 584, 450]], { color: N.cyan, w: 3, p: 0.5, hand: 0.3 })
      lay(fr, [[s * 900, -900], [s * 500, -900], [s * 560, -560], [s * 700, -470], [s * 900, -500]], [FRONT, WALL], { w: 34, p: 1.1, ps: [1.15, 0.4] })
    }
  }
}
