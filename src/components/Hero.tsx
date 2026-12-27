"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import Terminal from "./Terminal";
import ResumeDownload from "./ResumeDownload";
import Magnetic from "./Magnetic";
import { useSettings } from "@/lib/settings";

export default function Hero() {
  const [typed, setTyped] = useState("");
  const full = "Hi, I'm Daniyal. Scroll down or type 'help' below.";
  const { reduced } = useSettings();

  useEffect(() => {
    if (reduced) { setTyped(full); return; }
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(full.slice(0, i));
      if (i >= full.length) clearInterval(id);
    }, 28);
    return () => clearInterval(id);
  }, [reduced]);

  return (
    <section id="home" aria-labelledby="hero-title" className="mx-auto grid max-w-6xl gap-8 px-4 pb-16 pt-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(360px,.85fr)] lg:items-start lg:gap-10 lg:pb-20">
      <div className="reveal min-w-0">
        <p className="hud-label mb-5">{profile.location} · {profile.university}</p>
        <h1 id="hero-title" className="section-title text-[clamp(2.6rem,7.2vw,5.8rem)]">
          Building <span className="text-lime">software.</span>
          <br />Solving real<br />problems.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{profile.intro}</p>
        <p className="mt-3 min-h-6 font-mono text-sm text-cyan" aria-live="off">
          {typed}<span className="cursor-blink">_</span>
        </p>
        <p className="hud-label mt-5 text-muted">{profile.positioning}</p>
        <div className="mt-7 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4 lg:flex-nowrap">
          <Magnetic><a href="#contact" className="brut-btn brut-btn-primary justify-center">Contact me</a></Magnetic>
          <Magnetic><a href="#projects" className="brut-btn justify-center">View projects</a></Magnetic>
          <Magnetic><a href={profile.github} target="_blank" rel="noopener noreferrer" className="brut-btn justify-center">GitHub ↗<span className="sr-only"> (opens in new tab)</span></a></Magnetic>
          <Magnetic><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="brut-btn justify-center">LinkedIn ↗<span className="sr-only"> (opens in new tab)</span></a></Magnetic>
        </div>
        <div className="mt-4">
          <ResumeDownload />
        </div>
      </div>
      <div className="reveal w-full min-w-0 lg:pt-1" style={{ animationDelay: "150ms" }}>
        <div className="mx-auto w-full max-w-[440px] lg:ml-auto">
          <Terminal />
        </div>
      </div>
    </section>
  );
}