// One band, one key. Every mood is a four-bar progression on the white keys (C major / A minor),
// so scenes can hand over at a bar line without ever clashing. Music, ambience and effects run on
// separate buses; effects duck the music so they are never buried.
const _ = null
const MOODS = {
  void: { prog: ['Am', 'F', 'Am', 'Em'], wave: 'sine', cut: 700, lo: 60, arp: [[0, _, _, _, _, _, 2, _], [_, _, 1, _, _, _, _, _]], noise: 'wind', sfx: ['boom'], every: 7 },
  holy: { prog: ['C', 'G', 'Am', 'F'], wave: 'triangle', cut: 1600, lo: 72, arp: [[0, _, 1, _, 2, _, 3, _], [0, 1, 2, 3, 2, _, 1, _]], noise: null, sfx: ['chime'], every: 4 },
  clash: { prog: ['Am', 'F', 'G', 'Em'], wave: 'sawtooth', cut: 600, lo: 60, arp: [[0, _, 0, 2, _, 1, _, 2], [0, 2, 1, 2, 3, _, 2, _]], drum: 'full', noise: 'wind', sfx: ['roar', 'zap', 'boom', 'zap'], every: 3 },
  dark: { prog: ['Am', 'Em', 'F', 'Em'], wave: 'sawtooth', cut: 380, lo: 60, arp: [[_, _, _, _, 0, _, _, _], [_, _, 1, _, _, _, 0, _]], drum: 'slow', noise: 'wind', sfx: ['roar', 'boom'], every: 5 },
  storm: { prog: ['Dm', 'C', 'G', 'Am'], wave: 'sawtooth', cut: 550, lo: 60, arp: [[0, _, 2, _, 1, _, 2, _], [0, 1, 2, _, 3, _, 2, _]], drum: 'full', noise: 'rain', sfx: ['thunder', 'roar', 'thunder'], every: 4 },
  jungle: { prog: ['C', 'F', 'C', 'G'], wave: 'triangle', cut: 1600, lo: 72, arp: [[0, 1, 2, _, 1, 2, 3, _], [0, 2, 1, 3, 2, _, 1, _]], noise: 'leaves', sfx: ['chirp', 'chime', 'chirp'], every: 3 },
  lab: { prog: ['Em', 'C', 'Am', 'G'], wave: 'triangle', cut: 700, lo: 72, arp: [[0, _, _, 2, _, _, 1, _], [0, _, 2, _, 1, _, 3, _]], drum: 'slow', noise: 'fire', sfx: ['zap', 'boom', 'zap'], every: 3.5 },
  fire: { prog: ['Dm', 'G', 'C', 'Am'], wave: 'triangle', cut: 900, lo: 60, arp: [[0, _, 1, _, 2, _, 1, _], [0, _, 2, 3, _, 2, 1, _]], noise: 'fire', sfx: ['roar', 'chime', 'thunder'], every: 4 },
  cosmic: { prog: ['F', 'C', 'G', 'Am'], wave: 'sine', cut: 1800, lo: 72, arp: [[0, _, _, 2, _, _, 3, _], [_, 1, _, _, 2, _, _, 3]], noise: 'wind', sfx: ['chime', 'zap', 'chime'], every: 4 },
  meadow: { prog: ['F', 'C', 'G', 'C'], wave: 'triangle', cut: 1800, lo: 72, arp: [[0, _, 2, _, 1, _, 2, _], [0, 1, 2, 3, _, 2, _, _]], noise: 'leaves', sfx: ['chirp', 'squeak', 'chirp'], every: 3 }
}
const NOISE = { wind: ['bandpass', 380, 0.6, 0.1], rain: ['highpass', 2400, 0.4, 0.12], fire: ['bandpass', 900, 0.8, 0.08], leaves: ['bandpass', 3200, 0.5, 0.04] }
const STEP = 60 / 84 / 2
const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }
const hz = (n) => 440 * Math.pow(2, (n - 69) / 12)
const fit = (pc, lo) => lo + ((((pc - lo) % 12) + 12) % 12)
export const chord = (name) => [0, name.endsWith('m') ? 3 : 4, 7].map((x) => (PC[name[0]] + x) % 12)

// makeContext lets tools/film.mjs render the same music offline into the tour video
export function createSound(moods, makeContext) {
  let ac = null
  let master = null
  let sfx = null
  let duck = null
  let band = null
  let amb = null
  let lead = null
  let padLp = null
  let noiseBuf = null
  let on = false
  let leadName = 'void'
  let barMood = MOODS.void
  let tones = []
  const voices = new Map()
  const clock = { sfx: 0, n: 0, next: 0, i: 0 }

  const env = (g, t, peak, a, d) => {
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(peak, t + a)
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d)
  }
  const tone = (type, f0, f1, t, dur, peak, dest = sfx) => {
    const o = ac.createOscillator()
    const g = ac.createGain()
    o.type = type
    o.frequency.setValueAtTime(f0, t)
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur)
    env(g, t, peak, 0.01, dur)
    o.connect(g).connect(dest)
    o.start(t)
    o.stop(t + dur + 0.1)
    return o
  }
  const burst = (type, freq, t, dur, peak, sweep, dest = sfx) => {
    const s = ac.createBufferSource()
    const f = ac.createBiquadFilter()
    const g = ac.createGain()
    s.buffer = noiseBuf
    s.loop = true
    f.type = type
    f.frequency.setValueAtTime(freq, t)
    if (sweep) f.frequency.exponentialRampToValueAtTime(sweep, t + dur)
    env(g, t, peak, 0.02, dur)
    s.connect(f).connect(g).connect(dest)
    s.start(t, Math.random() * 1.5)
    s.stop(t + dur + 0.1)
  }
  const FX = {
    thunder: (t) => {
      burst('lowpass', 900, t, 0.25, 0.5, 200)
      burst('lowpass', 260, t + 0.12, 2.4, 0.6, 50)
    },
    boom: (t) => {
      tone('sine', 130, 34, t, 0.9, 0.6)
      burst('lowpass', 300, t, 0.6, 0.25, 80)
    },
    roar: (t) => {
      const f = ac.createBiquadFilter()
      const sh = ac.createWaveShaper()
      const curve = new Float32Array(256)
      for (let i = 0; i < 256; i++) curve[i] = Math.tanh(((i / 128) - 1) * 6)
      sh.curve = curve
      f.type = 'bandpass'
      f.frequency.setValueAtTime(700, t)
      f.frequency.exponentialRampToValueAtTime(260, t + 1.1)
      f.Q.value = 1.2
      sh.connect(f).connect(sfx)
      const base = 120 + Math.random() * 90
      const o = tone('sawtooth', base * 1.5, base * 0.55, t, 1.1, 0.16, sh)
      tone('square', base * 0.76, base * 0.3, t, 1.1, 0.1, sh)
      const l = ac.createOscillator()
      const lg = ac.createGain()
      l.frequency.value = 26
      lg.gain.value = 22
      l.connect(lg).connect(o.frequency)
      l.start(t)
      l.stop(t + 1.3)
      burst('bandpass', 1200, t, 0.9, 0.08, 500)
    },
    zap: (t) => {
      for (let i = 0; i < 4; i++) tone('square', 1400 + Math.random() * 1600, 220, t + i * 0.055, 0.07, 0.07)
      burst('highpass', 3000, t, 0.25, 0.1)
    },
    chime: (t) => {
      const scale = [523.3, 587.3, 659.3, 784, 880, 1046.5]
      for (let i = 0; i < 3; i++) tone('sine', scale[Math.floor(Math.random() * scale.length)] * (i === 2 ? 2 : 1), 400, t + i * 0.16, 1.3, 0.09)
    },
    chirp: (t) => {
      for (let i = 0; i < 3; i++) tone('sine', 2400 + Math.random() * 600, 3600, t + i * 0.12, 0.08, 0.05)
    },
    squeak: (t) => {
      tone('triangle', 900, 1500, t, 0.12, 0.1)
      tone('triangle', 1300, 1000, t + 0.15, 0.2, 0.1)
    }
  }

  function voice(name) {
    if (voices.has(name)) return voices.get(name)
    const out = ac.createGain()
    out.gain.value = 0
    out.connect(amb)
    const kind = MOODS[name].noise
    if (kind) {
      const [type, freq, q, level] = NOISE[kind]
      const s = ac.createBufferSource()
      const f = ac.createBiquadFilter()
      const g = ac.createGain()
      s.buffer = noiseBuf
      s.loop = true
      f.type = type
      f.frequency.value = freq
      f.Q.value = q
      g.gain.value = level
      s.connect(f).connect(g).connect(out)
      s.start()
      const nl = ac.createOscillator()
      const ng = ac.createGain()
      nl.frequency.value = 0.13
      ng.gain.value = level * 0.5
      nl.connect(ng).connect(g.gain)
      nl.start()
    }
    const v = { out }
    voices.set(name, v)
    return v
  }

  function pad(m, notes, t) {
    const bar = STEP * 8
    padLp.frequency.setTargetAtTime(m.cut, t, 0.4)
    const g = ac.createGain()
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(m.wave === 'sawtooth' ? 0.03 : 0.05, t + 0.5)
    g.gain.setValueAtTime(m.wave === 'sawtooth' ? 0.03 : 0.05, t + bar - 0.1)
    g.gain.linearRampToValueAtTime(0, t + bar + 0.9)
    g.connect(padLp)
    for (const n of notes) {
      for (const det of [-4, 4]) {
        const o = ac.createOscillator()
        o.type = m.wave
        o.frequency.value = hz(n)
        o.detune.value = det
        o.connect(g)
        o.start(t)
        o.stop(t + bar + 1)
      }
    }
  }

  function playStep(i, t) {
    const s = i % 8
    const bar = Math.floor(i / 8)
    if (s === 0) {
      barMood = MOODS[leadName]
      const pcs = chord(barMood.prog[bar % 4])
      pad(barMood, pcs.map((p) => fit(p, 55)), t)
      tones = pcs.map((p) => fit(p, barMood.lo)).sort((a, b) => a - b)
      tones.push(tones[0] + 12)
      const root = hz(fit(pcs[0], 36))
      tone('triangle', root, root, t, STEP * 3.5, 0.2, band)
      tone('triangle', root, root, t + STEP * 4, STEP * 2.5, 0.14, band)
    }
    const m = barMood
    const k = m.arp[bar % 4 === 3 ? 1 : 0][s]
    if (k !== null) {
      const f = hz(tones[k])
      tone('sine', f, f, t, 1.1, 0.08, lead)
      tone('sine', f * 2, f * 2, t, 0.25, 0.02, lead)
    }
    if (m.drum && (s === 0 || (m.drum === 'full' && s === 4))) tone('sine', 95, 40, t, 0.3, 0.3, band)
    if (m.drum === 'full' && (s === 2 || s === 6)) burst('highpass', 6000, t, 0.05, 0.03, 0, band)
  }

  function fire(name, t) {
    FX[name](t)
    duck.gain.cancelScheduledValues(t)
    duck.gain.setTargetAtTime(0.35, t, 0.03)
    duck.gain.setTargetAtTime(1, t + 0.9, 0.5)
  }

  function start() {
    if (ac) return ac.resume()
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC && !makeContext) return
    ac = makeContext ? makeContext() : new AC()
    master = ac.createGain()
    master.gain.value = 0
    const comp = ac.createDynamicsCompressor()
    comp.threshold.value = -8
    comp.ratio.value = 4
    master.connect(comp).connect(ac.destination)
    sfx = ac.createGain()
    sfx.connect(master)
    amb = ac.createGain()
    amb.connect(master)
    duck = ac.createGain()
    duck.connect(master)
    band = ac.createGain()
    band.gain.value = 0.7
    band.connect(duck)
    padLp = ac.createBiquadFilter()
    padLp.type = 'lowpass'
    padLp.Q.value = 0.5
    padLp.connect(band)
    lead = ac.createGain()
    lead.connect(band)
    const echo = ac.createDelay(1)
    const back = ac.createGain()
    const wet = ac.createGain()
    echo.delayTime.value = STEP * 3
    back.gain.value = 0.3
    wet.gain.value = 0.35
    lead.connect(echo)
    echo.connect(back).connect(echo)
    echo.connect(wet).connect(band)
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate)
    const d = noiseBuf.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  }

  return {
    get on() {
      return on
    },
    set(v) {
      on = v
      if (on) start()
      if (master) master.gain.setTargetAtTime(on ? 0.8 : 0, ac.currentTime, 0.25)
    },
    update(pos, paused) {
      if (!ac || !on) return
      const list = moods()
      const n = list.length
      const j = ((Math.floor(pos) % n) + n) % n
      const f = pos - Math.floor(pos)
      const k = Math.min(1, Math.max(0, (f - 0.45) / 0.4))
      const w = k * k * (3 - 2 * k)
      const a = list[j] in MOODS ? list[j] : 'void'
      const b = list[(j + 1) % n] in MOODS ? list[(j + 1) % n] : 'void'
      const want = new Map([[a, 1 - w]])
      want.set(b, (want.get(b) ?? 0) + w)
      for (const name of want.keys()) voice(name)
      const t = ac.currentTime
      for (const [name, v] of voices) v.out.gain.setTargetAtTime(want.get(name) ?? 0, t, 0.5)
      band.gain.setTargetAtTime(paused ? 0.3 : 0.7, t, 0.4)
      leadName = w > 0.5 ? b : a
      if (clock.next < t) clock.next = t + 0.05
      while (clock.next < t + 0.25) {
        playStep(clock.i++, clock.next)
        clock.next += STEP
      }
      if (clock.scene !== undefined && clock.scene !== j) {
        burst('bandpass', 300, t, 0.9, 0.2, 2600)
        tone('sine', 220, 660, t + 0.05, 0.7, 0.08)
      }
      clock.scene = j
      if (paused) return
      if (t > clock.sfx) {
        const m = MOODS[leadName]
        if (clock.sfx) fire(m.sfx[clock.n++ % m.sfx.length], t + 0.02)
        clock.sfx = t + m.every * (0.6 + Math.random() * 0.9)
      }
    }
  }
}
