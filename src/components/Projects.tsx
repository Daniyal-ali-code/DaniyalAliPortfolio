"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { projects, type Project } from "@/data/projects";
import Tilt from "./Tilt";

const statusStyle: Record<Project["status"], string> = {
  Live: "bg-lime text-ink",
  "Course project": "bg-cyan text-ink",
  "Team project": "bg-magenta text-ink",
  "In Development": "bg-panel-2 text-text border-2 border-text",
};

function Dossier({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/75 p-4 py-10" onMouseDown={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="dossier-title" className="brut-card w-full max-w-3xl p-6 sm:p-8" onMouseDown={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="hud-label">Mission dossier</p>
            <h3 id="dossier-title" className="mt-2 font-display text-4xl font-black uppercase">{project.name}</h3>
          </div>
          <button type="button" onClick={onClose} className="brut-btn shrink-0 px-3 py-1.5 text-xs" autoFocus>Close</button>
        </div>
        <p className={`mt-4 inline-block px-2 py-1 font-mono text-xs font-bold uppercase ${statusStyle[project.status]}`}>{project.status}</p>
        <p className="mt-2 font-mono text-xs text-muted">Role: {project.role}</p>

        <Section title="Problem">{project.problem}</Section>
        <Section title="Architecture">{project.architecture}</Section>
        <List title="Implemented features" items={project.features} />
        {project.challenges.length > 0 && <List title="Main challenges" items={project.challenges} />}
        <List title="Limitations" items={project.limitations} />

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={project.repo} target="_blank" rel="noopener noreferrer" className="brut-btn">GitHub ↗<span className="sr-only"> (opens in new tab)</span></a>
          {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="brut-btn brut-btn-primary">Live app ↗<span className="sr-only"> (opens in new tab)</span></a>}
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-6">
      <h4 className="hud-label">{title}</h4>
      <p className="mt-2 text-muted">{children}</p>
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-6">
      <h4 className="hud-label">{title}</h4>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-muted marker:text-lime">
        {items.map((i) => <li key={i}>{i}</li>)}
      </ul>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<"All" | Project["status"]>("All");
  const [active, setActive] = useState<Project | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);

  const list = projects.filter((p) => filter === "All" || p.status === filter);
  const statuses: Array<"All" | Project["status"]> = ["All", "Live", "Course project", "Team project", "In Development"];

  const open = (p: Project, el: HTMLButtonElement) => { trigger.current = el; setActive(p); };
  const close = () => { setActive(null); trigger.current?.focus(); };

  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-6xl px-4 py-20">
      <p className="hud-label">03 / Projects</p>
      <h2 id="projects-title" className="section-title mt-3">Selected work</h2>
      <p className="mt-4 max-w-2xl text-muted">Status labels are accurate: Live, Course project, Team project, or In Development.</p>

      <div role="group" aria-label="Filter projects by status" className="mt-8 flex flex-wrap gap-2">
        {statuses.map((s) => (
          <button key={s} type="button" aria-pressed={filter === s} onClick={() => setFilter(s)} className={`tag cursor-pointer py-1.5 ${filter === s ? "border-lime bg-lime text-ink" : "hover:border-cyan hover:text-text"}`}>
            {s}
          </button>
        ))}
      </div>

      <ul className="mt-10 grid gap-8 md:grid-cols-2">
        {list.map((p) => (
          <li key={p.slug} className="h-full"><Tilt className="h-full"><div className="brut-card flex h-full flex-col p-6">
            {p.image && (
              <div className="relative mb-5 aspect-video w-full overflow-hidden border-2 border-line">
                <Image src={p.image} alt={p.imageAlt ?? ""} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover object-top" />
              </div>
            )}
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-2xl font-black uppercase leading-tight">{p.name}</h3>
              <span className={`shrink-0 px-2 py-1 font-mono text-[0.65rem] font-bold uppercase ${statusStyle[p.status]}`}>{p.status}</span>
            </div>
            <p className="mt-3 text-muted">{p.tagline}</p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
              {p.tags.map((t) => <li key={t} className="tag">{t}</li>)}
            </ul>
            <div className="mt-auto flex flex-wrap gap-3 pt-6">
              <button type="button" onClick={(e) => open(p, e.currentTarget)} className="brut-btn brut-btn-primary">View case study</button>
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="brut-btn">GitHub ↗<span className="sr-only"> for {p.name} (opens in new tab)</span></a>
            </div>
          </div></Tilt></li>
        ))}
      </ul>

      {active && <Dossier project={active} onClose={close} />}
    </section>
  );
}
