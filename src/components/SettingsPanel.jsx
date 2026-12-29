"use client";
import { useSettings } from "@/lib/settings";
import { playSfx, MUSIC_TRACKS, startMusic, stopMusic } from "@/lib/audio";
import { useState } from "react";
function Toggle({ label, hint, checked, onChange }) {
    return (<label className="flex cursor-pointer items-center justify-between gap-4 border-b-2 border-line py-4">
      <span>
        <span className="block font-bold text-text">{label}</span>
        {hint && <span className="block text-sm text-muted">{hint}</span>}
      </span>
      <input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-6 w-12 shrink-0 cursor-pointer accent-lime"/>
    </label>);
}
function Slider({ label, value, disabled, onChange }) {
    return (<div className="border-b-2 border-line py-4">
      <label className="flex items-center justify-between font-bold">
        <span className={disabled ? "text-muted" : ""}>{label}</span>
        <span className="font-mono text-sm text-cyan">{Math.round(value * 100)}%</span>
      </label>
      <input type="range" min={0} max={100} value={Math.round(value * 100)} disabled={disabled} onChange={(e) => onChange(Number(e.target.value) / 100)} className="mt-3 w-full accent-cyan disabled:opacity-40"/>
    </div>);
}
function Choice({ name, legend, options, value, onChange }) {
    return (<fieldset className="py-4">
      <legend className="font-bold">{legend}</legend>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {options.map((o) => (<label key={o.value} className={`cursor-pointer border-2 p-3 ${value === o.value ? "border-lime bg-lime/10" : "border-line hover:border-cyan"}`}>
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="sr-only"/>
            <span className="block font-mono text-sm uppercase">{o.label}</span>
            <span className="block text-xs text-muted">{o.hint}</span>
          </label>))}
      </div>
    </fieldset>);
}
export default function SettingsPanel() {
    const { settings, update, reset, systemReduced, reduced } = useSettings();
    const [note, setNote] = useState("");
    const effectsOptions = [
        { value: "off", label: "Off", hint: "Static cards and buttons" },
        { value: "subtle", label: "Subtle", hint: "Half-strength tilt" },
        { value: "full", label: "Full", hint: "Tilt, glare and magnetic pull" },
    ];
    const motionOptions = [
        { value: "system", label: "System", hint: "Follow my device setting" },
        { value: "reduce", label: "Reduce", hint: "Minimal animation" },
        { value: "full", label: "Full", hint: "All animations" },
    ];
    return (<section aria-labelledby="settings-title" className="mx-auto max-w-3xl px-4 py-16">
      <p className="hud-label">System / Settings</p>
      <h1 id="settings-title" className="section-title mt-3">Preferences</h1>
      <p className="mt-4 text-muted">
        Saved on this device only. Sound and music are off until you turn them on, and they never play automatically.
      </p>

      <div className="brut-card mt-10 px-6">
        <h2 className="hud-label pt-6">Audio</h2>
        <Toggle label="Sound effects" hint="Clicks, hover ticks and game sounds, all generated in the browser" checked={settings.sfx} onChange={(v) => { update({ sfx: v }); if (v)
        setTimeout(() => playSfx("toggle"), 30); }}/>
        <Slider label="Sound effects volume" value={settings.sfxVolume} disabled={!settings.sfx} onChange={(v) => update({ sfxVolume: v })}/>
        <Toggle label="Background music" hint="Original arcade soundtrack. Playback starts only when you enable it here." checked={settings.music} onChange={(v) => { if (v) startMusic(settings.musicTrack); else stopMusic(); update({ music: v }); }}/>
        <label className="block border-b-2 border-line py-4 font-bold" htmlFor="settings-music-track">Soundtrack
          <select id="settings-music-track" value={settings.musicTrack} onChange={(e) => update({ musicTrack: e.target.value })} className="mt-2 block w-full border-2 border-line bg-panel-2 p-3 font-mono text-sm text-text">
            {MUSIC_TRACKS.map((track) => <option key={track.id} value={track.id}>{track.name}</option>)}
          </select>
        </label>
        <Slider label="Music volume" value={settings.musicVolume} disabled={!settings.music} onChange={(v) => update({ musicVolume: v })}/>
        <div className="py-4">
          <button type="button" disabled={!settings.sfx} onClick={() => { playSfx("success"); setNote("Test sound played."); }} className="brut-btn disabled:cursor-not-allowed disabled:opacity-40">
            Play test sound
          </button>
        </div>
      </div>

      <div className="brut-card mt-8 px-6">
        <h2 className="hud-label pt-6">Visual</h2>
        <Choice name="effects" legend="Card and button effects" options={effectsOptions} value={settings.effects} onChange={(v) => update({ effects: v })}/>
        <Choice name="motion" legend="Motion" options={motionOptions} value={settings.motion} onChange={(v) => update({ motion: v })}/>
        <p className="pb-6 font-mono text-xs text-muted">
          Your device asks for reduced motion: {systemReduced ? "yes" : "no"}. Currently applied: {reduced ? "reduced" : "full"}.
        </p>
      </div>

      <div className="brut-card mt-8 px-6">
        <h2 className="hud-label pt-6">Game / Arcade</h2>
        <p className="py-4 text-sm text-muted">Manage arcade records stored locally in this browser.</p>
        <div className="flex flex-wrap gap-3 border-t-2 border-line py-4">
          <button type="button" onClick={() => {
            try {
                localStorage.removeItem("daniyal-arcade-high");
                localStorage.removeItem("daniyal-snake-high");
                localStorage.removeItem("daniyal-pong-high");
            }
            catch { /* ignore */ }
            setNote("Arcade records cleared from this browser.");
        }} className="brut-btn">
            Reset arcade high score
          </button>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={() => { reset(); setNote("Settings restored to defaults."); }} className="brut-btn">
          Restore defaults
        </button>
        <a href="/" className="brut-btn brut-btn-primary">Back to portfolio</a>
      </div>

      <p role="status" aria-live="polite" className="mt-4 min-h-5 font-mono text-sm text-cyan">{note}</p>
      <p className="mt-2 font-mono text-xs text-muted">Defaults: sound off, music off, effects full, motion follows your device.</p>
    </section>);
}
