"use client";

import { useCallback, useEffect, useState } from "react";
import Boot from "./Boot";
import Nav from "./Nav";
import CommandPalette from "./CommandPalette";
import AudioBridge from "./AudioBridge";
import PWARegistration from "./PWARegistration";

type Props = { children: React.ReactNode; skipBoot?: boolean; base?: string };

export default function Shell({ children, skipBoot = false, base = "" }: Props) {
  const [booted, setBooted] = useState(skipBoot);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    if (!skipBoot && sessionStorage.getItem("daniyal-booted")) setBooted(true);
  }, [skipBoot]);

  const onBooted = useCallback(() => {
    try { sessionStorage.setItem("daniyal-booted", "1"); } catch { /* ignore */ }
    setBooted(true);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <PWARegistration />
      <AudioBridge />
      {!booted && <Boot onDone={onBooted} />}
      <Nav base={base} onOpenPalette={() => setPaletteOpen(true)} />
      <main id="main">{children}</main>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
