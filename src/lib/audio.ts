// Synthesized sound effects and a short generative music loop using the Web Audio API.
// No audio files are downloaded. Nothing plays until the visitor enables it in Settings.

export type SfxName = "click" | "hover" | "open" | "toggle" | "success" | "error" | "hit" | "coin" | "gameover";

let ctx: AudioContext | null = null;
let sfxBus: GainNode | null = null;
let musicBus: GainNode | null = null;
let sfxOn = false;
let sfxVol = 0.5;
let musicVol = 0.35;
let timer: number | null = null;
let nextTime = 0;
let step = 0;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    sfxBus = ctx.createGain();
    sfxBus.gain.value = sfxVol;
    sfxBus.connect(ctx.destination);
    musicBus = ctx.createGain();
    musicBus.gain.value = 0;
    musicBus.connect(ctx.destination);
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(
  c: AudioContext,
  bus: AudioNode,
  freq: number,
  dur: number,
  type: OscillatorType,
  at: number,
  vol: number,
  endFreq?: number,
) {
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, at);
  if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, at + dur);
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(vol, at + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(g);
  g.connect(bus);
  osc.start(at);
  osc.stop(at + dur + 0.02);
}

const sounds: Record<SfxName, (c: AudioContext, bus: AudioNode, t: number) => void> = {
  click: (c, b, t) => tone(c, b, 880, 0.05, "square", t, 0.12, 440),
  hover: (c, b, t) => tone(c, b, 1500, 0.025, "sine", t, 0.04),
  open: (c, b, t) => tone(c, b, 300, 0.2, "sawtooth", t, 0.1, 900),
  toggle: (c, b, t) => tone(c, b, 660, 0.07, "triangle", t, 0.15),
  success: (c, b, t) => [523, 659, 784, 1046].forEach((f, i) => tone(c, b, f, 0.12, "sine", t + i * 0.08, 0.15)),
  error: (c, b, t) => tone(c, b, 220, 0.25, "sawtooth", t, 0.12, 110),
  hit: (c, b, t) => tone(c, b, 520, 0.06, "square", t, 0.1, 260),
  coin: (c, b, t) => {
    tone(c, b, 988, 0.08, "square", t, 0.1);
    tone(c, b, 1319, 0.2, "square", t + 0.08, 0.1);
  },
  gameover: (c, b, t) => tone(c, b, 330, 0.4, "triangle", t, 0.18, 70),
};

export function playSfx(name: SfxName) {
  if (!sfxOn) return;
  const c = getCtx();
  if (!c || c.state !== "running" || !sfxBus) return;
  sounds[name](c, sfxBus, c.currentTime + 0.005);
}

// A-minor loop: Am, F, C, G, with a bass note per bar and an eighth-note arpeggio.
const progression = [
  [57, 60, 64],
  [53, 57, 60],
  [48, 52, 55],
  [55, 59, 62],
];
const EIGHTH = 60 / 96 / 2;
const midi = (n: number) => 440 * Math.pow(2, (n - 69) / 12);

function scheduleMusic() {
  const c = ctx;
  if (!c || !musicBus) return;
  while (nextTime < c.currentTime + 0.25) {
    const bar = Math.floor(step / 8) % progression.length;
    const pos = step % 8;
    const chord = progression[bar];
    if (pos === 0) tone(c, musicBus, midi(chord[0] - 12), EIGHTH * 4, "sine", nextTime, 0.35);
    const note = chord[pos % 3] + (pos >= 4 ? 12 : 0);
    tone(c, musicBus, midi(note), EIGHTH * 0.9, "triangle", nextTime, 0.12);
    step += 1;
    nextTime += EIGHTH;
  }
}

export function configureAudio(s: { sfx: boolean; sfxVolume: number; musicVolume: number }) {
  sfxOn = s.sfx;
  sfxVol = s.sfxVolume;
  musicVol = s.musicVolume;
  if (ctx && sfxBus) sfxBus.gain.setTargetAtTime(sfxVol, ctx.currentTime, 0.02);
  if (ctx && musicBus && timer !== null) musicBus.gain.setTargetAtTime(musicVol, ctx.currentTime, 0.1);
}

export function startMusic() {
  const c = getCtx();
  if (!c) return;
  c.resume().then(() => {
    if (timer !== null || !musicBus) return;
    nextTime = c.currentTime + 0.05;
    musicBus.gain.setTargetAtTime(musicVol, c.currentTime, 0.3);
    timer = window.setInterval(scheduleMusic, 100);
    scheduleMusic();
  }).catch(() => {
    /* resumes after the next user gesture */
  });
}

export function stopMusic() {
  if (timer !== null) {
    window.clearInterval(timer);
    timer = null;
  }
  if (ctx && musicBus) musicBus.gain.setTargetAtTime(0, ctx.currentTime, 0.1);
}
