import { C } from './palette.js'
import { ellipse, arc } from '../engine/geom.js'
import { part } from './mon.js'

export const E = {
  eevee: '#A9713E',
  cream: '#F4E6BC',
  vap: '#6DB6DC',
  vapD: '#2E5F96',
  jolt: '#F5D23C',
  flare: '#E8662B',
  esp: '#CDA6E2',
  espD: '#8E63B0',
  umb: '#2B2A30',
  ring: '#F6DB4E',
  leafeon: '#EBDCA4',
  glace: '#A6DDEA',
  glaceD: '#3E8FB0',
  sylv: '#F8F0EA',
  pink: '#F29BB8',
  blue: '#7CC4EA'
}

const HEAD = [[-8, -92], [2, -114], [26, -120], [46, -106], [56, -90], [42, -74], [14, -70], [-4, -78]]
const spot = (k, x, y, rx, ry, color) => k.scribble(ellipse(x, y, rx, ry, 12), { color, w: Math.max(2.5, Math.min(rx, ry) * 0.7), p: 1.15, register: 0 })
const ring = (k, x, y, rx, ry) => k.ellipse(x, y, rx, ry, { tool: 'wax', color: E.ring, w: 3.6, p: 1.15, n: 12 })

function fox(k, c, f = {}) {
  const o = { ink: f.ink ?? 'night', lp: f.lp ?? 0.75 }
  const B = f.bind ?? ((name, fn) => fn())
  const paw = f.paw ?? c
  const leg = (pts, col) => {
    k.wax(pts, { color: col, w: 12, p: 1.15, hand: 0.4 })
    k.wax(pts, { color: col, w: 8, p: 1.15, hand: 0.4 })
  }
  B('tail', () => f.tail?.(o))
  leg([[25, -42], [28, -6]], f.far ?? c)
  k.wax([[24, -3], [38, -3]], { color: paw, w: 7, p: 1.15, hand: 0.3 })
  part(k, [[-36, -28], [-26, -60], [0, -72], [24, -62], [30, -34], [20, -6], [-22, -2], [-38, -10]], c, { w: 10, ...o })
  f.back?.(o)
  k.pen(arc(-16, -22, 22, -2.7, -0.3, 8), { ink: o.ink, w: 2.2, p: 0.55 })
  leg([[11, -42], [12, -6]], c)
  k.wax([[7, -3], [22, -3]], { color: paw, w: 8, p: 1.15, hand: 0.3 })
  k.wax([[-24, -3], [-2, -3]], { color: paw, w: 8, p: 1.15, hand: 0.3 })
  f.ruff?.(o)
  B('head', () => {
    f.earFar?.(o)
    part(k, HEAD, c, { w: 9, ...o })
    f.ears?.(o)
    spot(k, 31, -96, 6.5 * (f.es ?? 1), 8 * (f.es ?? 1), f.eye ?? C.black)
    k.dot(29, -99, 1.4, { ink: 'white' })
    k.dot(54, -89, 2.4, { ink: f.nose ?? 'night' })
    f.face?.(o)
  })
}

const ear = (k, pts, c, inner, o) => {
  part(k, pts, c, { raw: true, w: 6, ...o })
  if (inner) k.scribble(pts.map(([x, y]) => [pts[1][0] + (x - pts[1][0]) * 0.62 + (pts[0][0] + pts[2][0] - 2 * pts[1][0]) * 0.1, pts[1][1] + (y - pts[1][1]) * 0.62 + 12]), { color: inner, w: 4, p: 1.1, register: 0 })
}
const FAR = [[22, -116], [40, -166], [48, -108]]
const NEAR = [[-6, -104], [-20, -164], [22, -118]]

export function eevee(k, bind) {
  fox(k, E.eevee, {
    bind,
    far: '#8A5A30',
    tail: (o) => {
      part(k, [[-30, -12], [-64, -22], [-92, -58], [-80, -104], [-56, -92], [-42, -62], [-32, -40]], E.eevee, { w: 10, ...o })
      part(k, [[-90, -70], [-80, -106], [-56, -94], [-62, -72], [-74, -62]], E.cream, { w: 7, ...o })
    },
    ruff: (o) => part(k, [[-16, -78], [-24, -58], [-10, -60], [-6, -42], [8, -54], [18, -40], [26, -56], [40, -50], [40, -72], [14, -70]], E.cream, { raw: true, w: 7, ...o }),
    earFar: (o) => ear(k, FAR, '#8A5A30', null, o),
    ears: (o) => ear(k, NEAR, E.eevee, C.bark, o),
  })
}

export function vaporeon(k) {
  fox(k, E.vap, {
    tail: (o) => {
      const t = [[-30, -14], [-62, -8], [-88, -30], [-90, -62]]
      k.wax(t, { color: E.vap, w: 15, p: 1.15, hand: 0.5 })
      k.wax(t, { color: E.vap, w: 11, p: 1.15, hand: 0.5 })
      k.pen(t.map(([x, y]) => [x - 5, y + 7]), { ink: 'night', w: 2.2, p: 0.6 })
      part(k, [[-92, -56], [-122, -76], [-98, -80], [-92, -108], [-76, -78], [-80, -58]], E.vapD, { raw: true, w: 6, ...o })
    },
    back: () => {
      for (const [x, y] of [[-28, -52], [-14, -66], [2, -72]]) part(k, [[x - 7, y + 4], [x - 4, y - 14], [x + 8, y]], E.vapD, { raw: true, w: 4, line: false })
    },
    ruff: (o) => part(k, [[-12, -78], [-20, -56], [-4, -62], [2, -44], [14, -58], [26, -46], [32, -60], [42, -70], [14, -70]], C.ivory, { raw: true, w: 6, ...o }),
    earFar: (o) => part(k, [[26, -116], [30, -150], [46, -144], [44, -108]], C.butter, { raw: true, w: 5, ...o }),
    ears: (o) => {
      part(k, [[4, -112], [-24, -146], [-22, -112], [-36, -96], [-6, -88]], C.butter, { raw: true, w: 6, ...o })
      part(k, [[12, -116], [8, -152], [28, -146], [30, -118]], C.butter, { raw: true, w: 5, ...o })
      k.pen([[2, -106], [-18, -134]], { ink: 'night', w: 2, p: 0.5 })
      k.pen([[0, -98], [-28, -100]], { ink: 'night', w: 2, p: 0.5 })
      k.wax([[4, -116], [26, -122], [44, -110]], { color: E.vapD, w: 5, p: 1.1 })
    }
  })
}

export function jolteon(k) {
  const Y = E.jolt
  fox(k, Y, {
    far: '#D9B332',
    tail: (o) => {
      for (const p of [[[-34, -8], [-66, -2], [-36, -28]], [[-36, -26], [-70, -34], [-30, -46]], [[-30, -44], [-58, -68], [-18, -62]], [[-18, -60], [-30, -92], [0, -70]]]) part(k, p, Y, { raw: true, w: 6, ...o })
    },
    ruff: (o) => part(k, [[-14, -80], [-30, -62], [-10, -62], [-14, -40], [4, -54], [12, -34], [22, -54], [40, -44], [38, -72], [14, -70]], C.ivory, { raw: true, w: 6, ...o }),
    earFar: (o) => ear(k, [[22, -116], [46, -172], [48, -108]], '#D9B332', null, o),
    ears: (o) => {
      ear(k, [[-6, -104], [-24, -172], [22, -118]], Y, C.black, o)
      part(k, [[-6, -84], [-30, -86], [-8, -100]], Y, { raw: true, w: 4, ...o })
      part(k, [[-4, -98], [-28, -112], [0, -110]], Y, { raw: true, w: 4, ...o })
    },
    eye: '#4A2A6A'
  })
}

export function flareon(k) {
  const F = E.flare
  fox(k, F, {
    far: '#C24E1E',
    tail: (o) => {
      part(k, [[-28, -10], [-64, -14], [-94, -48], [-90, -94], [-62, -110], [-40, -82], [-30, -46]], E.cream, { w: 11, tint: C.butter, tp: 0.5, cover: 0.5, ...o })
      for (const [a, b] of [[[-70, -40], [-76, -84]], [[-52, -36], [-56, -84]]]) k.pen([a, b], { ink: 'sepia', w: 2, p: 0.5 })
    },
    ruff: (o) => part(k, [[-20, -82], [-32, -58], [-18, -42], [0, -32], [16, -42], [30, -34], [44, -52], [42, -74], [14, -68]], E.cream, { w: 9, tint: C.butter, tp: 0.5, cover: 0.5, ...o }),
    earFar: (o) => ear(k, FAR, '#C24E1E', null, o),
    ears: (o) => {
      ear(k, NEAR, F, C.bark, o)
      part(k, [[6, -114], [6, -146], [20, -132], [30, -150], [38, -114]], E.cream, { raw: true, w: 6, ...o })
    }
  })
}

export function espeon(k) {
  const P = E.esp
  fox(k, P, {
    far: '#B58CCB',
    tail: () => {
      const t = [[-30, -12], [-62, -18], [-82, -48], [-78, -82]]
      k.wax(t, { color: P, w: 8, p: 1.15, hand: 0.5 })
      k.wax(t, { color: P, w: 6, p: 1.15, hand: 0.5 })
      for (const e of [[-96, -106], [-62, -108]]) k.wax([[-78, -80], e], { color: P, w: 7, p: 1.15, hand: 0.3 })
      k.pen([[-36, -6], [-66, -12], [-88, -46], [-84, -80], [-100, -108]], { ink: 'night', w: 2, p: 0.55 })
    },
    earFar: (o) => ear(k, [[22, -116], [56, -160], [48, -106]], '#B58CCB', null, o),
    ears: (o) => {
      ear(k, [[-6, -102], [-40, -152], [22, -118]], P, E.espD, o)
      part(k, [[2, -84], [-24, -74], [-22, -62], [4, -74]], P, { raw: true, w: 4, ...o })
      spot(k, 37, -109, 4.5, 4.5, C.scarlet)
    },
    eye: E.espD
  })
}

export function umbreon(k) {
  const K = E.umb
  fox(k, K, {
    ink: 'white',
    lp: 0.55,
    nose: 'white',
    eye: C.scarlet,
    es: 0.7,
    tail: (o) => {
      part(k, [[-30, -12], [-60, -22], [-84, -56], [-72, -96], [-56, -62], [-36, -40]], K, { w: 8, ...o })
      k.wax([[-82, -62], [-62, -70]], { color: E.ring, w: 6, p: 1.15, hand: 0.3 })
    },
    back: () => {
      ring(k, -17, -24, 8, 7)
      ring(k, 12, -24, 5, 4)
    },
    earFar: (o) => ear(k, FAR, K, null, o),
    ears: (o) => {
      ear(k, NEAR, K, null, o)
      k.wax([[-12, -128], [8, -134]], { color: E.ring, w: 6, p: 1.15, hand: 0.3 })
      k.wax([[28, -138], [42, -134]], { color: E.ring, w: 5, p: 1.15, hand: 0.3 })
      ring(k, 16, -104, 6, 5)
    }
  })
}

const leaf = (k, pts, o, color = C.deep) => {
  part(k, pts, color, { w: 6, ...o })
  k.pen([pts[0], pts[Math.floor(pts.length / 2)]], { ink: 'night', w: 2, p: 0.5 })
}

export function leafeon(k) {
  fox(k, E.leafeon, {
    far: '#CDBB80',
    paw: C.umber,
    eye: '#5C3D2B',
    tail: (o) => leaf(k, [[-30, -12], [-58, -36], [-72, -84], [-52, -116], [-34, -78], [-28, -40]], o),
    back: () => {
      for (const [x, y, r] of [[-24, -44, -0.8], [14, -26, 0.5], [-10, -62, -0.3]]) k.wax([[x, y], [x + Math.cos(r) * 14, y - 12 + Math.sin(r) * 6]], { color: C.deep, w: 6, p: 1.1, hand: 0.3 })
    },
    earFar: (o) => leaf(k, [[24, -114], [34, -150], [58, -158], [50, -110]], o, C.pine),
    ears: (o) => {
      leaf(k, [[0, -106], [-30, -128], [-34, -162], [-6, -148], [18, -118]], o)
      leaf(k, [[24, -118], [22, -150], [38, -176], [46, -146], [40, -116]], o, '#4E9A50')
    }
  })
}

const gem = (k, x, y, w, h, o) => part(k, [[x, y - h], [x + w, y], [x, y + h], [x - w, y]], E.glaceD, { raw: true, w: 5, ...o })

export function glaceon(k) {
  fox(k, E.glace, {
    far: '#86C4D6',
    paw: E.glaceD,
    eye: C.navy,
    tail: (o) => {
      const t = [[-30, -12], [-58, -20], [-76, -46]]
      k.wax(t, { color: E.glace, w: 11, p: 1.15, hand: 0.4 })
      k.wax(t, { color: E.glace, w: 8, p: 1.15, hand: 0.4 })
      k.pen(t.map(([x, y]) => [x - 4, y + 6]), { ink: 'night', w: 2, p: 0.55 })
      gem(k, -84, -70, 15, 28, o)
    },
    back: (o) => {
      gem(k, -24, -40, 7, 11, { ...o, line: false })
      gem(k, -6, -56, 6, 10, { ...o, line: false })
    },
    earFar: (o) => ear(k, FAR, '#86C4D6', null, o),
    ears: (o) => {
      ear(k, [[-6, -104], [-18, -156], [22, -118]], E.glace, E.glaceD, o)
      part(k, [[4, -106], [-16, -92], [-14, -52], [4, -80]], E.glaceD, { raw: true, w: 5, ...o })
      part(k, [[18, -120], [30, -140], [44, -116], [32, -104]], E.glaceD, { raw: true, w: 5, ...o })
    }
  })
}

export function sylveon(k) {
  const P = E.pink
  const ribbon = (pts) => {
    k.wax(pts, { color: C.ivory, w: 7, p: 1.15, hand: 0.6 })
    k.wax(pts.slice(-2), { color: E.blue, w: 7, p: 1.15, hand: 0.3 })
    const [a, b] = pts.slice(-2)
    k.wax([[b[0] - (b[0] - a[0]) * 0.3, b[1] - (b[1] - a[1]) * 0.3], b], { color: P, w: 8, p: 1.15, hand: 0.3 })
    k.pen(pts.map(([x, y]) => [x, y - 5]), { ink: 'night', w: 1.8, p: 0.5 })
  }
  const bow = (x, y, s, o) => {
    part(k, [[x, y], [x - 16 * s, y - 12 * s], [x - 16 * s, y + 10 * s]], P, { raw: true, w: 4, ...o })
    part(k, [[x, y], [x + 16 * s, y - 12 * s], [x + 16 * s, y + 10 * s]], P, { raw: true, w: 4, ...o })
    spot(k, x, y, 4 * s, 4 * s, C.ivory)
  }
  fox(k, E.sylv, {
    far: P,
    paw: P,
    eye: E.blue,
    tail: (o) => part(k, [[-30, -12], [-62, -20], [-88, -54], [-76, -98], [-56, -66], [-36, -40]], P, { w: 9, ...o }),
    ruff: (o) => {
      ribbon([[8, -62], [34, -36], [54, -50], [78, -30]])
      ribbon([[6, -62], [-18, -42], [-44, -52], [-62, -34]])
      bow(10, -66, 1, o)
    },
    earFar: (o) => ear(k, FAR, P, null, o),
    ears: (o) => {
      ear(k, NEAR, P, E.blue, o)
      ribbon([[2, -112], [-22, -100], [-40, -116], [-60, -98]])
      bow(4, -114, 0.8, o)
    },
    face: () => k.dot(32, -95, 2.4, { ink: 'night' })
  })
}

export const RING = [vaporeon, jolteon, flareon, espeon, umbreon, leafeon, glaceon, sylveon]
export const TINT = [E.vap, E.jolt, E.flare, E.esp, E.ring, C.leaf, E.glace, E.pink]
