import { C } from '../kit/palette.js'
import { ellipse } from '../engine/geom.js'
import { arceus, dialga, palkia, kyogre, groudon, rayquazaRing, mew, pikachu, pokeball } from '../kit/mon.js'

export function sheet(dark) {
  return {
    id: dark ? 'labdark' : 'lab',
    ma: 0,
    ratio: 6,
    paper: dark ? '#1F2A44' : undefined,
    portal: { at: [0, 900], hole: ellipse(0, 900, 120, 120, 30) },
    build(S) {
      S.portal()
      const k = S.layer('a', { rho: 1 })
      if (dark) {
        k.at({ x: -260, y: 180, s: 1 }, () => dialga(k))
        k.at({ x: 280, y: 190, s: 1 }, () => palkia(k))
      } else {
        k.at({ x: -380, y: 20, s: 0.8 }, () => arceus(k))
        k.at({ x: -100, y: 0, s: 0.8 }, () => groudon(k))
        k.at({ x: 160, y: -120, s: 0.8 }, () => kyogre(k))
        rayquazaRing(k, [400, -130], 100)
        k.at({ x: -380, y: 180, s: 1.2 }, () => mew(k))
        k.at({ x: -120, y: 290, s: 1 }, () => pikachu(k))
        pokeball(k, [180, 170], 90)
        void C
      }
    }
  }
}
export default sheet(false)
