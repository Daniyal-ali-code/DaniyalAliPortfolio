"use client";
import { useSettings } from "@/lib/settings";
import { MUSIC_TRACKS, startMusic, stopMusic } from "@/lib/audio";

export default function MusicDock() {
  const { settings, update } = useSettings();
  const enabled = settings.music;
  const toggle = () => {
    if (enabled) {
      stopMusic();
      update({ music: false });
    } else {
      startMusic(settings.musicTrack);
      update({ music: true });
    }
  };
  const changeTrack = (event) => update({ musicTrack: event.target.value });
  const changeVolume = (event) => update({ musicVolume: Number(event.target.value) / 100 });
  return (
    <aside aria-label="Portfolio music player" className="music-dock">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="hud-label text-[.6rem]">Soundtrack / Global</p>
          <p className="truncate font-mono text-xs text-muted">{enabled ? "PLAYING ACROSS PORTFOLIO" : "MUSIC OFF"}</p>
        </div>
        <button type="button" onClick={toggle} aria-pressed={enabled} className="music-dock__play">
          {enabled ? "Pause" : "Play"}
        </button>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <label className="sr-only" htmlFor="global-music-track">Choose soundtrack</label>
        <select id="global-music-track" value={settings.musicTrack} onChange={changeTrack} className="music-dock__select min-w-0 flex-1">
          {MUSIC_TRACKS.map((track) => <option key={track.id} value={track.id}>{track.name}</option>)}
        </select>
        <label className="sr-only" htmlFor="global-music-volume">Music volume</label>
        <input id="global-music-volume" aria-label="Music volume" type="range" min="0" max="100" value={Math.round(settings.musicVolume * 100)} onChange={changeVolume} className="w-20 accent-cyan" />
      </div>
    </aside>
  );
}
