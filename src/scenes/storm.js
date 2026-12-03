import { C } from '../kit/palette.js'
import { rng, lerp } from '../engine/rng.js'
import { arc } from '../engine/geom.js'
import { bands, ridge, cloud, streak, sunRays, glow } from '../kit/paint.js'
import { roundHole, ringVeil, ringRim, disc } from '../kit/space.js'
import { kyogre, groudon, rayquazaRing, M } from '../kit/mon.js'

const AT = [0, -120]
const BR = 116
const hole = roundHole(AT, BR, 'storm')
const SEA = 130
const GLOOM = '#4A5568'

export default {
  id: 'storm',
  name: 'Land, sea and sky',
  when: 'Hoenn · the world takes shape',
  mood: 'storm',
  ma: 3000,
  ratio: 6,
  center: [0, -20],
  alt: 'The young world is fought over. On the left a huge blue sea creature leaps in the rain and raises the ocean; on the right a red giant stamps up land under a burning sun. Above them a green sky serpent coils in a ring and calms them both.',
  portal: { at: AT, hole },
  build(S) {
    const k = S.layer('sky', { rho: 1 })
    bands(k, -820, 10, [
      { y0: -800, y1: -300, color: GLOOM, w: 54, p: 0.95, len: 380 },
      { y0: -330, y1: -60, color: C.slate, w: 46, p: 0.9, len: 340 },
      { y0: -90, y1: SEA, color: C.mist, w: 36, p: 0.85, len: 300 }
    ])
    bands(k, -10, 820, [
      { y0: -800, y1: -330, color: C.tangerine, w: 54, p: 0.85, len: 380 },
      { y0: -360, y1: -80, color: C.marigold, w: 46, p: 0.85, len: 340 },
      { y0: -110, y1: SEA, color: C.butter, w: 36, p: 0.9, len: 300 }
    ])
    const R = rng('storm-sky')
    for (let i = 0; i < 9; i++) cloud(k, -760 + (i % 5) * 150 + R() * 60, -220 - Math.floor(i / 5) * 200 - R() * 80, 100 + R() * 60, { color: i % 2 ? GLOOM : C.slate, shade: C.navy, p: 0.95, n: 5 })
    glow(k, 470, -300, [{ r: 78, color: C.butter, p: 0.9 }, { r: 130, color: C.ivory, p: 0.6 }, { r: 200, color: C.butter, p: 0.5 }], { r0: 76, r1: 200, w: 20, mix: 30, len: 120 })
    disc(k, 470, -300, 74, [C.ivory, null, C.butter], { line: false })
    sunRays(k, 470, -300, 92, 150, 16, { color: C.ivory, w: 8, p: 0.9 })
    for (const [x, y, l] of [[250, -420, 200], [600, -120, 180], [300, -40, 160]]) streak(k, x, y, l, { color: C.ivory, under: C.peach, n: 4, h: 7, p: 0.8 })
    glow(k, AT[0], AT[1], [{ r: 170, color: C.mist, p: 0.8 }, { r: 215, color: C.ivory, p: 0.5 }], { r0: 172, r1: 215, w: 16, mix: 20, len: 120 })
    bands(k, -820, 30, [
      { y0: SEA, y1: SEA + 50, color: C.dusk, w: 22, p: 0.95, len: 320 },
      { y0: SEA + 40, y1: 800, color: M.sea, w: 40, p: 0.95, len: 380 },
      { y0: SEA + 60, y1: 800, color: C.teal, w: 26, p: 0.6, len: 280, n: 9 },
      { y0: SEA + 10, y1: 700, color: C.ivory, w: 6, p: 0.7, len: 150, n: 12 }
    ])
    const land = [[-30, SEA + 30], [60, SEA - 6], [200, SEA - 30], [380, SEA - 10], [560, SEA - 44], [640, SEA - 110], [668, SEA - 116], [710, SEA - 40], [820, SEA - 20]]
    ridge(k, land, 900, { colors: [C.clay, C.umber, C.tangerine], w: 40, p: 1.05, ps: [1.1, 0.55, 0.35], angle: 6, line: false })
    k.wax([[654, SEA - 114], [640, SEA - 60], [600, SEA - 10], [610, SEA + 60]], { color: C.marigold, w: 7, p: 1, hand: 1.6 })
    for (let i = 0; i < 12; i++) {
      const x = 80 + R() * 700
      const y = SEA + 40 + R() * 600
      k.wax([[x, y], [x + 30 + R() * 40, y + 20 + R() * 30], [x + 20, y + 70 + R() * 40]], { color: i % 3 ? C.bark : C.tangerine, w: 4 + R() * 3, p: 0.85, hand: 1.4 })
    }
    k.wax([[-30, SEA + 34], [-10, 300], [-60, 520], [-20, 800]], { color: C.ivory, w: 9, p: 0.85, hand: 2 })
    S.portal()
    ringVeil(S, 'calm', AT, BR, [C.sky, C.mist, C.ivory])
    ringRim(S, 'calmrim', AT, BR, C.pine, { ink: 'blue' })
    const Q = S.puppet('rayquaza', { rho: 1, animate: (t, rig) => rig.set('root', { rot: t * 0.07 }) })
    Q.rig.bone('turn', { at: AT })
    Q.rig.get('root').at = AT
    rayquazaRing(Q.ink, AT, BR + 34)
    const K = S.puppet('kyogre', { rho: 1.05, animate: (t, rig) => rig.set('root', { ty: 10 * Math.sin(t * 0.9), rot: 0.05 * Math.sin(t * 0.9 + 1) }) })
    K.rig.bone('turn', { at: [-350, 130] })
    K.rig.get('root').at = [-350, 130]
    K.ink.at({ x: -350, y: 120, s: 1.05, rot: -0.3 }, () => kyogre(K.ink))
    const G = S.puppet('groudon', { rho: 1.05, animate: (t, rig) => rig.set('root', { rot: 0.02 * Math.sin(t * 0.8) }) })
    G.rig.bone('turn', { at: [350, 290] })
    G.rig.get('root').at = [350, 290]
    G.ink.at({ x: 370, y: 290, s: 0.88 }, () => groudon(G.ink))
    S.live('weather', { rho: 1.08 }, (q, t) => {
      const frame = Math.floor(t * 12)
      for (let i = 0; i < 70; i++) {
        const F = rng('storm-line', i)
        const D = rng('storm-drop', i, frame)
        const x = -700 + F() * 660 + (D() - 0.5) * 50
        const y = -560 + D() * 1100
        const len = 34 + 40 * F()
        q.wax([[x + len * 0.3, y - len], [x, y]], { color: F() < 0.55 ? C.mist : C.ivory, w: 2 + 1.2 * F(), p: 0.5 + 0.35 * F(), hand: 0, seed: i, boil: 0 })
      }
      for (let i = 0; i < 5; i++) {
        const u = (t * 0.5 + i / 5) % 1
        const r = 30 + 90 * u
        q.wax(arc(-340 + (i - 2) * 50, 200, r, 3.5, 5.9, 8, r * 0.5), { color: C.ivory, w: 5, p: 0.9 * (1 - u), hand: 0.6, seed: 100 + i })
      }
      for (let i = 0; i < 14; i++) {
        const F = rng('storm-ember', i)
        const u = (t * (0.2 + 0.2 * F()) + F()) % 1
        q.dot(120 + F() * 660 + Math.sin(t * 2 + i) * 10, lerp(420, 60, u), 2.6 + F() * 2, { tool: 'wax', color: i % 2 ? C.marigold : C.scarlet, p: 1 - u, seed: 200 + i })
      }
      const fl = (t / 5.5) % 1
      if (fl < 0.04 || (fl > 0.07 && fl < 0.09)) {
        const F = rng('storm-bolt', Math.floor(t / 5.5))
        let x = -640 + F() * 380
        let y = -420
        const pts = [[x, y]]
        for (let i = 0; i < 7; i++) {
          x += (F() - 0.5) * 70
          y += 50 + F() * 24
          pts.push([x, y])
        }
        q.wax(pts, { color: C.butter, w: 7, p: 0.6, hand: 0, seed: 300 })
        q.pen(pts, { ink: 'white', w: 3.4, p: 1, hand: 0, seed: 301 })
      }
    })
    const fr = S.layer('front', { rho: 1.35 })
    ridge(fr, [[-900, 430], [-720, 380], [-560, 440], [-420, 600]], 900, { colors: [C.navy, M.sea], w: 34, p: 1.1, ps: [1.1, 0.5], line: false })
    fr.wax([[-900, 428], [-720, 378], [-560, 438], [-420, 598]], { color: C.ivory, w: 8, p: 0.9, hand: 1.6 })
    ridge(fr, [[430, 620], [540, 470], [700, 420], [900, 450]], 900, { colors: [C.bark, C.umber], w: 34, p: 1.1, ps: [1.15, 0.4], line: false })
  }
}
