import { C } from '../kit/palette.js'
import { rng } from '../engine/rng.js'
import { ellipse, arc } from '../engine/geom.js'
import { bands, ridge, glow, heightAt } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim, stars, twinkles, NIGHT } from '../kit/space.js'
import { conifer } from '../kit/plants.js'
import { part } from '../kit/mon.js'
import { glastrier, spectrier, K } from '../kit/mon-calyrex.js'

const AT = [0, -120]
const BR = 116
const hole = roundHole(AT, BR, 'calyrex')
const GL = { x: -168, y: 240, s: 0.8 }
const SP = { x: 164, y: 234, s: 0.8, flip: true }
const SNOW = '#AFC2E2'
const SHADOW = '#7F97C6'
const BARK = '#33293A'
const HILL = [[-820, 196], [-520, 178], [-300, 160], [-120, 136], [0, 112], [150, 92], [320, 70], [520, 56], [820, 66]]
const RIBBONS = [{ y: -100, a: 26, f: 0.007, ph: 0.5, h: 150 }, { y: -262, a: 34, f: 0.0055, ph: 2.4, h: 170 }, { y: -440, a: 40, f: 0.005, ph: 4.2, h: 200 }]
const TW = [[-420, -250, 11], [-300, -40, 9], [300, -270, 11], [430, -120, 9], [-480, -110, 8], [200, -40, 8], [-180, -290, 9], [480, -290, 8]]
const P = (a, r) => [AT[0] + Math.cos(a) * r, AT[1] + Math.sin(a) * r]
const wave = (r, x) => r.y + r.a * Math.sin(x * r.f * 2.4 + r.ph) + r.a * 0.45 * Math.sin(x * r.f * 6.9 + r.ph * 2.3)
const nearMoon = (x, y, d) => Math.hypot(x - AT[0], y - AT[1]) < d

function aurora(k) {
  for (const r of RIBBONS) {
    const R = rng('aurora', r.y)
    const edge = []
    for (let x = -810; x < 820; x += 15) {
      const y = wave(r, x)
      edge.push([x, y])
      if (nearMoon(x, y - r.h * 0.4, 150)) continue
      const h = r.h * (0.45 + 0.75 * R() * (0.6 + 0.4 * Math.sin(x * 0.011 + r.ph)))
      const lean = 4 + R() * 6
      k.wax([[x, y], [x + lean * 0.5, y - h * 0.5]], { color: K.aurora, w: 9, p: 0.5 + 0.35 * R(), hand: 0.5, boil: 0.3 })
      if (R() < 0.8) k.wax([[x + lean * 0.4, y - h * 0.4], [x + lean * 0.8, y - h * 0.8]], { color: K.aqua, w: 8, p: 0.35 + 0.3 * R(), hand: 0.5, boil: 0.3 })
      if (R() < 0.6) k.wax([[x + lean * 0.7, y - h * 0.7], [x + lean, y - h * 1.1]], { color: K.violet, w: 7, p: 0.3 + 0.3 * R(), hand: 0.5, boil: 0.3 })
    }
    for (let i = 0; i < edge.length - 8; i += 8) {
      const seg = edge.slice(i, i + 9)
      if (seg.some(([x, y]) => nearMoon(x, y, 170))) continue
      k.wax(seg, { color: K.aurora, w: 10, p: 0.8, hand: 0.8, boil: 0.2 })
    }
  }
}

function house(k, x, y, w, h) {
  part(k, [[x - w / 2, y], [x - w / 2, y - h], [x + w / 2, y - h], [x + w / 2, y]], C.umber, { raw: true, w: 6, ink: 'night', lp: 0.7 })
  part(k, [[x - w / 2 - 6, y - h + 2], [x, y - h - w * 0.62], [x + w / 2 + 6, y - h + 2]], K.white, { raw: true, w: 5, ink: 'night', lp: 0.6 })
  k.scribble([[x - 5, y - 4], [x - 5, y - h + 6], [x + 5, y - h + 6], [x + 5, y - 4]], { color: C.marigold, w: 4, p: 1.15, register: 0 })
}

function crownTree(k) {
  const snow = (pts) => k.wax(pts.map(([x, y]) => [x - 2, y - 5]), { color: K.white, w: 3.6, p: 1.05, hand: 0.6 })
  for (const w of [44, 34]) k.wax([[-4, 134], [3, 80], [0, 14]], { color: BARK, w, p: 1.15, hand: 0.6 })
  k.wax([[-34, 132], [-10, 112], [0, 80]], { color: BARK, w: 16, p: 1.15, hand: 0.6 })
  k.wax([[36, 126], [12, 108], [2, 80]], { color: BARK, w: 16, p: 1.15, hand: 0.6 })
  k.wax([[-9, 120], [-5, 70], [-7, 26]], { color: '#6E5F78', w: 6, p: 0.8, hand: 0.6 })
  k.pen([[-21, 130], [-15, 80], [-17, 22]], { ink: 'white', w: 2.2, p: 0.45 })
  for (const s of [-1, 1]) {
    const bough = arc(AT[0], AT[1], BR + 24, Math.PI / 2, Math.PI / 2 + s * 2.1, 22)
    k.wax(bough, { color: BARK, w: 20, p: 1.15, hand: 0.5 })
    k.wax(bough.slice(0, 12), { color: BARK, w: 26, p: 1.15, hand: 0.5 })
    k.wax(arc(AT[0], AT[1], BR + 31, Math.PI / 2 + s * 0.5, Math.PI / 2 + s * 2.1, 16), { color: '#6E5F78', w: 4, p: 0.7, hand: 0.5 })
    snow(arc(AT[0], AT[1], BR + 30, Math.PI / 2 + s * 1.3, Math.PI / 2 + s * 2.1, 8))
    ;[[0.72, 74, 0.5], [1.22, 100, 0.2], [1.68, 118, 0.1], [2.1, 126, 0]].forEach(([d, len, out], i) => {
      const a = Math.PI / 2 + s * d
      const b = P(a, BR + 26)
      const dx = Math.cos(a) * (0.5 + out) + s * -0.05
      const dy = Math.sin(a) * 0.4 - 0.85
      const l = Math.hypot(dx, dy)
      const ux = dx / l
      const uy = dy / l
      const mid = [b[0] + ux * len * 0.5 + s * -6, b[1] + uy * len * 0.5]
      const tip = [b[0] + ux * len, b[1] + uy * len]
      k.wax([b, mid, tip], { color: BARK, w: 13, p: 1.15, hand: 0.5 })
      k.wax([b, mid], { color: BARK, w: 16, p: 1.15, hand: 0.5 })
      const knob = [tip[0] + ux * 4, tip[1] + uy * 4]
      k.scribble(ellipse(knob[0], knob[1], 8, 8, 10), { color: BARK, w: 5, p: 1.15, register: 0 })
      for (const [u, side] of [[0.45, 1], [0.7, -1]]) {
        const q = [b[0] + ux * len * u, b[1] + uy * len * u]
        const e = [q[0] + (ux * 0.5 - uy * side * 0.8) * len * 0.3, q[1] + (uy * 0.5 + ux * side * 0.8) * len * 0.3 - 6]
        k.wax([q, e], { color: BARK, w: 6, p: 1.15, hand: 0.5 })
        k.pen([e, [e[0] + ux * 12 - uy * side * 6, e[1] + uy * 12 - 4]], { color: '#6E5F78', body: 0.8, w: 2.4, p: 0.8 })
      }
      if (i > 0) snow([mid, tip])
      k.pen([[b[0] - 8, b[1] - 2], [mid[0] - 7, mid[1]], [tip[0] - 5, tip[1]]], { ink: 'white', w: 2, p: 0.4 })
    })
  }
}

export default {
  id: 'calyrex',
  name: 'The forgotten king',
  when: 'Galar · the Crown Tundra',
  mood: 'holy',
  ma: 0,
  ratio: 6,
  paper: NIGHT,
  center: [0, -20],
  alt: 'A snowy hill at night under green and violet northern lights. A great bare tree spreads its branches like a crown around the full moon. On the left a small king with a huge green bud for a head rides a white horse with an ice mask, and on the right a black ghost horse with a long purple mane stands beside them. A few lit houses sit far off in the snow.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('tundra', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -380, color: '#141B38', w: 54, p: 0.95, len: 400 },
      { y0: -400, y1: -160, color: '#1D2B58', w: 48, p: 0.95, len: 360 },
      { y0: -180, y1: 20, color: '#27407A', w: 42, p: 0.95, len: 340 },
      { y0: 0, y1: 200, color: '#3A5C92', w: 38, p: 0.9, len: 320 }
    ])
    aurora(k)
    stars(k, 'calyrex', 130, { r: 3, skip: (x, y) => y > 20 || nearMoon(x, y, 250) })
    glow(k, AT[0], AT[1], [{ r: 124, color: C.ivory, p: 1 }, { r: 146, color: C.mist, p: 0.8 }, { r: 176, color: '#7E9CCB', p: 0.6 }, { r: 214, color: '#4A66A0', p: 0.4 }], { r0: 122, r1: 214, w: 18, mix: 24, len: 120 })
    const far = [[-820, 110], [-660, 30], [-540, 112], [-400, 22], [-260, 122], [-120, 104], [60, 112], [200, 60], [320, -10], [440, 50], [580, -30], [720, 40], [820, 10]]
    ridge(k, far, 320, { colors: ['#566CA6', '#3A4C86'], w: 30, p: 1.05, ps: [1.15, 0.5], line: false })
    for (const [x, y] of far) if (y < 60) k.scribble([[x - 40, y + 44], [x - 8, y + 6], [x + 6, y + 4], [x + 42, y + 46], [x + 20, y + 34], [x + 2, y + 44], [x - 16, y + 32]], { color: K.white, w: 8, p: 1.1, angle: 60, register: 0.2 })
    const hill = ridge(k, HILL, 900, { colors: [SNOW, SHADOW], w: 40, p: 1.1, ps: [1.15, 0.25], angle: 6, line: false })
    k.pen(HILL, { ink: 'white', w: 2.4, p: 0.5 })
    const R = rng('calyrex-snow')
    for (let i = 0; i < 30; i++) {
      const x = -800 + R() * 1600
      const y = heightAt(hill.top, x) + 30 + R() * 560
      k.wax([[x, y], [x + 70 + R() * 90, y + (R() - 0.3) * 14]], { color: i % 3 ? SHADOW : C.mist, w: 9 + R() * 8, p: i % 3 ? 0.5 : 0.7, hand: 1.2 })
    }
    for (const dx of [-1, 1]) k.wax([[dx * 60, 140], [dx * 150, 150 + dx * -8], [dx * 250, 150 + dx * -22]], { color: C.mist, w: 14, p: 0.8, hand: 1 })
    k.scribble([[-20, 132], [22, 130], [70, 330], [-50, 334]], { color: SHADOW, w: 12, p: 0.75, angle: 82, register: 0.3 })
    k.scribble([[-10, 150], [14, 150], [40, 320], [-24, 320]], { color: '#6F86B4', w: 8, p: 0.5, angle: 70, register: 0.3 })
    for (const [x, h] of [[-600, 60], [-560, 44], [-292, 40], [-520, 52]]) conifer(k, x, heightAt(hill.top, x) + 6, h, { colors: ['#1F3A40', C.pine], line: false, needles: false, amp: 1.5 })
    ;[[-476, 26, 24], [-440, 22, 20], [-404, 30, 28], [-366, 22, 20], [-334, 24, 22]].forEach(([x, w, h]) => house(k, x, heightAt(hill.top, x) + 5, w, h))
    for (const [x, h] of [[560, 70], [620, 54], [690, 80], [470, 46]]) conifer(k, x, heightAt(hill.top, x) + 6, h, { colors: ['#1F3A40', C.pine], line: false, needles: false, amp: 1.5 })
    crownTree(k)
    k.scribble(ellipse(0, 136, 70, 12, 14), { color: K.white, w: 8, p: 1.1, angle: 3, register: 0.2 })
    k.scribble(ellipse(GL.x - 6, GL.y + 4, 100, 10, 14), { color: '#6F86B4', w: 7, p: 0.9, angle: 2, register: 0.2 })
    k.scribble(ellipse(SP.x + 10, SP.y + 4, 104, 10, 14), { color: '#6F86B4', w: 7, p: 0.9, angle: 2, register: 0.2 })
    for (const [x0, dir] of [[GL.x - 40, -1], [SP.x + 40, 1]]) {
      for (let i = 0; i < 9; i++) {
        const x = x0 + dir * i * 9 + (i % 2 ? 13 : -13)
        const y = 262 + i * 36
        k.scribble(ellipse(x, y, 9 + i * 0.8, 4.5 + i * 0.4, 10), { color: '#5F78AC', w: 4, p: 1.1, angle: 0, register: 0.1 })
      }
    }
    S.portal()
    ringVeil(S, 'moon', AT, BR, [C.butter, C.mist, C.ivory])
    ringRim(S, 'moonrim', AT, BR, C.ivory)
    const G = S.puppet('glastrier', {
      rho: 1.03,
      animate: (t, rig) => {
        rig.set('root', { ty: 1.6 * Math.sin(t * 1.3) })
        rig.set('neck', { rot: 0.035 * Math.sin(t * 0.9) })
        rig.set('tail', { rot: 0.1 * Math.sin(t * 1.7) })
        rig.set('rider', { rot: 0.03 * Math.sin(t * 1.3 + 1), ty: 1.2 * Math.sin(t * 2.6) })
      }
    })
    const gp = (x, y) => [GL.x + x * GL.s, GL.y + y * GL.s]
    G.rig.bone('turn', { at: gp(0, -90) })
    G.rig.get('root').at = gp(0, -90)
    G.rig.bone('neck', { at: gp(50, -112) })
    G.rig.bone('tail', { at: gp(-74, -112) })
    G.rig.bone('rider', { at: gp(-12, -130) })
    G.ink.at(GL, () => glastrier(G.ink, (name, fn) => G.ink.bind(G.rig.rigid(name), fn)))
    const X = S.puppet('spectrier', {
      rho: 1.03,
      animate: (t, rig) => {
        rig.set('root', { ty: 2.4 * Math.sin(t * 1.1 + 2) })
        rig.set('neck', { rot: 0.04 * Math.sin(t * 0.8 + 1) })
        rig.set('mane', { rot: 0.05 * Math.sin(t * 2.1), sx: 1 + 0.05 * Math.sin(t * 2.7) })
        rig.set('tail', { rot: 0.13 * Math.sin(t * 1.9), sy: 1 + 0.06 * Math.sin(t * 2.3) })
      }
    })
    const sp = (x, y) => [SP.x - x * SP.s, SP.y + y * SP.s]
    X.rig.bone('turn', { at: sp(0, -90) })
    X.rig.get('root').at = sp(0, -90)
    X.rig.bone('neck', { at: sp(46, -106) })
    X.rig.bone('mane', { at: sp(60, -150) })
    X.rig.bone('tail', { at: sp(-68, -106) })
    X.ink.at(SP, () => spectrier(X.ink, (name, fn) => X.ink.bind(X.rig.rigid(name), fn)))
    S.live('lights', { rho: 1 }, (q, t) => {
      for (let i = 0; i < 36; i++) {
        const r = RIBBONS[i % 3]
        const F = rng('calyrex-ray', i)
        const x = -790 + ((F() * 1580 + t * (10 + 14 * F())) % 1580)
        const y = wave(r, x)
        const s = 0.5 + 0.5 * Math.sin(t * (1.1 + F()) + i * 1.9)
        if (s < 0.3 || nearMoon(x, y - r.h * 0.3, 160)) continue
        q.wax([[x, y + 4], [x + 5, y - r.h * (0.35 + 0.4 * s)]], { color: i % 4 ? K.aurora : '#B8F5D0', w: 5 + 4 * s, p: 0.3 + 0.45 * s, hand: 0.3, seed: i })
      }
      twinkles(q, t, TW, 40)
      for (let i = 0; i < 8; i++) {
        const a = -Math.PI + ((i + 0.5) / 8) * Math.PI
        const s = 0.5 + 0.5 * Math.sin(t * 2 + i * 2.2)
        if (s < 0.45) continue
        const [x, y] = P(a, 180 + 8 * Math.sin(i * 3.1))
        q.pen([[x - 8 * s, y], [x + 8 * s, y]], { ink: 'white', w: 2.2, p: s, hand: 0, seed: 60 + i * 2 })
        q.pen([[x, y - 8 * s], [x, y + 8 * s]], { ink: 'white', w: 2.2, p: s, hand: 0, seed: 61 + i * 2 })
      }
      const cx = GL.x - 5 * GL.s
      const cy = GL.y - 326 * GL.s
      const g = 0.6 + 0.4 * Math.sin(t * 2.4)
      q.pen([[cx - 12 * g, cy], [cx + 12 * g, cy]], { ink: 'white', w: 2.4, p: 0.9, hand: 0, seed: 80 })
      q.pen([[cx, cy - 12 * g], [cx, cy + 12 * g]], { ink: 'white', w: 2.4, p: 0.9, hand: 0, seed: 81 })
      q.dot(cx, cy, 3 + 2 * g, { tool: 'wax', color: K.aurora, p: 1.1, seed: 82 })
      for (let i = 0; i < 7; i++) {
        const F = rng('calyrex-wisp', i)
        const u = (t * (0.3 + 0.2 * F()) + F()) % 1
        const x = SP.x - 60 + F() * 170 + Math.sin(t * 2 + i) * 6
        const y = SP.y - 110 - F() * 50 - u * 60
        q.wax([[x, y], [x + 6 * Math.sin(t * 3 + i), y - 10], [x - 3, y - 20]], { color: i % 2 ? K.lilac : K.purple, w: 4.5 - 2 * u, p: 1.1 * (1 - u), hand: 0.4, seed: 90 + i })
      }
    })
    S.live('snowfall', { rho: 1.08 }, (q, t) => {
      for (let i = 0; i < 46; i++) {
        const F = rng('calyrex-flake', i)
        const u = (F() + t * (0.03 + 0.04 * F())) % 1
        const x = -760 + F() * 1520 + Math.sin(t * 0.9 + i * 1.3) * 16
        q.dot(x, -560 + u * 1120, 2 + 1.8 * F(), { tool: 'wax', color: C.ivory, p: 0.95, seed: i })
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 430], [-720, 388], [-560, 440], [-430, 600]], 900, { colors: [K.white, SNOW, SHADOW], w: 34, p: 1.1, ps: [1.15, 0.6, 0.35], line: false })
    ridge(fr, [[430, 610], [560, 448], [720, 396], [900, 436]], 900, { colors: [K.white, SNOW, SHADOW], w: 34, p: 1.1, ps: [1.15, 0.6, 0.35], line: false })
    conifer(fr, -700, 470, 230, { colors: ['#16282E', '#1F3A40'], line: false, needles: false })
    conifer(fr, 712, 480, 250, { colors: ['#16282E', '#1F3A40'], line: false, needles: false })
  }
}
