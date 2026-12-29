"use client";

import { profile } from "@/data/profile";
import Terminal from "./Terminal";
import ResumeDownload from "./ResumeDownload";
import Magnetic from "./Magnetic";

export default function Hero() {
    return (
        <section
            id="home"
            aria-labelledby="hero-title"
            className="relative mx-auto grid max-w-6xl gap-10 px-4 pb-20 pt-6 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-12"
        >
            <div className="reveal min-w-0">
                <p className="mb-4 font-mono text-xs font-bold tracking-[0.22em] text-cyan sm:text-sm">
                    SOFTWARE DEVELOPER · COMPUTER SCIENCE
                </p>

                <h1
                    id="hero-title"
                    className="font-display text-[clamp(3.7rem,11vw,8.5rem)] font-black uppercase leading-[0.78] tracking-[-0.075em]"
                >
                    <span className="block text-text">DANIYAL</span>
                    <span className="mt-2 block text-lime">
                        ALI<span className="text-cyan">.</span>
                    </span>
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                    I’m a Computer Science undergraduate at Salim Habib University
                    focused on building useful, well-engineered software. My work
                    spans full-stack web applications, AI-powered projects, and
                    systems programming, with an emphasis on turning practical
                    problems into reliable, usable solutions. I enjoy understanding
                    how things work beneath the interface, learning new technologies,
                    and improving my engineering skills through hands-on projects.
                </p>

                <div className="mt-7 flex flex-wrap gap-4">
                    <Magnetic>
                        <a href="#contact" className="brut-btn brut-btn-primary">
                            Contact me
                        </a>
                    </Magnetic>
                    <Magnetic>
                        <a href="#projects" className="brut-btn">
                            View projects
                        </a>
                    </Magnetic>
                    <Magnetic>
                        <a
                            href={profile.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="brut-btn"
                        >
                            GitHub ↗<span className="sr-only"> (opens in new tab)</span>
                        </a>
                    </Magnetic>
                    <Magnetic>
                        <a
                            href={profile.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="brut-btn"
                        >
                            LinkedIn ↗<span className="sr-only"> (opens in new tab)</span>
                        </a>
                    </Magnetic>
                </div>
            </div>

            <div
                className="reveal flex flex-col items-end gap-5 lg:pt-8"
                style={{ animationDelay: "150ms" }}
            >
                <div className="lg:absolute lg:right-4 lg:top-[20px]">
                    <ResumeDownload />
                </div>
                <div aria-hidden="true" className="hidden h-[43px] lg:block" />
                <Terminal />
            </div>
        </section>
    );
}
