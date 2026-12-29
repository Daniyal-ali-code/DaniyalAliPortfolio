// Original browser-generated arcade music and sound effects. No external tracks or files.
let ctx = null;
let sfxBus = null;
let musicBus = null;
let sfxOn = false;
let sfxVol = 0.5;
let musicVol = 0.35;
let timer = null;
let nextTime = 0;
let step = 0;
let activeTrack = "pixel-drive";

export const MUSIC_TRACKS = [
  { id: "pixel-drive", name: "Pixel Drive", bpm: 112, chords: [[57,60,64],[53,57,60],[48,52,55],[55,59,62]], wave: "square", bass: "triangle", volume: 0.105 },
  { id: "8bit-quest", name: "8-Bit Quest", bpm: 126, chords: [[60,64,67],[67,71,74],[57,60,64],[65,69,72]], wave: "square", bass: "square", volume: 0.075 },
  { id: "midnight-circuit", name: "Midnight Circuit", bpm: 88, chords: [[45,48,52],[41,45,48],[48,52,55],[43,47,50]], wave: "triangle", bass: "sine", volume: 0.12 },
  { id: "boss-stage", name: "Boss Stage", bpm: 138, chords: [[40,47,52],[41,48,53],[38,45,50],[43,50,55]], wave: "sawtooth", bass: "triangle", volume: 0.055 },
];
const getTrack = (id) => MUSIC_TRACKS.find((track) => track.id === id) || MUSIC_TRACKS[0];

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
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(c, bus, freq, dur, type, at, vol, endFreq) {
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

const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
function scheduleMusic() {
  const c = ctx;
  if (!c || !musicBus) return;
  const track = getTrack(activeTrack);
  const eighth = 60 / track.bpm / 2;
  while (nextTime < c.currentTime + 0.25) {
    const bar = Math.floor(step / 8) % track.chords.length;
    const pos = step % 8;
    const chord = track.chords[bar];
    if (pos === 0) tone(c,musicBus,midi(chord[0]-12),eighth*4,track.bass,nextTime,track.volume*2.2);
    const pattern = [0,1,2,1,0,2,1,2];
    const note = chord[pattern[pos]] + (pos >= 4 ? 12 : 0);
    tone(c,musicBus,midi(note),eighth*.82,track.wave,nextTime,track.volume);
    if (pos === 2 || pos === 6) tone(c,musicBus,midi(chord[2]+12),eighth*.45,"triangle",nextTime,track.volume*.45);
    step += 1;
    nextTime += eighth;
  }
}

export function configureAudio(s) {
  sfxOn = s.sfx;
  sfxVol = s.sfxVolume;
  musicVol = s.musicVolume;
  if (ctx && sfxBus) sfxBus.gain.setTargetAtTime(sfxVol,ctx.currentTime,.02);
  if (ctx && musicBus && timer !== null) musicBus.gain.setTargetAtTime(musicVol,ctx.currentTime,.1);
}

export function selectMusicTrack(id) {
  activeTrack = getTrack(id).id;
  if (timer !== null && ctx) {
    step = 0;
    nextTime = ctx.currentTime + .05;
  }
}

export function startMusic(id = activeTrack) {
  selectMusicTrack(id);
  const c = getCtx();
  if (!c) return;
  c.resume().then(() => {
    if (timer !== null || !musicBus) return;
    nextTime = c.currentTime + .05;
    musicBus.gain.setTargetAtTime(musicVol,c.currentTime,.3);
    timer = window.setInterval(scheduleMusic,50);
    scheduleMusic();
  }).catch(() => {});
}

export function stopMusic() {
  if (timer !== null) {
    window.clearInterval(timer);
    timer = null;
  }
  if (ctx && musicBus) musicBus.gain.setTargetAtTime(0,ctx.currentTime,.1);
}
