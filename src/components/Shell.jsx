"use client";
import { useCallback, useEffect, useState } from "react";
import Boot from "./Boot";
import Nav from "./Nav";
import CommandPalette from "./CommandPalette";
import AudioBridge from "./AudioBridge";
import MusicDock from "./MusicDock";
import PWARegistration from "./PWARegistration";
export default function Shell({ children, skipBoot = false, base = "" }) {
    const [booted, setBooted] = useState(skipBoot);
    const [paletteOpen, setPaletteOpen] = useState(false);
    useEffect(() => {
        if (!skipBoot && sessionStorage.getItem("daniyal-booted"))
            setBooted(true);
    }, [skipBoot]);
    const onBooted = useCallback(() => {
        try {
            sessionStorage.setItem("daniyal-booted", "1");
        }
        catch { /* ignore */ }
        setBooted(true);
    }, []);
    useEffect(() => {
        const onKey = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setPaletteOpen((v) => !v);
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);
    return (<>
      <PWARegistration />
      <AudioBridge />
      {!booted && <Boot onDone={onBooted}/>}
      <Nav base={base}/>
      <main id="main">{children}</main>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)}/>
      <MusicDock />
    </>);
}
