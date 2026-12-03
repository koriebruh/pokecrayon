import fs from 'node:fs'
import path from 'node:path'
import { root } from './serve.mjs'

const RATE = 44100
const BPM = 150
const E = 60 / BPM / 2
const N = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }
const hz = (n) => 440 * Math.pow(2, (N[n[0]] + 12 * (Number(n[1]) + 1) - 69) / 12)

const LEAD = [
  'E5 - G5 - C6 - G5 E5', 'D5 - G5 - B5 - G5 D5', 'C5 - E5 - A5 - E5 C5', 'F5 - A5 - C6 A5 G5 F5',
  'E5 G5 C6 - E6 - D6 C6', 'B5 - D6 - G5 - A5 B5', 'A5 - C6 - F5 G5 A5 -', 'G5 - - - B5 D6 G6 -',
  'A5 - C6 E6 - C6 A5 -', 'F5 - A5 C6 - A5 F5 -', 'G5 - C6 E6 - D6 C6 -', 'D6 - B5 G5 - A5 B5 -',
  'A5 C6 E6 A6 - E6 C6 -', 'F5 A5 C6 F6 - C6 A5 -', 'F5 G5 A5 B5 C6 D6 E6 F6', 'G6 - - - D6 - G5 -'
]
const CHORD = ['C3 E4 G4', 'G2 D4 G4', 'A2 C4 E4', 'F2 C4 F4', 'C3 E4 G4', 'G2 D4 G4', 'F2 C4 F4', 'G2 D4 G4', 'A2 C4 E4', 'F2 C4 F4', 'C3 E4 G4', 'G2 D4 G4', 'A2 C4 E4', 'F2 C4 F4', 'F2 C4 F4', 'G2 D4 G4']

const total = Math.round(LEAD.length * 8 * E * RATE)
const out = new Float32Array(total)
const pulse = (ph, duty) => (ph % 1 < duty ? 1 : -1)
const tri = (ph) => 4 * Math.abs((ph % 1) - 0.5) - 1

function note(t0, dur, f, wave, vol, decay) {
  const a = Math.round(t0 * RATE)
  const n = Math.round(dur * RATE)
  for (let i = 0; i < n && a + i < total; i++) {
    const t = i / RATE
    const env = Math.min(1, i / 60) * Math.exp(-t * decay) * Math.min(1, (n - i) / 200)
    out[a + i] += wave(f * t) * vol * env
  }
}

let seed = 7
const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x40000000) - 1
function noise(t0, dur, vol) {
  const a = Math.round(t0 * RATE)
  const n = Math.round(dur * RATE)
  let v = 0
  for (let i = 0; i < n && a + i < total; i++) {
    if (i % 3 === 0) v = rnd()
    out[a + i] += v * vol * Math.exp((-i / RATE) * 40)
  }
}

LEAD.forEach((bar, b) => {
  const steps = bar.split(' ')
  const t = b * 8 * E
  for (let i = 0; i < 8; i++) {
    if (steps[i] === '-') continue
    let len = 1
    while (i + len < 8 && steps[i + len] === '-') len++
    note(t + i * E, len * E * 0.95, hz(steps[i]), (p) => pulse(p, 0.25), 0.16, 1.6)
  }
  const [root, a, c] = CHORD[b].split(' ')
  for (let i = 0; i < 8; i++) note(t + i * E, E * 0.9, hz(root) * (i % 2 ? 2 : 1), tri, 0.3, 3)
  for (let i = 0; i < 16; i++) note(t + (i * E) / 2, E * 0.45, hz([a, c, a, c][i % 4]) * (i % 4 > 1 ? 2 : 1), (p) => pulse(p, 0.125), 0.05, 6)
  for (let i = 0; i < 8; i++) {
    if (i % 4 === 0) note(t + i * E, 0.12, 110, (p) => Math.sin(2 * Math.PI * p * Math.exp(-p * 0.08)), 0.3, 22)
    noise(t + i * E, 0.06, i % 4 === 2 ? 0.14 : 0.05)
  }
})

const pcm = Buffer.alloc(44 + total * 2)
pcm.write('RIFF', 0)
pcm.writeUInt32LE(36 + total * 2, 4)
pcm.write('WAVEfmt ', 8)
pcm.writeUInt32LE(16, 16)
pcm.writeUInt16LE(1, 20)
pcm.writeUInt16LE(1, 22)
pcm.writeUInt32LE(RATE, 24)
pcm.writeUInt32LE(RATE * 2, 28)
pcm.writeUInt16LE(2, 32)
pcm.writeUInt16LE(16, 34)
pcm.write('data', 36)
pcm.writeUInt32LE(total * 2, 40)
for (let i = 0; i < total; i++) pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, out[i] * 1.3)) * 32767), 44 + i * 2)
const file = path.join(root, 'out/theme.wav')
fs.mkdirSync(path.dirname(file), { recursive: true })
fs.writeFileSync(file, pcm)
console.log(`wrote ${file} ${(total / RATE).toFixed(1)}s`)
