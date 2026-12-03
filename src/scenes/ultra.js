import { C } from '../kit/palette.js'
import { rng, TAU } from '../engine/rng.js'
import { arc } from '../engine/geom.js'
import { bands, glow } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim, stars, twinkles } from '../kit/space.js'
import { part } from '../kit/mon.js'
import { U, nihilego, buzzwole, pheromosa, xurkitree, celesteela, kartana, guzzlord, stakataka, blacephalon, poipole, naganadel } from '../kit/mon-ultra.js'

const AT = [0, -120]
const BR = 116
const hole = roundHole(AT, BR, 'ultra')
const FLOOR = 262
const CAST = [
  ['celesteela', celesteela, -215, -128],
  ['stakataka', stakataka, 220, -194],
  ['guzzlord', guzzlord, 0, 154],
  ['naganadel', naganadel, 210, -80, 0.9],
  ['nihilego', nihilego, 238, 30],
  ['xurkitree', xurkitree, 142, 128],
  ['buzzwole', buzzwole, -232, 56],
  ['pheromosa', pheromosa, -140, 124],
  ['poipole', poipole, -244, 168],
  ['kartana', kartana, -196, 226],
  ['blacephalon', blacephalon, 240, 180]
]
const AMP = { celesteela: 4, stakataka: 2, guzzlord: 2, kartana: 5, poipole: 5, nihilego: 6, naganadel: 5 }
const bob = (i, t) => (AMP[CAST[i][0]] ?? 3) * Math.sin(t * (0.9 + (i % 4) * 0.22) + i * 1.9)
const toss = (t) => -16 * Math.abs(Math.sin(t * 1.6))
const TINTS = [['#6FD8E8', '#2E7FA8'], ['#B58CF0', '#6A4FC0'], ['#F08CC8', '#A8408A']]
const TW = [[-420, -300, 11], [-340, -40, 9], [380, -320, 11], [420, 60, 9], [-90, -290, 8], [110, -280, 8], [-400, 200, 9], [330, 250, 8]]

function crystal(k, x, y, h, w, lean, pair, o = {}) {
  const L = lean * h
  const bl = [x - w / 2, y]
  const br = [x + w / 2, y]
  const m = [x + w * 0.12, y]
  const tl = [x - w / 2 + L, y - h * 0.86]
  const tr = [x + w / 2 + L, y - h * 0.8]
  const mt = [x + w * 0.12 + L, y - h * 0.83]
  const tip = [x + L * 1.15, y - h]
  const ww = Math.max(6, w * 0.3)
  if (o.dim) {
    k.scribble([bl, tl, tip, tr, br], { color: pair[1], w: ww, p: 0.55, angle: 80, register: 0.3 })
    k.wax([m, mt, tip], { color: pair[0], w: 3, p: 0.5, hand: 0.3 })
    k.pen([bl, tl, tip, tr, br], { color: '#8A9AE0', body: 0.6, w: 2, p: 0.4 })
    return
  }
  part(k, [bl, tl, tip, mt, m], pair[0], { raw: true, w: ww, ink: 'white', lp: 0.5 })
  part(k, [m, mt, tip, tr, br], pair[1], { raw: true, w: ww, ink: 'white', lp: 0.5 })
  k.wax([[bl[0] + w * 0.16, y - h * 0.08], [tl[0] + w * 0.16, tl[1] + h * 0.1]], { color: C.ivory, w: Math.max(3, w * 0.08), p: 0.8, hand: 0.4 })
}

export default {
  id: 'ultra',
  name: 'Visitors from Ultra Space',
  when: 'Alola · Ultra Space',
  mood: 'cosmic',
  ma: 0,
  ratio: 6,
  paper: '#141634',
  center: [0, 0],
  alt: 'A glowing violet void full of crystal pillars. Around a swirling round wormhole drift eleven strange visitors: a glassy white jellyfish, a red muscular mosquito, a thin white insect lady, a black cable creature with a spark for a head, a green bamboo rocket, a tiny paper swordsman, a huge black monster that is mostly mouth, a fortress of gray bricks with eyes, a clown tossing its dotted head, a small purple imp and a purple wasp dragon.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('void', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -400, color: '#141842', w: 56, p: 1, len: 400 },
      { y0: -430, y1: -120, color: '#1C2862', w: 50, p: 1, len: 380 },
      { y0: -150, y1: 130, color: '#24347A', w: 46, p: 1, len: 360 },
      { y0: 100, y1: FLOOR + 20, color: '#2A3F86', w: 40, p: 1, len: 340 },
      { y0: -300, y1: 200, color: '#4A68B8', w: 16, p: 0.4, len: 240, n: 7 }
    ])
    stars(k, 'ultra', 120, { r: 3, colors: [C.ivory, U.cyan, U.lilac], skip: (x, y) => y > FLOOR - 20 || Math.hypot(x - AT[0], y - AT[1]) < 240 })
    const R = rng('ultra-far')
    for (let i = 0; i < 9; i++) {
      const x = -330 + i * 82 + R() * 30
      if (Math.abs(x) < 150) continue
      crystal(k, x, FLOOR + 10, 300 + R() * 240, 46 + R() * 30, (R() - 0.5) * 0.2, ['#6A7AD0', '#3A4A9A'], { dim: true })
    }
    for (let i = 0; i < 8; i++) crystal(k, -700 + i * 200 + R() * 60, -820, -(300 + R() * 300), 60 + R() * 40, (R() - 0.5) * 0.2, ['#6A7AD0', '#3A4A9A'], { dim: true })
    glow(k, AT[0], AT[1], [{ r: 126, color: C.ivory, p: 1 }, { r: 148, color: U.cyan, p: 0.95 }, { r: 180, color: U.magenta, p: 0.7 }, { r: 220, color: '#6A4FC0', p: 0.5 }], { r0: 122, r1: 220, w: 16, mix: 22, len: 110 })
    for (let i = 0; i < 4; i++) {
      const a0 = (i / 4) * TAU + 0.4
      const arm = []
      for (let j = 0; j <= 14; j++) {
        const u = j / 14
        arm.push([AT[0] + Math.cos(a0 + u * 1.9) * (124 + u * 70), AT[1] + Math.sin(a0 + u * 1.9) * (124 + u * 70)])
      }
      k.wax(arm, { color: i % 2 ? U.cyan : C.ivory, w: 6, p: 0.9, hand: 0.5 })
      k.pen(arm, { ink: 'white', w: 2.2, p: 0.7, hand: 0.5 })
    }
    bands(k, -820, 820, [
      { y0: FLOOR, y1: 520, color: '#2A6E9A', w: 40, p: 1.05, len: 360 },
      { y0: 500, y1: 800, color: '#1E3F6A', w: 54, p: 1, len: 400 },
      { y0: FLOOR + 4, y1: FLOOR + 60, color: U.cyan, w: 7, p: 0.8, len: 150, n: 4 },
      { y0: FLOOR + 80, y1: 500, color: '#5FB8D8', w: 8, p: 0.5, len: 180, n: 6 }
    ])
    const spots = [[-690, 330, 420, 86, 0.06], [-560, 300, 520, 70, -0.05], [-430, 290, 330, 60, 0.08], [-350, 300, 200, 44, -0.1], [350, 300, 230, 46, 0.1], [440, 290, 360, 62, -0.07], [570, 300, 500, 74, 0.05], [700, 330, 400, 88, -0.06], [-140, 330, 60, 30, -0.2], [150, 334, 54, 28, 0.2], [-250, 350, 80, 34, 0.12], [262, 352, 76, 34, -0.12], [-190, 530, 120, 46, 0.1], [70, 480, 90, 40, -0.14], [230, 560, 130, 50, -0.08], [-40, 600, 100, 44, 0.16]]
    spots.forEach(([x, y, h, w, lean], i) => crystal(k, x, y, h, w, lean, TINTS[i % 3]))
    for (const [x, y, h, w, lean] of [[-600, -820, -330, 80, 0.06], [-420, -820, -220, 60, -0.08], [440, -820, -240, 62, 0.08], [620, -820, -350, 84, -0.05]]) crystal(k, x, y, h, w, lean, TINTS[Math.abs(x) % 3])
    k.scribble([[-110, FLOOR + 2], [110, FLOOR + 2], [130, FLOOR + 14], [-130, FLOOR + 14]], { color: '#16204A', w: 6, p: 1, angle: 2, register: 0.2 })
    S.portal()
    ringVeil(S, 'worm', AT, BR, [U.dpurple, U.cyan, C.ivory])
    ringRim(S, 'wormrim', AT, BR, C.ivory)
    const B = S.puppet('beasts', {
      rho: 1.03,
      animate: (t, rig) => {
        CAST.forEach(([name], i) => rig.set(name, { ty: bob(i, t), rot: 0.035 * Math.sin(t * 0.8 + i * 2.3) }))
        rig.set('head', { ty: toss(t), rot: 0.5 * Math.sin(t * 1.6) })
      }
    })
    B.rig.bone('turn', { at: [0, 0] })
    CAST.forEach(([name, draw, x, y, sc = 1]) => {
      B.rig.bone(name, { at: [x, y] })
      if (name === 'blacephalon') B.rig.bone('head', { parent: name, at: [x, y - 50] })
      B.ink.bind(B.rig.rigid(name), () => B.ink.at({ x, y, s: sc }, () => (name === 'blacephalon' ? draw(B.ink, (fn) => B.ink.bind(B.rig.rigid('head'), fn)) : draw(B.ink))))
    })
    S.live('swirl', { rho: 1 }, (q, t) => {
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * TAU + t * (i % 2 ? 0.8 : -0.55)
        const r = BR + 16 + 12 * Math.sin(t * 2.2 + i * 1.7)
        q.dot(AT[0] + Math.cos(a) * r, AT[1] + Math.sin(a) * r, 3 + (i % 3), { tool: 'wax', color: [C.ivory, U.cyan, U.magenta][i % 3], p: 1, seed: i })
      }
      for (let i = 0; i < 3; i++) {
        const a = -t * 1.1 + (i / 3) * TAU
        q.wax(arc(AT[0], AT[1], BR + 28 + i * 9, a, a + 1.2, 8), { color: i % 2 ? U.magenta : U.cyan, w: 6, p: 0.9, hand: 0.3, seed: 20 + i })
      }
      twinkles(q, t, TW, 30)
      for (let i = 0; i < 22; i++) {
        const F = rng('ultra-mote', i)
        const u = (t * (0.03 + 0.04 * F()) + F()) % 1
        q.dot(-520 + F() * 1040 + Math.sin(t * 0.8 + i) * 14, FLOOR + 40 - u * 620, 2.2 + F() * 2.4, { tool: 'wax', color: i % 3 ? U.lilac : U.cyan, p: Math.sin(u * Math.PI), seed: 60 + i })
      }
    })
    S.live('fx', { rho: 1.03 }, (q, t) => {
      const frame = Math.floor(t * 12)
      const [, , cx, cy] = CAST[0]
      for (const s of [-1, 1]) {
        const x = cx + s * 49
        const y = cy + 72 + bob(0, t)
        const a = Math.sin(t * 9 + s)
        q.wax([[x, y], [x + a * 3, y + 16], [x - a * 2, y + 30 + 5 * a]], { color: C.tangerine, w: 12, p: 1.05, hand: 0.5, seed: 1 + s })
        q.wax([[x, y], [x - a * 2, y + 10], [x + a, y + 18]], { color: U.yellow, w: 6, p: 1.1, hand: 0.5, seed: 4 + s })
      }
      const [, , xx, xy] = CAST[5]
      for (let i = 0; i < 5; i++) {
        const D = rng('ultra-zap', i, Math.floor(frame / 2))
        if (D() < 0.35) continue
        const a = D() * TAU
        const hx = xx + Math.cos(a) * 24
        const hy = xy - 68 + bob(5, t) + Math.sin(a) * 24
        q.pen([[hx, hy], [hx + Math.cos(a + 0.7) * 7, hy + Math.sin(a + 0.7) * 7], [hx + Math.cos(a) * 12, hy + Math.sin(a) * 12], [hx + Math.cos(a - 0.5) * 18, hy + Math.sin(a - 0.5) * 18]], { color: U.yellow, body: 0.9, w: 2.4, p: 1, hand: 0, seed: 10 + i })
      }
      const [, , gx, gy] = CAST[2]
      const g = 0.5 + 0.5 * Math.sin(t * 1.7)
      q.wax(arc(gx, gy + 20 + bob(2, t), 16 + 8 * g, 0, TAU, 12, 9 + 4 * g), { color: U.magenta, w: 4, p: 0.5 + 0.4 * g, hand: 0.3, seed: 30 })
      const [, , nx, ny] = CAST[3]
      const u = (t * 0.6) % 1
      q.dot(nx + 30 - u * 6, ny + 60 + bob(3, t) + u * 26, 3 - u, { tool: 'wax', color: U.yellow, p: 1 - u, seed: 31 })
    })
    const fr = S.layer('front', { rho: 1.35 })
    for (const [x, y, h, w, lean, i] of [[-760, 900, 560, 130, 0.08, 0], [-600, 900, 420, 110, -0.06, 1], [-470, 900, 300, 90, 0.1, 2], [470, 900, 310, 90, -0.1, 0], [610, 900, 430, 110, 0.06, 1], [770, 900, 570, 130, -0.08, 2]]) crystal(fr, x, y, h, w, lean, TINTS[i])
  }
}
