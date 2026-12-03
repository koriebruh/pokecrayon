import { ellipse } from '../engine/geom.js'

export const order = [
  ['egg', 'egg.js', 0, 6],
  ['arceus', 'arceus.js', 0, 6],
  ['rift', 'rift.js', 0, 6],
  ['lakes', 'lakes.js', 0, 6],
  ['giratina', 'giratina.js', 0, 6],
  ['regis', 'regis.js', 0, 6],
  ['storm', 'storm.js', 0, 6],
  ['mew', 'mew.js', 0, 6],
  ['celebi', 'celebi.js', 0, 6],
  ['kanto', 'kanto.js', 0, 6],
  ['birds', 'birds.js', 0, 6],
  ['starters', 'starters.js', 0, 6],
  ['kantofav', 'kantofav.js', 0, 6],
  ['eevee', 'eevee.js', 0, 6],
  ['lugia', 'lugia.js', 0, 6],
  ['johto', 'johto.js', 0, 6],
  ['hoennsky', 'hoennsky.js', 0, 6],
  ['darkrai', 'darkrai.js', 0, 6],
  ['hidden', 'hidden.js', 0, 6],
  ['unova', 'unova.js', 0, 6],
  ['kyurem', 'kyurem.js', 0, 6],
  ['swords', 'swords.js', 0, 6],
  ['forces', 'forces.js', 0, 6],
  ['unovamyth', 'unovamyth.js', 0, 6],
  ['kalos', 'kalos.js', 0, 6],
  ['zygarde', 'zygarde.js', 0, 6],
  ['kalosmyth', 'kalosmyth.js', 0, 6],
  ['alola', 'alola.js', 0, 6],
  ['necrozma', 'necrozma.js', 0, 6],
  ['ultra', 'ultra.js', 0, 6],
  ['tapu', 'tapu.js', 0, 6],
  ['alolamyth', 'alolamyth.js', 0, 6],
  ['galar', 'galar.js', 0, 6],
  ['calyrex', 'calyrex.js', 0, 6],
  ['dojo', 'dojo.js', 0, 6],
  ['paldea', 'paldea.js', 0, 6],
  ['terapagos', 'terapagos.js', 0, 6],
  ['paradox', 'paradox.js', 0, 6],
  ['ruin', 'ruin.js', 0, 6],
  ['kitakami', 'kitakami.js', 0, 6],
  ['heroes', 'heroes.js', 0, 6],
  ['today', 'today.js', 0, 6]
]

function blank(id, ma, ratio) {
  const r = 700 / ratio
  return {
    id,
    ma,
    ratio,
    alt: '',
    name: id,
    when: '...',
    portal: { at: [0, 0], hole: ellipse(0, 0, r, r, 40) },
    build(S) {
      S.portal()
      S.layer('rim', { rho: 1 }).ellipse(0, 0, r + 4, r + 4, { ink: 'light', n: 40 })
    }
  }
}

export async function load(only) {
  const list = only ? order.filter(([id]) => only.includes(id)) : order
  return Promise.all(
    list.map(async ([id, file, ma, ratio]) => {
      try {
        const m = await import(`./${file}`)
        if (!m.default || typeof m.default.build !== 'function') throw new Error('no scene exported')
        return m.default
      } catch (err) {
        console.warn(`scene ${id} did not load: ${err.message}`)
        if (typeof window !== 'undefined' && window.__mark) window.__mark(`scene ${id} did not load: ${err.message}`)
        return blank(id, ma, ratio)
      }
    })
  )
}
