"use client";
import { useEffect } from "react";
import { useSettings } from "@/lib/settings";
import { configureAudio, playSfx, startMusic, stopMusic, selectMusicTrack } from "@/lib/audio";
// Connects saved settings to the audio engine and adds click and hover sounds app-wide.
export default function AudioBridge() {
    const { settings } = useSettings();
    useEffect(() => {
        configureAudio({ sfx: settings.sfx, sfxVolume: settings.sfxVolume, musicVolume: settings.musicVolume });
    }, [settings.sfx, settings.sfxVolume, settings.musicVolume]);
    useEffect(() => {
        selectMusicTrack(settings.musicTrack);
    }, [settings.musicTrack]);
    useEffect(() => {
        if (!settings.music) {
            stopMusic();
            return;
        }
        // Browsers only allow audio after a user gesture, so also try on the first interaction.
        const start = () => startMusic(settings.musicTrack);
        startMusic(settings.musicTrack);
        window.addEventListener("pointerdown", start, { once: true });
        window.addEventListener("keydown", start, { once: true });
        return () => {
            window.removeEventListener("pointerdown", start);
            window.removeEventListener("keydown", start);
        };
    }, [settings.music, settings.musicTrack]);
    useEffect(() => {
        const interactive = "button, a, input, select, label";
        let lastHover = 0;
        const onDown = (e) => {
            const target = e.target;
            if (target?.closest?.(interactive))
                playSfx("click");
        };
        const onOver = (e) => {
            const el = e.target?.closest?.("button, a");
            if (!el)
                return;
            if (e.relatedTarget instanceof Node && el.contains(e.relatedTarget))
                return;
            const now = performance.now();
            if (now - lastHover < 90)
                return;
            lastHover = now;
            playSfx("hover");
        };
        window.addEventListener("pointerdown", onDown);
        window.addEventListener("pointerover", onOver);
        return () => {
            window.removeEventListener("pointerdown", onDown);
            window.removeEventListener("pointerover", onOver);
        };
    }, []);
    return null;
}
