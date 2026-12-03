import { C } from '../kit/palette.js'
import { rng } from '../engine/rng.js'
import { ellipse } from '../engine/geom.js'
import { bands, ridge, cloud, grassLine, sunRays, heightAt } from '../kit/paint.js'
import { conifer, bush } from '../kit/plants.js'
import { roundHole, ringRim, disc } from '../kit/space.js'
import { pikachu, pokeball, part } from '../kit/mon.js'

const AT = [0, 130]
const BR = 116
const hole = roundHole(AT, BR, 'today')
const PIKA = [-290, 290]
const PS = 1.1

function house(k, x, y, w, roof) {
  part(k, [[x - w / 2, y], [x - w / 2, y - w * 0.6], [x + w / 2, y - w * 0.6], [x + w / 2, y]], C.ivory, { raw: true, w: 8 })
  part(k, [[x - w * 0.62, y - w * 0.58], [x, y - w * 1.08], [x + w * 0.62, y - w * 0.58]], roof, { raw: true, w: 8 })
  part(k, [[x - w * 0.1, y], [x - w * 0.1, y - w * 0.32], [x + w * 0.1, y - w * 0.32], [x + w * 0.1, y]], C.umber, { raw: true, w: 4 })
  k.scribble([[x + w * 0.2, y - w * 0.4], [x + w * 0.38, y - w * 0.4], [x + w * 0.38, y - w * 0.22], [x + w * 0.2, y - w * 0.22]], { color: C.sky, w: 4, p: 1.1, register: 0 })
}

export default {
  id: 'today',
  name: 'Your turn',
  when: 'Today',
  mood: 'meadow',
  ma: 0,
  ratio: 6,
  center: [0, 40],
  alt: 'A sunny morning on a grassy route outside a small town with red roofs. A yellow mouse with red cheeks and a lightning-bolt tail peers at a red and white ball lying in the tall grass. Inside the ball it is dark, and there is an egg.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('route', { rho: 1 })
    bands(k, -820, 820, [
      { y0: -800, y1: -260, color: C.sky, w: 54, p: 0.9, len: 440 },
      { y0: -290, y1: -100, color: C.mist, w: 40, p: 0.9, len: 380 },
      { y0: -800, y1: -420, color: C.dusk, w: 40, p: 0.3, len: 340, n: 5 }
    ])
    disc(k, 430, -300, 56, [C.butter, null, C.ivory], { line: false })
    sunRays(k, 430, -300, 72, 112, 14, { color: C.marigold, w: 7, p: 0.9 })
    const R = rng('today')
    for (const [x, y, s] of [[-420, -300, 90], [-90, -380, 70], [200, -250, 80], [640, -200, 70], [-700, -200, 80]]) cloud(k, x, y, s, { color: C.ivory, shade: C.mist, p: 0.95, n: 4 })
    const hills = [[-820, -60], [-520, -130], [-260, -84], [0, -118], [260, -72], [520, -140], [820, -80]]
    const far = ridge(k, hills, 120, { colors: [C.leaf, C.deep, C.moss], w: 30, p: 0.95, ps: [1, 0.45, 0.3], line: false })
    for (let i = 0; i < 16; i++) {
      const x = -780 + i * 104 + R() * 40
      if (Math.abs(x + 300) < 110 || Math.abs(x - 300) < 130) continue
      conifer(k, x, heightAt(far.top, x) + 14, 60 + R() * 50, { needles: false, line: false, colors: [C.pine, C.deep] })
    }
    house(k, -350, -74, 70, C.scarlet)
    house(k, -250, -62, 60, C.dusk)
    house(k, 250, -50, 64, C.scarlet)
    house(k, 350, -66, 86, C.tangerine)
    bands(k, -820, 820, [
      { y0: -20, y1: 800, color: C.leaf, w: 50, p: 1, len: 440 },
      { y0: 0, y1: 800, color: C.moss, w: 36, p: 0.45, len: 320, n: 9 },
      { y0: 40, y1: 800, color: C.deep, w: 30, p: 0.35, len: 260, n: 8 }
    ])
    part(k, [[-300, -24], [-262, -24], [-150, 60], [-180, 250], [-380, 520], [-600, 800], [-800, 800], [-560, 500], [-330, 240], [-250, 70]], C.sand, { w: 16, line: false, tint: C.peach, tp: 0.35 })
    for (let row = 0; row < 7; row++) {
      const y = 40 + row * 46
      const gap = Math.abs(y - AT[1]) < BR + 26 ? BR + 30 : 0
      const o = { h: 22 + row * 3, colors: [C.deep, C.pine, C.leaf], density: 0.9, w: 5 }
      if (gap) {
        grassLine(k, [[-820, y], [-gap - R() * 20, y]], o)
        grassLine(k, [[gap + R() * 20, y], [820, y]], o)
      } else grassLine(k, [[-820, y], [820, y]], o)
    }
    for (let i = 0; i < 40; i++) {
      const x = (R() - 0.5) * 1500
      const y = 20 + R() * 700
      if (Math.hypot(x - AT[0], y - AT[1]) < BR + 30) continue
      k.dot(x, y, 4 + R() * 2, { tool: 'wax', color: R.pick([C.ivory, C.butter, C.rose, C.scarlet]), p: 1 })
    }
    k.scribble(ellipse(AT[0] + 10, AT[1] + BR - 2, BR * 1.05, 24, 24), { color: C.pine, w: 12, p: 0.85, angle: 3, register: 0.3 })
    S.portal()
    const v = S.layer('ball', { rho: 1, veil: true, undraw: [0.16, 0.56] })
    pokeball(v, AT, BR + 3)
    const rim = ringRim(S, 'ballrim', AT, BR, C.black, { ink: 'night' })
    grassLine(rim, [[AT[0] - BR - 10, AT[1] + BR + 10], [AT[0], AT[1] + BR + 22], [AT[0] + BR + 10, AT[1] + BR + 10]], { h: 20, colors: [C.deep, C.leaf], density: 0.95, w: 5 })
    const P = S.puppet('pikachu', { rho: 1.04, animate: (t, rig) => rig.set('root', { rot: 0.035 * Math.sin(t * 1.4), ty: -5 * Math.abs(Math.sin(t * 1.4)) }) })
    P.rig.bone('turn', { at: PIKA })
    P.rig.get('root').at = PIKA
    P.ink.at({ x: PIKA[0], y: PIKA[1], s: PS }, () => pikachu(P.ink))
    grassLine(P.ink, [[PIKA[0] - 80, PIKA[1] + 6], [PIKA[0] + 90, PIKA[1] + 6]], { h: 22, colors: [C.deep, C.leaf], density: 0.95, w: 5 })
    S.live('life', { rho: 1.04 }, (q, t) => {
      const n = Math.floor(t * 8)
      if ((t % 3.2) < 0.9) {
        for (const side of [-1, 1]) {
          const F = rng('today-zap', n, side)
          const x = PIKA[0] + side * 42 * PS
          const y = PIKA[1] - 118 * PS
          const pts = [[x + side * 10, y]]
          for (let i = 1; i < 4; i++) pts.push([x + side * (10 + i * 12), y + (F() - 0.5) * 26])
          q.pen(pts, { ink: 'white', w: 2.6, p: 1, hand: 0, seed: side + 2 })
          q.wax(pts, { color: C.butter, w: 5, p: 0.7, hand: 0, seed: side + 5 })
        }
      }
      for (let i = 0; i < 3; i++) {
        const F = rng('today-bird', i)
        const x = ((t * (26 + 10 * F()) + F() * 1500) % 1500) - 750
        const y = -330 + F() * 200 + Math.sin(t + i) * 10
        const f = Math.sin(t * 7 + i * 2) * 9
        q.pen([[x - 14, y - f], [x, y], [x + 14, y - f]], { ink: 'night', w: 2.6, p: 0.8, hand: 0, seed: 20 + i })
      }
      for (let i = 0; i < 3; i++) {
        const a = t * 0.4 + i * 2.1
        const x = 300 + Math.cos(a) * 170 + i * 30
        const y = 120 + Math.sin(a * 1.4) * 90
        const f = Math.abs(Math.sin(t * 9 + i)) * 11 + 3
        const color = [C.rose, C.ivory, C.sky][i]
        q.wax([[x, y], [x - 11, y - f], [x - 4, y + 2]], { color, w: 6, p: 1, hand: 0, seed: 40 + i * 3 })
        q.wax([[x, y], [x + 11, y - f], [x + 4, y + 2]], { color, w: 6, p: 1, hand: 0, seed: 41 + i * 3 })
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    bush(fr, -640, 560, 150, { colors: [C.deep, C.pine, C.leaf], n: 4, p: 1 })
    bush(fr, 650, 570, 160, { colors: [C.deep, C.pine, C.leaf], n: 4, p: 1 })
    grassLine(fr, [[-820, 520], [-420, 560]], { h: 60, colors: [C.pine, C.deep], density: 0.95, w: 8 })
    grassLine(fr, [[430, 570], [820, 520]], { h: 60, colors: [C.pine, C.deep], density: 0.95, w: 8 })
  }
}
