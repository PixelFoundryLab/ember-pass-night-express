// Synthesized WebAudio only: card snaps, lantern chimes, the doom bell.
// No audio files, and nothing plays until the first user gesture.

let context = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensureContext() {
  if (!context) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    context = new AudioCtor();
  }
  if (context.state === 'suspended') context.resume();
  return context;
}

function tone(freq, start, length, type = 'sine', gain = 0.16) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  const t0 = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(gain, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.02);
}

function noiseBurst(start, length, gain = 0.1, lowpass = 1800) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = lowpass;
  const amp = ctx.createGain();
  amp.gain.value = gain;
  source.connect(filter).connect(amp).connect(ctx.destination);
  source.start(ctx.currentTime + start);
}

export const sfx = {
  deal() { noiseBurst(0, 0.09, 0.07, 3200); },
  playCard() { noiseBurst(0, 0.07, 0.1, 4200); tone(660, 0.02, 0.12, 'triangle', 0.1); },
  hit() { noiseBurst(0, 0.16, 0.2, 900); tone(140, 0, 0.2, 'square', 0.1); },
  blocked() { tone(420, 0, 0.14, 'triangle', 0.12); tone(560, 0.05, 0.14, 'triangle', 0.1); },
  heal() { tone(523, 0, 0.22, 'sine', 0.12); tone(784, 0.1, 0.3, 'sine', 0.12); },
  combo(step) { tone(587 * Math.pow(1.122, step), 0, 0.24, 'triangle', 0.14); },
  bell() { tone(196, 0, 0.9, 'sine', 0.2); tone(294, 0.02, 0.7, 'sine', 0.08); },
  hurt() { tone(220, 0, 0.25, 'sawtooth', 0.09); noiseBurst(0, 0.12, 0.12, 700); },
  win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.5, 'triangle', 0.15)); },
  lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, i * 0.2, 0.55, 'sine', 0.14)); },
  draft() { tone(880, 0, 0.2, 'triangle', 0.12); tone(1175, 0.09, 0.32, 'triangle', 0.12); },
};
