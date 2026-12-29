"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
export const defaultSettings = {
    sfx: false,
    music: false,
    sfxVolume: 0.5,
    musicVolume: 0.25,
    musicTrack: "pixel-drive",
    effects: "full",
    motion: "system",
    theme: "dark",
    viewMode: "visual",
};
const STORAGE_KEY = "daniyal-portfolio-settings";
const SettingsCtx = createContext(null);
export function SettingsProvider({ children }) {
    const [settings, setSettings] = useState(defaultSettings);
    const [systemReduced, setSystemReduced] = useState(false);
    const [loaded, setLoaded] = useState(false);
    useEffect(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                setSettings({ ...defaultSettings, ...parsed, music: false });
            }
        }
        catch {
            /* ignore corrupt storage */
        }
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        setSystemReduced(mq.matches);
        const onChange = (e) => setSystemReduced(e.matches);
        mq.addEventListener("change", onChange);
        setLoaded(true);
        return () => mq.removeEventListener("change", onChange);
    }, []);
    const reduced = settings.motion === "reduce" || (settings.motion === "system" && systemReduced);
    useEffect(() => {
        if (!loaded)
            return;
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
        }
        catch {
            /* storage unavailable */
        }
    }, [settings, loaded]);
    useEffect(() => {
        document.documentElement.dataset.motion = reduced ? "reduce" : "full";
        document.documentElement.dataset.effects = settings.effects;
        document.documentElement.dataset.theme = settings.theme;
        document.documentElement.dataset.view = settings.viewMode;
    }, [reduced, settings.effects, settings.theme, settings.viewMode]);
    const update = useCallback((patch) => setSettings((s) => ({ ...s, ...patch })), []);
    const reset = useCallback(() => setSettings(defaultSettings), []);
    const value = useMemo(() => ({ settings, update, reset, systemReduced, reduced }), [settings, update, reset, systemReduced, reduced]);
    return <SettingsCtx.Provider value={value}>{children}</SettingsCtx.Provider>;
}
export function useSettings() {
    const ctx = useContext(SettingsCtx);
    if (!ctx)
        throw new Error("useSettings must be used inside SettingsProvider");
    return ctx;
}
