import { C } from '../kit/palette.js'
import { rng, TAU, lerp } from '../engine/rng.js'
import { ellipse, rect } from '../engine/geom.js'
import { bands, glow, spiral, ridge } from '../kit/paint.js'
import { roundHole, ringRim, stars } from '../kit/space.js'
import { part } from '../kit/mon.js'
import { mewtwo } from '../kit/mon-kanto.js'

const AT = [0, -40]
const BR = 116
const hole = roundHole(AT, BR, 'kanto')
const FLOOR = 250
const WALL = '#46506E'
const WALL2 = '#343D58'
const METAL = '#6C7890'
const DARK = '#1A1D2A'
const PSY = '#8FA0F5'
const FIRES = [[-505, 262, 1.1], [468, 266, 1], [150, 292, 0.6]]
const ENDS = [[-408, -104], [236, -214]]
const o = { ink: 'white', lp: 0.45 }

function tank(k, x, w, h, s) {
  const yb = FLOOR + 6
  const t = yb - h
  const g = [[x - w / 2, yb - 30], [x - w / 2, t + 50], [x - w / 4, t + 110], [x - w / 8, t + 20], [x + w / 8, t + 84], [x + w / 4, t], [x + w / 2, t + 70], [x + w / 2, yb - 30]]
  k.scribble(g, { color: C.lagoon, w: 10, p: 0.28, angle: 80, register: 0.1 })
  k.scribble(rect(x - w / 2, yb - 30 - h * 0.28, w, h * 0.28), { color: C.teal, w: 10, p: 1, angle: 4, register: 0.1 })
  k.wax([[x - w / 2 + 6, yb - 30 - h * 0.28], [x, yb - 36 - h * 0.28], [x + w / 2 - 6, yb - 30 - h * 0.28]], { color: C.mist, w: 4, p: 0.9 })
  k.pen(g, { ink: 'white', w: 2.8, p: 0.85 })
  k.pen([[x - w / 2 + 14, yb - 50], [x - w / 2 + 14, t + 90]], { ink: 'white', w: 2.4, p: 0.6 })
  k.pen([[x - w / 2 + 24, yb - 80], [x - w / 2 + 24, t + 150]], { ink: 'white', w: 2, p: 0.4 })
  k.pen([[x + w / 8, t + 84], [x + w / 6, t + 150], [x + w / 12, t + 200], [x + w / 5, t + 250]], { ink: 'white', w: 2, p: 0.6 })
  part(k, rect(x - w / 2 - 14, yb - 32, w + 28, 38), METAL, { raw: true, w: 9, tint: DARK, tp: 0.5, cover: 0.4, ...o })
  for (let i = 0; i < 3; i++) k.scribble(ellipse(x - 30 + i * 30, yb - 13, 5, 5, 8), { color: i === 1 ? C.scarlet : C.marigold, w: 3, p: 1.15, register: 0 })
  k.scribble(ellipse(x - w * 0.5 * s, yb + 34, w * 0.6, 12, 16), { color: C.teal, w: 8, p: 0.8, angle: 3, register: 0.2 })
  for (let i = 0; i < 5; i++) {
    const sx = x - w * s * (0.5 + i * 0.22) + (i % 2) * 20
    const sy = yb + 14 + (i % 3) * 16
    part(k, [[sx, sy], [sx + 16, sy - 12 - (i % 2) * 8], [sx + 24, sy + 4]], C.mist, { raw: true, w: 4, ink: 'white', lp: 0.7 })
  }
}

function cable(k, pts, color = DARK) {
  k.wax(pts, { color, w: 7, p: 1.15, hand: 1.2 })
  k.pen(pts.map(([x, y]) => [x - 1, y - 3]), { ink: 'white', w: 1.8, p: 0.3 })
}

export default {
  id: 'kanto',
  name: 'The one that was made',
  when: 'Kanto · Cinnabar lab',
  mood: 'lab',
  ma: 0,
  ratio: 6,
  paper: '#1C2033',
  alt: 'Night, in the wreck of a laboratory. The roof is torn open to the stars, a glass tank lies shattered, cables spark and small fires burn. A tall pale creature with a long purple tail floats above the floor and raises a crackling ball of blue-violet energy.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('lab', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -190, color: '#1F2B58', w: 54, p: 0.9, len: 420 },
      { y0: -500, y1: -200, color: C.navy, w: 40, p: 0.5, len: 320, n: 5 },
      { y0: -215, y1: FLOOR, color: WALL, w: 46, p: 0.95, len: 380 },
      { y0: -200, y1: FLOOR, color: WALL2, w: 36, p: 0.5, len: 300, n: 7 },
      { y0: FLOOR, y1: 800, color: '#565062', w: 46, p: 0.95, len: 400 },
      { y0: FLOOR + 20, y1: 800, color: '#353242', w: 34, p: 0.55, len: 300, n: 9 }
    ])
    const L = [[-820, -800], [-470, -800], [-420, -600], [-486, -450], [-400, -330], [-440, -215], [-820, -215]]
    const Rw = [[820, -800], [500, -800], [440, -560], [520, -420], [450, -310], [476, -215], [820, -215]]
    const sky = [[-440, -800], [476, -800], [476, -215], [380, -186], [300, -232], [214, -168], [150, -204], [-120, -214], [-230, -226], [-320, -210], [-384, -170], [-440, -215]]
    k.scribble(sky, { color: '#16204A', w: 26, p: 1.15, angle: 6, register: 0 })
    k.scribble(sky, { color: C.navy, w: 20, p: 0.45, angle: -20, register: 0.2 })
    const T = rng('kanto-stars')
    for (let i = 0; i < 90; i++) {
      const x = -420 + T() * 880
      const y = i < 34 ? -318 + T() * 84 : -800 + T() * 480
      const r = 2.2 + T() * 2.4
      k.dot(x, y, r, { tool: 'wax', color: T() < 0.3 ? C.butter : C.ivory, p: 1.1 })
    }
    k.wax(sky.slice(2), { color: '#5D6A8E', w: 6, p: 0.9, hand: 1.4 })
    for (const w of [L, Rw]) {
      k.scribble(w, { color: WALL, w: 30, p: 1.05, angle: 84, register: 0.1 })
      k.scribble(w, { color: WALL2, w: 24, p: 0.5, angle: 10, register: 0.3 })
      k.wax(w.slice(1, 6), { color: '#5D6A8E', w: 6, p: 0.9, hand: 1.2 })
    }
    for (const [a, b] of [[[-450, -560], [-230, -262]], [[500, -470], [296, -250]], [[-640, -330], [-360, -240]]]) {
      k.wax([a, b], { color: DARK, w: 18, p: 1.15, hand: 0.5 })
      k.wax([[a[0], a[1] - 8], [b[0], b[1] - 8]], { color: METAL, w: 4, p: 0.8, hand: 0.4 })
    }
    for (const x of [-610, -390, 200, 600]) k.wax([[x, -150], [x + 4, FLOOR]], { color: WALL2, w: 5, p: 0.8, hand: 0.6 })
    k.wax([[-820, 30], [-200, 34]], { color: METAL, w: 9, p: 0.8, hand: 0.5 })
    k.wax([[200, 60], [820, 56]], { color: METAL, w: 9, p: 0.8, hand: 0.5 })
    glow(k, AT[0], AT[1], [{ r: 130, color: PSY, p: 0.9 }, { r: 190, color: '#5B66C4', p: 0.7 }, { r: 280, color: '#414C86', p: 0.5 }], { r0: 124, r1: 280, w: 20, mix: 30, len: 140 })
    for (const [x, y, s] of FIRES) glow(k, x, y, [{ r: 40, color: C.marigold, p: 0.8 }, { r: 90, color: C.tangerine, p: 0.6 }, { r: 150, color: '#8E2B24', p: 0.45 }], { r0: 14, r1: 150 * s, w: 14, mix: 26, len: 90, squash: 0.3 })
    part(k, rect(-580, 70, 170, FLOOR - 62), METAL, { raw: true, w: 11, tint: DARK, tp: 0.45, cover: 0.5, ...o })
    part(k, rect(-562, 90, 110, 70), DARK, { raw: true, w: 8, ...o })
    k.pen([[-552, 130], [-530, 112], [-512, 140], [-490, 108], [-466, 132]], { ink: 'white', w: 2.2, p: 0.8, hand: 0.4 })
    k.pen([[-470, 92], [-500, 126], [-486, 150]], { ink: 'white', w: 2, p: 0.5 })
    for (let i = 0; i < 4; i++) k.scribble(ellipse(-548 + i * 30, 190, 7, 7, 8), { color: [C.scarlet, C.marigold, C.leaf, C.scarlet][i], w: 3.5, p: 1.15, register: 0 })
    part(k, rect(452, -30, 120, FLOOR + 36), METAL, { raw: true, w: 11, tint: DARK, tp: 0.45, cover: 0.5, ...o })
    for (const y of [20, 86]) {
      part(k, ellipse(512, y, 24, 24, 14), DARK, { raw: true, w: 8, ...o })
      k.pen([[512, y], [526, y - 14]], { ink: 'red', w: 2.6, p: 0.9 })
    }
    k.pen([[470, -28], [496, 30], [480, 80], [520, 140], [500, 210]], { ink: 'white', w: 2.2, p: 0.6, hand: 0.5 })
    tank(k, 330, 150, 400, 1)
    tank(k, -700, 150, 330, -1)
    tank(k, 700, 150, 360, 1)
    cable(k, [[-400, -330], [-424, -230], [-440, -160], ENDS[0]])
    cable(k, [[296, -250], [270, -200], ENDS[1]], '#7A2A2A')
    cable(k, [[255, FLOOR + 4], [120, 300], [-60, 276], [-240, 310], [-410, FLOOR + 10]])
    cable(k, [[452, 200], [420, 290], [300, 330], [200, 420], [240, 700]], '#7A2A2A')
    cable(k, [[-580, 220], [-640, 320], [-560, 460], [-620, 760]])
    const R = rng('kanto-rubble')
    for (let i = 0; i < 34; i++) {
      const x = (R() - 0.5) * 1560
      const y = FLOOR + 24 + R() * 520
      const r = 8 + R() * 16
      part(k, [[x - r, y + r * 0.4], [x - r * 0.3, y - r * 0.6], [x + r * 0.7, y - r * 0.3], [x + r, y + r * 0.5]], R() < 0.5 ? METAL : '#7C7688', { raw: true, w: 5, ...o })
    }
    k.scribble(ellipse(-200, 274, 80, 10, 18), { color: DARK, w: 8, p: 0.7, angle: 3, register: 0.2 })
    S.portal()
    const v = S.layer('orb', { rho: 1, veil: true, undraw: [0.16, 0.56] })
    v.wax(spiral(AT[0], AT[1], BR + 3, 5.4, { inward: true, core: 0.04, start: 1 }), { color: '#3D3FB4', w: 34, p: 1.05, hand: 1.4, boil: 0.2 })
    v.wax(spiral(AT[0], AT[1], BR - 8, 4.4, { inward: true, core: 0.1, start: 3, dir: -1 }), { color: '#8474EC', w: 26, p: 0.85, hand: 1.4, boil: 0.2 })
    v.wax(spiral(AT[0], AT[1], 66, 3, { inward: true, core: 0.08, start: 5 }), { color: '#C9D4FF', w: 22, p: 1, hand: 1.2, boil: 0.25 })
    v.wax(spiral(AT[0], AT[1], 36, 2.4, { inward: true, core: 0.08, start: 2, dir: -1 }), { color: '#F8F9FF', w: 20, p: 1.15, hand: 1, boil: 0.25 })
    ringRim(S, 'orbrim', AT, BR, '#C9C2FF')
    const P = S.puppet('mewtwo', { rho: 1.04, animate: (t, rig) => rig.set('root', { ty: 7 * Math.sin(t * 1.1), rot: 0.02 * Math.sin(t * 0.7) }) })
    P.rig.bone('turn', { at: [-205, 0] })
    P.rig.get('root').at = [-205, 0]
    P.ink.at({ x: -204, y: 128, s: 0.85 }, () => mewtwo(P.ink))
    S.live('psy', { rho: 1 }, (q, t) => {
      const n = Math.floor(t * 6)
      for (let i = 0; i < 6; i++) {
        const F = rng('kanto-arc', i, n)
        const a = F() * TAU
        const pts = []
        for (let j = 0; j < 4; j++) {
          const r = BR + 6 + j * 13
          const b = a + (F() - 0.5) * 0.3
          pts.push([AT[0] + Math.cos(b) * r, AT[1] + Math.sin(b) * r])
        }
        q.wax(pts, { color: PSY, w: 5, p: 0.8, hand: 0, seed: i * 2 })
        q.pen(pts, { ink: 'white', w: 2.2, p: 0.9, hand: 0, seed: i * 2 + 1 })
      }
      for (let i = 0; i < 12; i++) {
        const F = rng('kanto-orbit', i)
        const r = 150 + F() * 60
        const a = F() * TAU + t * (0.25 + 0.2 * F()) * (i % 4 ? 1 : -1)
        const x = AT[0] + Math.cos(a) * r
        const y = AT[1] + Math.sin(a) * r + 5 * Math.sin(t * 1.3 + i)
        const s = 8 + F() * 9
        const w = a * 2 + i
        q.scribble([[x + Math.cos(w) * s, y + Math.sin(w) * s], [x + Math.cos(w + 2.2) * s, y + Math.sin(w + 2.2) * s], [x + Math.cos(w + 4) * s * 1.2, y + Math.sin(w + 4) * s * 1.2]], { color: [C.mist, METAL, C.stone][i % 3], w: 3.5, p: 1.1, register: 0, seed: 20 + i })
      }
      ENDS.forEach(([x, y], e) => {
        const u = (t * 1.3 + e * 0.5) % 1
        if (u > 0.45) return
        const F = rng('kanto-spark', e, Math.floor(t * 1.3 + e * 0.5))
        for (let i = 0; i < 7; i++) {
          const a = 0.3 + F() * 2.6
          const r = 10 + u * 90 * (0.5 + F())
          q.pen([[x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6 + u * u * 40], [x + Math.cos(a) * r, y + Math.sin(a) * r + u * u * 60]], { color: i % 2 ? C.butter : C.ivory, body: 0.9, w: 2.6, p: 1 - u, hand: 0, seed: 40 + e * 10 + i })
        }
      })
      let s = 70
      for (const [fx, fy, fs] of FIRES) {
        for (let i = 0; i < 8; i++) {
          const F = rng('kanto-fire', i, fx, n)
          const dx = (i - 3.5) * 13 * fs
          const h = (50 + 60 * F()) * fs * (1 - Math.abs(i - 3.5) / 6)
          const sw = (F() - 0.5) * 24
          q.wax([[fx + dx, fy], [fx + dx * 0.8 + sw * 0.4, fy - h * 0.6], [fx + dx * 0.5 + sw, fy - h]], { color: i % 3 === 0 ? C.scarlet : i % 3 === 1 ? C.tangerine : C.marigold, w: 12 * fs, p: 1, hand: 0.6, seed: s++ })
        }
        for (let i = 0; i < 3; i++) {
          const F = rng('kanto-fire2', i, fx, n)
          q.wax([[fx + (i - 1) * 14 * fs, fy], [fx + (i - 1) * 8 * fs + (F() - 0.5) * 10, fy - (26 + 20 * F()) * fs]], { color: C.butter, w: 8 * fs, p: 1.1, hand: 0.4, seed: s++ })
        }
        for (let i = 0; i < 5; i++) {
          const F = rng('kanto-ember', i, fx)
          const u = (t * (0.25 + 0.2 * F()) + F()) % 1
          q.dot(fx + (F() - 0.5) * 70 + Math.sin(t * 2 + i) * 8, lerp(fy - 30, fy - 240, u), 2.4 + F() * 1.6, { tool: 'wax', color: i % 2 ? C.marigold : C.tangerine, p: 1 - u, seed: s++ })
        }
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 400], [-760, 350], [-620, 420], [-520, 380], [-400, 620]], 900, { colors: [DARK, WALL2], w: 30, p: 1.1, ps: [1.15, 0.4], line: false })
    ridge(fr, [[420, 640], [540, 400], [660, 440], [760, 360], [900, 410]], 900, { colors: [DARK, WALL2], w: 30, p: 1.1, ps: [1.15, 0.4], line: false })
    fr.pen([[-760, 350], [-620, 420], [-520, 380]], { ink: 'white', w: 2.4, p: 0.4 })
    fr.pen([[540, 400], [660, 440], [760, 360]], { ink: 'white', w: 2.4, p: 0.4 })
  }
}
