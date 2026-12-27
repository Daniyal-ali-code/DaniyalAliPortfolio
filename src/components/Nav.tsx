"use client";

import { useEffect, useState } from "react";
import { sections } from "@/lib/sections";
import { useSettings } from "@/lib/settings";

type Props = { onOpenPalette: () => void; base?: string };

export default function Nav({ onOpenPalette, base = "" }: Props) {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const { settings, update } = useSettings();

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const visible = new Map<string, number>();
    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (!element) return;
      const observer = new IntersectionObserver(([entry]) => {
        visible.set(id, entry.intersectionRatio);
        let best = "home";
        let bestRatio = -1;
        visible.forEach((ratio, key) => {
          if (ratio > bestRatio) { best = key; bestRatio = ratio; }
        });
        setActive(best);
      }, { threshold: [0, 0.25, 0.5, 0.75], rootMargin: "-20% 0px -55% 0px" });
      observer.observe(element);
      observers.push(observer);
    });
    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const toggleTheme = () => update({ theme: settings.theme === "dark" ? "light" : "dark" });
  const toggleView = () => update({ viewMode: settings.viewMode === "visual" ? "recruiter" : "visual" });

  return (
    <header className="sticky top-0 z-50 border-b-2 border-line bg-ink/95 backdrop-blur">
      <nav aria-label="Primary" className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 px-4 py-3 xl:grid-cols-[auto_minmax(0,1fr)]">
        <a href={`${base}#home`} className="row-start-1 shrink-0 self-center font-display text-2xl font-black tracking-tight text-lime sm:text-3xl xl:col-start-1 xl:row-span-2 xl:row-start-1 xl:text-4xl" aria-label="DANIYAL.EXE home">
          DANIYAL.EXE
        </a>

        <div className="col-start-2 row-start-1 flex min-w-0 items-center justify-end gap-2">
          <button type="button" onClick={toggleView} aria-pressed={settings.viewMode === "recruiter"} className="nav-utility hidden sm:inline-flex">
            {settings.viewMode === "recruiter" ? "Visual mode" : "Recruiter mode"}
          </button>
          <button type="button" onClick={toggleTheme} aria-label={settings.theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} aria-pressed={settings.theme === "light"} className="nav-utility hidden sm:inline-flex">
            {settings.theme === "dark" ? "Light mode" : "Dark mode"}
          </button>
          <a href={`${base}settings`} className="hud-label hidden rounded px-2.5 py-1.5 hover:text-lime xl:inline-block" aria-label="Settings">Settings</a>
          <button type="button" onClick={onOpenPalette} className="hidden items-center gap-2 border-2 border-line px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-cyan hover:text-text xl:inline-flex" aria-label="Open search and quick actions (Control or Command plus K)" title="Search portfolio sections and run quick actions">
            <span>Search &amp; quick actions</span><kbd className="border border-line px-1.5 py-0.5 text-[0.65rem] text-text">Ctrl K</kbd>
          </button>
          <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close navigation menu" : "Open navigation menu"} className="brut-btn border-2 px-3 py-1.5 text-xs xl:hidden">
            {open ? "Close" : "Menu"}
          </button>
        </div>

        <ul className="col-start-2 row-start-2 hidden w-full items-center justify-end gap-1 border-t border-line/70 pt-2 xl:flex">
          {sections.map((section) => (
            <li key={section.id}>
              <a href={`${base}#${section.id}`} aria-current={active === section.id ? "location" : undefined} className={`hud-label rounded px-1.5 py-1.5 text-[0.65rem] tracking-[0.1em] transition-colors hover:text-lime ${active === section.id ? "bg-lime text-ink" : ""}`}>
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t-2 border-line bg-ink xl:hidden">
          <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-2 p-4">
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`${base}#${section.id}`} onClick={() => setOpen(false)} aria-current={active === section.id ? "location" : undefined} className="hud-label block border-2 border-line px-3 py-3 hover:border-lime">
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-2 px-4 pb-4 sm:hidden">
            <button type="button" onClick={toggleTheme} className="hud-label border-2 border-line px-3 py-3 text-left hover:border-lime">Switch to {settings.theme === "dark" ? "light" : "dark"} mode</button>
            <button type="button" onClick={toggleView} className="hud-label border-2 border-line px-3 py-3 text-left hover:border-lime">{settings.viewMode === "visual" ? "Recruiter mode" : "Visual mode"}</button>
            <a href={`${base}settings`} onClick={() => setOpen(false)} className="hud-label border-2 border-line px-3 py-3 hover:border-lime">Settings</a>
          </div>
        </div>
      )}
    </header>
  );
}
