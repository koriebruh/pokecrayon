const MOODS = {
  void: { chord: [55, 82.4, 110], wave: 'sine', cut: 500, noise: 'wind', level: 0.5, sfx: ['boom'], every: 7 },
  holy: { chord: [130.8, 196, 261.6, 329.6], wave: 'triangle', cut: 1400, noise: null, level: 0.4, sfx: ['chime'], every: 3, arp: 0.5 },
  clash: { chord: [73.4, 110, 146.8, 174.6], wave: 'sawtooth', cut: 700, noise: 'wind', level: 0.36, sfx: ['roar', 'zap', 'boom', 'zap'], every: 2.2, drum: 0.6 },
  dark: { chord: [49, 58.3, 98, 116.5], wave: 'sawtooth', cut: 420, noise: 'wind', level: 0.4, sfx: ['roar', 'boom'], every: 4.5, drum: 1.2 },
  storm: { chord: [65.4, 98, 130.8, 155.6], wave: 'sawtooth', cut: 600, noise: 'rain', level: 0.34, sfx: ['thunder', 'roar', 'thunder'], every: 3, drum: 0.75 },
  jungle: { chord: [146.8, 220, 293.7, 370], wave: 'triangle', cut: 1600, noise: 'leaves', level: 0.3, sfx: ['chirp', 'chime', 'chirp'], every: 2.4, arp: 0.6 },
  lab: { chord: [61.7, 92.5, 123.5, 185], wave: 'square', cut: 520, noise: 'fire', level: 0.26, sfx: ['zap', 'boom', 'zap'], every: 2.6, drum: 0.9 },
  fire: { chord: [87.3, 130.8, 174.6, 207.7], wave: 'triangle', cut: 900, noise: 'fire', level: 0.36, sfx: ['roar', 'chime', 'thunder'], every: 3.4, arp: 0.75 },
  cosmic: { chord: [98, 147, 196, 277.2], wave: 'sine', cut: 1800, noise: 'wind', level: 0.42, sfx: ['chime', 'zap', 'chime'], every: 2.8, arp: 0.4 },
  meadow: { chord: [174.6, 220, 261.6, 349.2], wave: 'triangle', cut: 1800, noise: 'leaves', level: 0.3, sfx: ['chirp', 'squeak', 'chirp'], every: 2.2, arp: 0.45 }
}
const NOISE = { wind: ['bandpass', 380, 0.6, 0.16], rain: ['highpass', 2400, 0.4, 0.2], fire: ['bandpass', 900, 0.8, 0.14], leaves: ['bandpass', 3200, 0.5, 0.05] }

export function createSound(moods) {
  let ac = null
  let master = null
  let noiseBuf = null
  let on = false
  let music = null
  const voices = new Map()
  const clock = { sfx: 0, arp: 0, drum: 0, step: 0, n: 0 }

  const env = (g, t, peak, a, d) => {
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(peak, t + a)
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d)
  }
  const tone = (type, f0, f1, t, dur, peak, dest = master) => {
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
  const burst = (type, freq, t, dur, peak, sweep) => {
    const s = ac.createBufferSource()
    const f = ac.createBiquadFilter()
    const g = ac.createGain()
    s.buffer = noiseBuf
    s.loop = true
    f.type = type
    f.frequency.setValueAtTime(freq, t)
    if (sweep) f.frequency.exponentialRampToValueAtTime(sweep, t + dur)
    env(g, t, peak, 0.02, dur)
    s.connect(f).connect(g).connect(master)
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
      sh.connect(f).connect(master)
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
    const m = MOODS[name]
    const out = ac.createGain()
    out.gain.value = 0
    out.connect(master)
    const lp = ac.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = m.cut
    lp.Q.value = 0.7
    const pad = ac.createGain()
    pad.gain.value = m.level / m.chord.length
    lp.connect(pad).connect(out)
    m.chord.forEach((f, i) => {
      for (const det of [-5, 6]) {
        const o = ac.createOscillator()
        o.type = m.wave
        o.frequency.value = f
        o.detune.value = det + i * 2
        o.connect(lp)
        o.start()
      }
    })
    const lfo = ac.createOscillator()
    const lg = ac.createGain()
    lfo.frequency.value = 0.07 + Math.random() * 0.06
    lg.gain.value = m.cut * 0.45
    lfo.connect(lg).connect(lp.frequency)
    lfo.start()
    if (m.noise) {
      const [type, freq, q, level] = NOISE[m.noise]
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
    const v = { out, m }
    voices.set(name, v)
    return v
  }

  function start() {
    if (ac) return ac.resume()
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    ac = new AC()
    master = ac.createGain()
    master.gain.value = 0
    const comp = ac.createDynamicsCompressor()
    master.connect(comp).connect(ac.destination)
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
      if (!music) {
        music = new Audio(new URL('../assets/theme.mp3', import.meta.url))
        music.loop = true
        music.volume = 0.3
      }
      if (on) music.play().catch(() => {})
      else music.pause()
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
      for (const [name, v] of voices) v.out.gain.setTargetAtTime((want.get(name) ?? 0) * (paused ? 0.25 : 0.6), t, 0.5)
      const lead = MOODS[w > 0.5 ? b : a]
      if (clock.scene !== undefined && clock.scene !== j) {
        burst('bandpass', 300, t, 0.9, 0.3, 2600)
        tone('sine', 220, 660, t + 0.05, 0.7, 0.12)
      }
      clock.scene = j
      if (paused) return
      if (t > clock.sfx) {
        if (clock.sfx) FX[lead.sfx[clock.n++ % lead.sfx.length]](t + 0.02)
        clock.sfx = t + lead.every * (0.6 + Math.random() * 0.9)
      }
      if (lead.drum && t > clock.drum) {
        tone('sine', 95, 38, t + 0.02, 0.32, 0.5)
        if (clock.step++ % 4 === 3) tone('sine', 140, 50, t + 0.02 + lead.drum * 0.5, 0.2, 0.3)
        clock.drum = t + lead.drum
      }
      if (lead.arp && t > clock.arp) {
        const c = lead.chord
        const note = c[[0, 2, 1, 3, 2, 1][clock.step++ % 6] % c.length] * 2
        tone('triangle', note, note, t + 0.02, lead.arp * 1.6, 0.07)
        clock.arp = t + lead.arp
      }
    }
  }
}
