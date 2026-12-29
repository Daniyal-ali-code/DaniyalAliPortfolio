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
        if (reduced) {
            setTyped(full);
            return;
        }
        let i = 0;
        const id = setInterval(() => {
            i += 1;
            setTyped(full.slice(0, i));
            if (i >= full.length)
                clearInterval(id);
        }, 28);
        return () => clearInterval(id);
    }, [reduced]);
    return (<section id="home" aria-labelledby="hero-title" className="relative mx-auto grid max-w-6xl gap-10 px-4 pb-20 pt-8 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-12">
      <div className="reveal min-w-0">
        <p className="hud-label mb-5">{profile.location} · {profile.university}</p>
        <p className="mb-3 font-mono text-xs font-bold tracking-[0.22em] text-cyan sm:text-sm">SOFTWARE DEVELOPER / COMPUTER SCIENCE</p>
        <h1 id="hero-title" className="font-display text-[clamp(3.7rem,11vw,8.5rem)] font-black uppercase leading-[0.78] tracking-[-0.075em]">
          <span className="block text-text">DANIYAL</span>
          <span className="mt-2 block text-lime">ALI<span className="text-cyan">.</span></span>
        </h1>
        <h2 className="section-title mt-8 text-[clamp(1.65rem,4vw,3.35rem)] leading-[0.98]">
          Building <span className="text-lime">software.</span>
          <br />Solving real<br className="hidden sm:block" />-life problems.
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">Computer Science undergraduate at Salim Habib University, building full-stack applications, systems software, and practical technology projects.</p>
        <p className="mt-3 font-mono text-sm text-cyan" aria-live="off">
          {typed}<span className="cursor-blink">_</span>
        </p>
        <p className="hud-label mt-6 text-muted">{profile.positioning}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Magnetic><a href="#contact" className="brut-btn brut-btn-primary">Contact me</a></Magnetic>
          <Magnetic><a href="#projects" className="brut-btn">View projects</a></Magnetic>
          <Magnetic><a href={profile.github} target="_blank" rel="noopener noreferrer" className="brut-btn">GitHub ↗<span className="sr-only"> (opens in new tab)</span></a></Magnetic>
          <Magnetic><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="brut-btn">LinkedIn ↗<span className="sr-only"> (opens in new tab)</span></a></Magnetic>
        </div>
      </div>
      <div className="reveal flex flex-col items-end gap-5 lg:pt-8" style={{ animationDelay: "150ms" }}>
        <div className="lg:absolute lg:right-4 lg:top-[20px]">
          <ResumeDownload />
        </div>
        <div aria-hidden="true" className="hidden h-[43px] lg:block"/>
        <Terminal />
      </div>
    </section>);
}
