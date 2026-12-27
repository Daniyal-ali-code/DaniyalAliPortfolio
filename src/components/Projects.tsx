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
type Category = "All" | "Web" | "Desktop" | "AI & Computer Vision" | "Systems";
type ProjectType = "All" | "Individual" | "Team" | "Coursework" | "In Development";

function categoryOf(project: Project): Exclude<Category, "All"> {
  if (project.tags.some((tag) => /C\+\+|Qt|CMake|GCC/i.test(tag))) return "Systems";
  if (project.tags.some((tag) => /CustomTkinter/i.test(tag))) return "Desktop";
  if (project.tags.some((tag) => /MediaPipe|TensorFlow|OpenCV|Whisper/i.test(tag))) return "AI & Computer Vision";
  return "Web";
}
function typeOf(project: Project): Exclude<ProjectType, "All"> {
  if (project.status === "In Development") return "In Development";
  if (project.status === "Team project") return "Team";
  if (project.status === "Course project") return "Coursework";
  return "Individual";
}

function Dossier({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/75 p-3 py-6 sm:p-6 sm:py-10" onMouseDown={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="dossier-title" className="brut-card w-full max-w-3xl p-5 sm:p-8" onMouseDown={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div><p className="hud-label">Engineering case study</p><h3 id="dossier-title" className="mt-2 text-2xl font-black uppercase sm:text-4xl">{project.name}</h3></div>
          <button type="button" onClick={onClose} className="brut-btn shrink-0 px-3 py-1.5 text-xs" autoFocus>Close</button>
        </div>
        <p className={`mt-4 inline-block px-2 py-1 font-mono text-xs font-bold uppercase ${statusStyle[project.status]}`}>{project.status}</p>
        <p className="mt-2 font-mono text-xs text-muted">Role: {project.role}</p>
        <Section title="Problem">{project.problem}</Section>
        <Section title="Architecture & data flow">{project.architecture}</Section>
        <List title="Implemented capabilities" items={project.features} />
        {project.challenges.length > 0 && <List title="Engineering challenges and decisions" items={project.challenges} />}
        <List title="Known limitations and trade-offs" items={project.limitations} />
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={project.repo} target="_blank" rel="noopener noreferrer" className="brut-btn">GitHub ↗<span className="sr-only"> (opens in new tab)</span></a>
          {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="brut-btn brut-btn-primary">Live app ↗<span className="sr-only"> (opens in new tab)</span></a>}
        </div>
      </div>
    </div>
  );
}
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="mt-6"><h4 className="hud-label">{title}</h4><p className="mt-2 text-muted">{children}</p></div>;
}
function List({ title, items }: { title: string; items: string[] }) {
  return <div className="mt-6"><h4 className="hud-label">{title}</h4><ul className="mt-2 list-disc space-y-1 pl-5 text-muted marker:text-lime">{items.map((item) => <li key={item}>{item}</li>)}</ul></div>;
}

export default function Projects() {
  const [filter, setFilter] = useState<"All" | Project["status"]>("All");
  const [category, setCategory] = useState<Category>("All");
  const [projectType, setProjectType] = useState<ProjectType>("All");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<Project | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const list = projects.filter((project) => {
    const searchable = [project.name, project.tagline, project.role, ...project.tags, project.problem].join(" ").toLowerCase();
    return (filter === "All" || project.status === filter)
      && (category === "All" || categoryOf(project) === category)
      && (projectType === "All" || typeOf(project) === projectType)
      && searchable.includes(query.trim().toLowerCase());
  });
  const statuses = ["All", ...Array.from(new Set(projects.map((project) => project.status)))];
  const close = () => { setActive(null); trigger.current?.focus(); };

  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
      <p className="hud-label">03 / Projects</p><h2 id="projects-title" className="section-title mt-3">Selected work</h2>
      <p className="mt-4 max-w-2xl text-muted">Search by technology or project name, then narrow the list by category, status or project type.</p>
      <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="sm:col-span-2"><span className="sr-only">Search projects</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search React, Python, C++, databases, AI..." className="h-11 w-full min-w-0 border-2 border-line bg-panel px-4 text-sm text-text placeholder:text-muted focus:border-cyan" /></label>
        <label><span className="sr-only">Filter by category</span><select value={category} onChange={(e) => setCategory(e.target.value as Category)} className="h-11 w-full border-2 border-line bg-panel px-3 text-sm text-text"><option value="All">All categories</option><option>Web</option><option>Desktop</option><option>AI & Computer Vision</option><option>Systems</option></select></label>
        <label><span className="sr-only">Filter by project type</span><select value={projectType} onChange={(e) => setProjectType(e.target.value as ProjectType)} className="h-11 w-full border-2 border-line bg-panel px-3 text-sm text-text"><option value="All">All project types</option><option value="Individual">Individual</option><option value="Team">Team</option><option value="Coursework">Coursework</option><option value="In Development">In development</option></select></label>
      </div>
      <div role="group" aria-label="Filter projects by status" className="mt-4 flex flex-wrap gap-2">
        {statuses.map((status) => <button key={status} type="button" aria-pressed={filter === status} onClick={() => setFilter(status as "All" | Project["status"])} className={`tag cursor-pointer py-1.5 ${filter === status ? "border-lime bg-lime text-ink" : "hover:border-cyan hover:text-text"}`}>{status}</button>)}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-xs text-muted" aria-live="polite">Showing {list.length} of {projects.length} projects</p>
        <p className="flex flex-wrap items-center gap-2 font-mono text-[0.65rem] text-muted">Status: {Array.from(new Set(projects.map((project) => project.status))).map((status) => <span key={status} className={`border px-1.5 py-0.5 ${statusStyle[status]}`}>{status}</span>)}</p>
      </div>
      {list.length > 0 ? (
        <ul className="mt-7 grid auto-rows-fr gap-6 md:grid-cols-2">
          {list.map((project) => {
            const categoryName = categoryOf(project);
            const visibleTags = project.tags.slice(0, 3);
            const remaining = project.tags.length - visibleTags.length;
            return (
              <li key={project.slug} className="h-full"><Tilt className="h-full"><article className="brut-card flex h-full flex-col p-4 sm:p-6">
                {project.image ? (
                  <div className="relative mb-5 aspect-video w-full overflow-hidden border-2 border-line"><Image src={project.image} alt={project.imageAlt ?? `Screenshot of ${project.name}`} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover object-top" /></div>
                ) : (
                  <div role="img" aria-label={`${categoryName} project visual for ${project.name}`} className="relative mb-5 flex aspect-video w-full flex-col justify-between overflow-hidden border-2 border-line bg-panel-2 p-4 sm:p-5">
                    <span className="absolute inset-0 opacity-30" aria-hidden="true" style={{ backgroundImage: "linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
                    <div className="relative flex items-center justify-between gap-2"><span className="hud-label">{categoryName}</span><span className="font-mono text-[0.65rem] text-muted">PROJECT / {project.slug.toUpperCase()}</span></div>
                    <div className="relative"><p className="font-display text-2xl font-black uppercase leading-tight text-text sm:text-3xl">{project.name}</p><p className="mt-2 max-w-lg font-mono text-xs text-muted">{project.tags.slice(0, 3).join(" · ")}</p></div>
                  </div>
                )}
                <div className="flex flex-wrap items-start justify-between gap-3"><h3 className="min-w-0 flex-1 text-xl font-black uppercase leading-tight sm:text-2xl">{project.name}</h3><span className={`shrink-0 px-2 py-1 font-mono text-[0.65rem] font-bold uppercase ${statusStyle[project.status]}`}>{project.status}</span></div>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{project.tagline}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">{visibleTags.map((tag) => <li key={tag} className="tag">{tag}</li>)}{remaining > 0 && <li className="tag" aria-label={`${remaining} more technologies`}>+{remaining}</li>}</ul>
                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  <button type="button" onClick={(e) => { trigger.current = e.currentTarget; setActive(project); }} className="brut-btn brut-btn-primary">View case study</button>
                  <a href={project.repo} target="_blank" rel="noopener noreferrer" className="brut-btn">GitHub ↗<span className="sr-only"> for {project.name} (opens in new tab)</span></a>
                </div>
              </article></Tilt></li>
            );
          })}
        </ul>
      ) : <p className="mt-8 border-2 border-dashed border-line p-8 text-center text-muted">No projects match those filters. Try a broader search.</p>}
      {active && <Dossier project={active} onClose={close} />}
    </section>
  );
}