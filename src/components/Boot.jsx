"use client";
import { useEffect, useState } from "react";
import { useSettings } from "@/lib/settings";
const lines = ["DANIYAL.EXE initializing…", "Loading projects ........ OK", "Loading skill tree ...... OK", "Ready."];
export default function Boot({ onDone }) {
    const [shown, setShown] = useState(0);
    const { reduced } = useSettings();
    useEffect(() => {
        if (reduced) {
            onDone();
            return;
        }
        if (shown < lines.length) {
            const t = setTimeout(() => setShown((n) => n + 1), 260);
            return () => clearTimeout(t);
        }
        const t = setTimeout(onDone, 350);
        return () => clearTimeout(t);
    }, [shown, reduced, onDone]);
    useEffect(() => {
        const onKey = (e) => { if (e.key === "Escape")
            onDone(); };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [onDone]);
    return (<div className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-ink p-6" role="status" aria-label="Loading portfolio">
      <div className="w-full max-w-md font-mono text-sm text-lime">
        {lines.slice(0, shown).map((l) => <p key={l}>{">"} {l}</p>)}
        <span className="cursor-blink">_</span>
        <div className="mt-6 h-2 w-full border-2 border-line">
          <div className="h-full bg-lime" style={{ width: `${(shown / lines.length) * 100}%`, transition: "width 240ms linear" }}/>
        </div>
      </div>
      <button type="button" onClick={onDone} className="hud-label mt-8 underline underline-offset-4 hover:text-lime">
        Skip intro
      </button>
    </div>);
}
