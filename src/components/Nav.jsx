"use client";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { sections } from "@/lib/sections";
import { useSettings } from "@/lib/settings";
export default function Nav({ base = "" }) {
    const [active, setActive] = useState("home");
    const [open, setOpen] = useState(false);
    const { settings, update } = useSettings();
    useEffect(() => {
        const observers = [];
        const visible = new Map();
        sections.forEach(({ id }) => {
            const element = document.getElementById(id);
            if (!element)
                return;
            const observer = new IntersectionObserver(([entry]) => {
                visible.set(id, entry.intersectionRatio);
                let best = "home";
                let bestRatio = -1;
                visible.forEach((ratio, key) => {
                    if (ratio > bestRatio) {
                        best = key;
                        bestRatio = ratio;
                    }
                });
                setActive(best);
            }, { threshold: [0, 0.25, 0.5, 0.75], rootMargin: "-20% 0px -55% 0px" });
            observer.observe(element);
            observers.push(observer);
        });
        return () => observers.forEach((observer) => observer.disconnect());
    }, []);
    useEffect(() => {
        if (!open)
            return;
        const onKeyDown = (event) => {
            if (event.key === "Escape")
                setOpen(false);
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [open]);
    const toggleTheme = (event) => {
        const nextTheme = settings.theme === "dark" ? "light" : "dark";
        const root = document.documentElement;
        const rect = event.currentTarget.getBoundingClientRect();
        root.style.setProperty("--theme-origin-x", `${rect.left + rect.width / 2}px`);
        root.style.setProperty("--theme-origin-y", `${rect.top + rect.height / 2}px`);
        const transitionDocument = document;
        if (settings.motion !== "reduce" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && transitionDocument.startViewTransition) {
            transitionDocument.startViewTransition(() => flushSync(() => update({ theme: nextTheme })));
        }
        else {
            update({ theme: nextTheme });
        }
    };
    const toggleView = () => update({ viewMode: settings.viewMode === "visual" ? "recruiter" : "visual" });
    return (<header className="sticky top-0 z-50 border-b border-line bg-ink/95 backdrop-blur">
      <nav aria-label="Primary" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href={`${base}#home`} className="shrink-0 font-display text-xl font-black tracking-tight text-lime sm:text-2xl" aria-label="DANIYAL.EXE home">
          DANIYAL.EXE
        </a>

        <ul className="hidden items-center gap-5 md:flex">
          {sections.filter((section) => section.id !== "home").map((section) => (<li key={section.id}>
              <a href={`${base}#${section.id}`} aria-current={active === section.id ? "location" : undefined} className={`nav-mission-link relative py-2 text-sm font-medium transition-colors hover:text-lime focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime ${active === section.id ? "text-lime" : "text-muted"}`}>
                {section.label}
                {active === section.id && <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-lime"/>}
              </a>
            </li>))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <button type="button" onClick={toggleView} aria-pressed={settings.viewMode === "recruiter"} className="hidden rounded-full px-2 py-2 text-xs font-medium text-muted transition-colors hover:text-lime focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime sm:inline-flex">
            {settings.viewMode === "recruiter" ? "Visual" : "Recruiter"}
          </button>
          <button type="button" onClick={toggleTheme} aria-label={settings.theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} title={settings.theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} aria-pressed={settings.theme === "light"} className="inline-flex size-9 items-center justify-center rounded-full border border-line text-base text-muted transition-colors hover:border-lime hover:text-lime focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime">
            <span aria-hidden="true">{settings.theme === "dark" ? "☼" : "◐"}</span>
          </button>
          <a href="/settings" aria-label="Open settings" title="Settings" className="inline-flex size-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-lime hover:text-lime focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M4 6h16M4 12h16M4 18h16"/>
              <path d="M8 4v4M16 10v4M10 16v4"/>
            </svg>
          </a>
          <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close navigation menu" : "Open navigation menu"} className="rounded-full border border-line px-3 py-2 text-xs font-medium text-text transition-colors hover:border-lime hover:text-lime focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime md:hidden">
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      {open && (<div id="mobile-menu" className="border-t border-line bg-ink md:hidden">
          <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-5 gap-y-1 px-4 py-3">
            {sections.filter((section) => section.id !== "home").map((section) => (<li key={section.id}>
                <a href={`${base}#${section.id}`} onClick={() => setOpen(false)} aria-current={active === section.id ? "location" : undefined} className={`block border-b border-line/70 py-3 text-sm font-medium transition-colors hover:text-lime ${active === section.id ? "text-lime" : "text-muted"}`}>
                  {section.label}
                </a>
              </li>))}
          </ul>
          <div className="flex flex-wrap items-center gap-5 border-t border-line px-4 py-3 sm:hidden">
            <a href="/settings" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-lime">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M4 6h16M4 12h16M4 18h16"/>
                <path d="M8 4v4M16 10v4M10 16v4"/>
              </svg>
              Settings
            </a>
            <button type="button" onClick={toggleView} aria-pressed={settings.viewMode === "recruiter"} className="text-sm font-medium text-muted hover:text-lime">
              Switch to {settings.viewMode === "visual" ? "recruiter" : "visual"} view
            </button>
          </div>
        </div>)}
    </header>);
}
