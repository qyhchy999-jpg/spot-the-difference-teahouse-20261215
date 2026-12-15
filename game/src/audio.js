// Twin Teahouse — tiny synthesized sounds, no audio files.
// A soft pluck for a find, a low thud for a miss, a little arpeggio when a
// level is cleared. Everything is created lazily on the first user gesture,
// so the page never makes noise on load (and screenshots stay silent).

let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensure() {
  if (muted) return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = "sine", gain = 0.16) {
  const ac = ensure();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const start = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  amp.gain.setValueAtTime(0, start);
  amp.gain.linearRampToValueAtTime(gain, start + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(start);
  osc.stop(start + dur + 0.05);
}

export function playFind(streak) {
  const base = 660 * Math.pow(2, Math.min(streak, 8) / 12);
  tone(base, 0, 0.28, "triangle", 0.18);
  tone(base * 1.5, 0.07, 0.34, "sine", 0.14);
}

export function playMiss() {
  tone(150, 0, 0.22, "sine", 0.2);
  tone(112, 0.03, 0.26, "triangle", 0.14);
}

export function playHint() {
  tone(1180, 0, 0.16, "sine", 0.1);
  tone(1560, 0.1, 0.22, "sine", 0.09);
}

export function playLevelClear() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.4, "triangle", 0.16));
}

export function playGameClear() {
  [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) =>
    tone(f, i * 0.13, 0.46, "triangle", 0.16));
}

export function playClick() {
  tone(880, 0, 0.07, "sine", 0.07);
}
