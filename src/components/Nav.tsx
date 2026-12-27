"use client";

import { useEffect, useRef, useState } from "react";
import { useSettings } from "@/lib/settings";

type Props = { onOpenPalette: () => void; base?: string };
const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Nav({ onOpenPalette, base = "" }: Props) {
  const [active, setActive] = useState("about");
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { settings, update } = useSettings();

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const visible = new Map<string, number>();
    links.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (!element) return;
      const observer = new IntersectionObserver(([entry]) => {
        visible.set(id, entry.intersectionRatio);
        let best = "about";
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
    const menu = menuRef.current;
    const focusable = menu?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
    focusable?.[0]?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
      if (event.key !== "Tab" || !focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const toggleTheme = () => update({ theme: settings.theme === "dark" ? "light" : "dark" });
  const toggleView = () => update({ viewMode: settings.viewMode === "visual" ? "recruiter" : "visual" });

  return (
    <header className="sticky top-0 z-50 border-b-2 border-line bg-ink/95 backdrop-blur">
      <nav aria-label="Primary" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href={`${base}#home`} className="shrink-0 font-display text-xl font-black tracking-tight text-lime sm:text-2xl" aria-label="DANIYAL.EXE home">
          DANIYAL.EXE
        </a>
        <ul className="hidden min-w-0 flex-1 items-center justify-center gap-1 lg:flex">
          {links.map((link) => (
            <li key={link.id}>
              <a href={`${base}#${link.id}`} aria-current={active === link.id ? "location" : undefined} className={`hud-label rounded px-2 py-2 text-[0.68rem] tracking-[0.1em] transition-colors hover:text-lime ${active === link.id ? "bg-lime text-ink" : ""}`}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex shrink-0 items-center gap-2">
          <details className="relative hidden sm:block">
            <summary className="nav-utility cursor-pointer list-none">Preferences ▾</summary>
            <div className="absolute right-0 top-full z-50 mt-2 grid min-w-44 gap-1 border-2 border-line bg-panel p-2 shadow-[5px_5px_0_0_var(--color-lime)]">
              <button type="button" onClick={toggleView} aria-pressed={settings.viewMode === "recruiter"} className="px-3 py-2 text-left text-xs hover:bg-panel-2">{settings.viewMode === "recruiter" ? "Visual mode" : "Recruiter mode"}</button>
              <button type="button" onClick={toggleTheme} aria-pressed={settings.theme === "light"} className="px-3 py-2 text-left text-xs hover:bg-panel-2">{settings.theme === "dark" ? "Light theme" : "Dark theme"}</button>
              <a href={`${base}settings`} className="px-3 py-2 text-xs hover:bg-panel-2">Settings</a>
            </div>
          </details>
          <button type="button" onClick={onOpenPalette} className="hidden border-2 border-line px-3 py-2 font-mono text-xs text-muted transition-colors hover:border-cyan hover:text-text sm:inline-flex" aria-label="Open search and quick actions (Control or Command plus K)" title="Search portfolio sections and run quick actions">
            Search <kbd className="ml-2 border border-line px-1.5 py-0.5 text-[0.65rem] text-text">⌘ K</kbd>
          </button>
          <button ref={triggerRef} type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close navigation menu" : "Open navigation menu"} className="brut-btn px-3 py-2 text-xs lg:hidden">
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" ref={menuRef} className="border-t-2 border-line bg-ink lg:hidden">
          <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-2 p-4">
            {links.map((link) => (
              <li key={link.id}>
                <a href={`${base}#${link.id}`} onClick={() => setOpen(false)} aria-current={active === link.id ? "location" : undefined} className="hud-label block border-2 border-line px-3 py-3 hover:border-lime">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-2 px-4 pb-4 sm:hidden">
            <button type="button" onClick={toggleTheme} className="hud-label border-2 border-line px-3 py-3 text-left hover:border-lime">Switch to {settings.theme === "dark" ? "light" : "dark"} theme</button>
            <button type="button" onClick={toggleView} className="hud-label border-2 border-line px-3 py-3 text-left hover:border-lime">{settings.viewMode === "visual" ? "Recruiter mode" : "Visual mode"}</button>
            <a href={`${base}settings`} onClick={() => setOpen(false)} className="hud-label border-2 border-line px-3 py-3 hover:border-lime">Settings</a>
            <button type="button" onClick={() => { setOpen(false); onOpenPalette(); }} className="hud-label border-2 border-line px-3 py-3 text-left hover:border-lime">Search & actions</button>
          </div>
        </div>
      )}
    </header>
  );
}