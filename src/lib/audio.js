// Original browser-generated arcade soundtrack and sound effects. No external audio assets.
let ctx = null;
let sfxBus = null;
let musicBus = null;
let sfxOn = false;
let sfxVol = 0.5;
let musicVol = 0.25;
let timer = null;
let nextTime = 0;
let step = 0;
let activeTrack = "pixel-drive";
let noiseBuffer = null;

export const MUSIC_TRACKS = [
  {
    id: "pixel-drive", name: "Pixel Drive", style: "Chiptune / upbeat 4-4",
    bpm: 124, steps: 16, leadWave: "square", bassWave: "triangle",
    lead: [76,null,79,83, null,83,79,null, 74,null,77,81, null,81,77,null],
    bass: [40,null,null,40, 47,null,40,null, 38,null,null,38, 45,null,38,null],
    chords: [[60,64,67],[58,62,65],[55,59,62],[57,60,64]],
    kick: [0,6,8,14], snare: [4,12], hat: [2,6,10,14], volume: 0.085
  },
  {
    id: "8bit-quest", name: "8-Bit Quest", style: "Adventure / waltz",
    bpm: 112, steps: 12, leadWave: "triangle", bassWave: "square",
    lead: [72,76,79,null, 83,79,76,null, 74,77,81,null],
    bass: [36,null,43,null, 48,null,43,null, 41,null,48,null],
    chords: [[60,64,67],[55,59,62],[57,60,64],[53,57,60]],
    kick: [0,4,8], snare: [6], hat: [2,5,8,11], volume: 0.095
  },
  {
    id: "midnight-circuit", name: "Midnight Circuit", style: "Ambient / broken beat",
    bpm: 92, steps: 16, leadWave: "sine", bassWave: "sine",
    lead: [null,69,null,null, 72,null,76,null, null,74,null,null, 71,null,67,null],
    bass: [33,null,null,33, null,40,null,null, 36,null,null,36, null,43,null,null],
    chords: [[57,60,64],[53,57,60],[48,52,55],[55,59,62]],
    kick: [0,7,10], snare: [4,13], hat: [3,7,11,15], volume: 0.12
  },
  {
    id: "boss-stage", name: "Boss Stage", style: "Action / heavy 4-4",
    bpm: 146, steps: 16, leadWave: "sawtooth", bassWave: "square",
    lead: [76,76,null,76, 79,null,74,76, 83,null,79,null, 74,76,71,null],
    bass: [28,null,28,35, 28,null,31,28, 26,null,26,33, 26,null,29,26],
    chords: [[52,59,64],[53,60,65],[50,57,62],[55,62,67]],
    kick: [0,3,6,8,11,14], snare: [4,12], hat: [2,6,10,14], volume: 0.052
  }
];

const getTrack = (id) => MUSIC_TRACKS.find((track) => track.id === id) || MUSIC_TRACKS[0];
const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

function getCtx() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext ?? window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    sfxBus = ctx.createGain();
    sfxBus.gain.value = sfxVol;
    sfxBus.connect(ctx.destination);
    musicBus = ctx.createGain();
    musicBus.gain.value = 0;
    musicBus.connect(ctx.destination);
    noiseBuffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.25), ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(c, bus, freq, dur, type, at, vol, endFreq) {
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(Math.max(1, freq), at);
  if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(1, endFreq), at + dur);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), at + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(gain);
  gain.connect(bus);
  osc.start(at);
  osc.stop(at + dur + 0.025);
}

function noise(c, bus, at, duration, volume, cutoff) {
  if (!noiseBuffer) return;
  const source = c.createBufferSource();
  const filter = c.createBiquadFilter();
  const gain = c.createGain();
  source.buffer = noiseBuffer;
  filter.type = "highpass";
  filter.frequency.setValueAtTime(cutoff, at);
  gain.gain.setValueAtTime(volume, at);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(bus);
  source.start(at);
  source.stop(at + duration + 0.01);
}

function drum(c, bus, kind, at, volume) {
  if (kind === "kick") {
    tone(c, bus, 125, 0.13, "sine", at, volume * 1.8, 42);
  } else if (kind === "snare") {
    noise(c, bus, at, 0.12, volume * 0.75, 900);
    tone(c, bus, 185, 0.075, "triangle", at, volume * 0.35, 95);
  } else {
    noise(c, bus, at, 0.045, volume * 0.22, 6500);
  }
}

const sounds = {
  click: (c,b,t) => tone(c,b,880,.05,"square",t,.12,440),
  hover: (c,b,t) => tone(c,b,1500,.025,"sine",t,.04),
  open: (c,b,t) => tone(c,b,300,.2,"sawtooth",t,.1,900),
  toggle: (c,b,t) => tone(c,b,660,.07,"triangle",t,.15),
  success: (c,b,t) => [523,659,784,1046].forEach((f,i) => tone(c,b,f,.12,"sine",t+i*.08,.15)),
  error: (c,b,t) => tone(c,b,220,.25,"sawtooth",t,.12,110),
  hit: (c,b,t) => tone(c,b,520,.06,"square",t,.1,260),
  coin: (c,b,t) => { tone(c,b,988,.08,"square",t,.1); tone(c,b,1319,.2,"square",t+.08,.1); },
  gameover: (c,b,t) => tone(c,b,330,.4,"triangle",t,.18,70),
};

export function playSfx(name) {
  if (!sfxOn || !sounds[name]) return;
  const c = getCtx();
  if (!c || c.state !== "running" || !sfxBus) return;
  sounds[name](c, sfxBus, c.currentTime + 0.005);
}

function scheduleMusic() {
  const c = ctx;
  if (!c || !musicBus) return;
  const track = getTrack(activeTrack);
  const sixteenth = 60 / track.bpm / 4;
  while (nextTime < c.currentTime + 0.22) {
    const bar = Math.floor(step / track.steps) % track.chords.length;
    const pos = step % track.steps;
    const at = nextTime;
    const lead = track.lead[pos];
    const bass = track.bass[pos];
    if (pos === 0) {
      const chord = track.chords[bar];
      chord.forEach((note) => tone(c, musicBus, midi(note), sixteenth * (track.steps === 12 ? 10 : 14), "triangle", at, track.volume * 0.12));
    }
    if (bass !== null && bass !== undefined) tone(c, musicBus, midi(bass), sixteenth * 2.8, track.bassWave, at, track.volume * 1.05);
    if (lead !== null && lead !== undefined) tone(c, musicBus, midi(lead), sixteenth * (track.id === "midnight-circuit" ? 3.6 : 1.65), track.leadWave, at, track.volume);
    if (track.kick.includes(pos)) drum(c, musicBus, "kick", at, track.volume);
    if (track.snare.includes(pos)) drum(c, musicBus, "snare", at, track.volume);
    if (track.hat.includes(pos)) drum(c, musicBus, "hat", at, track.volume);
    step += 1;
    nextTime += sixteenth;
  }
}

export function configureAudio(settings) {
  sfxOn = settings.sfx;
  sfxVol = settings.sfxVolume;
  musicVol = settings.musicVolume;
  if (ctx && sfxBus) sfxBus.gain.setTargetAtTime(sfxVol, ctx.currentTime, 0.02);
  if (ctx && musicBus && timer !== null) musicBus.gain.setTargetAtTime(musicVol, ctx.currentTime, 0.1);
}

export function selectMusicTrack(id) {
  activeTrack = getTrack(id).id;
  if (timer !== null && ctx) {
    step = 0;
    nextTime = ctx.currentTime + 0.05;
  }
}

export function startMusic(id = activeTrack) {
  selectMusicTrack(id);
  const c = getCtx();
  if (!c) return;
  c.resume().then(() => {
    if (timer !== null || !musicBus) return;
    step = 0;
    nextTime = c.currentTime + 0.05;
    musicBus.gain.setTargetAtTime(musicVol, c.currentTime, 0.25);
    timer = window.setInterval(scheduleMusic, 35);
    scheduleMusic();
  }).catch(() => {});
}

export function stopMusic() {
  if (timer !== null) {
    window.clearInterval(timer);
    timer = null;
  }
  if (ctx && musicBus) musicBus.gain.setTargetAtTime(0, ctx.currentTime, 0.08);
}
