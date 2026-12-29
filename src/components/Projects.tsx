"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
  if (project.tags.some((tag) => /MediaPipe|TensorFlow|OpenCV|Whisper/i.test(tag))) return "AI & Computer Vision";
  if (project.tags.some((tag) => /CustomTkinter/i.test(tag))) return "Desktop";
  return "Web";
}
function typeOf(project: Project): Exclude<ProjectType, "All"> {
  if (project.status === "In Development") return "In Development";
  if (project.status === "Team project") return "Team";
  if (project.status === "Course project") return "Coursework";
  return "Individual";
}

function Dossier({ project, onClose }: { project: Project; onClose: () => void }) {
  const gallery = useMemo(() => project.gallery?.length
    ? project.gallery
    : project.image ? [{ src: project.image, alt: project.imageAlt ?? project.name, label: "Application overview" }] : [], [project]);
  const [activeImage, setActiveImage] = useState(0);
  const current = gallery[activeImage];

  const previous = useCallback(() => setActiveImage((index) => (index - 1 + gallery.length) % gallery.length), [gallery.length]);
  const next = useCallback(() => setActiveImage((index) => (index + 1) % gallery.length), [gallery.length]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (gallery.length > 1 && event.key === "ArrowLeft") previous();
      if (gallery.length > 1 && event.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [gallery.length, next, onClose, previous]);

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-black/85 p-2 py-4 backdrop-blur-sm sm:p-5 sm:py-8" onMouseDown={onClose}>
      <article role="dialog" aria-modal="true" aria-labelledby="dossier-title" className="brut-card mx-auto w-full max-w-6xl p-4 sm:p-7 lg:p-9" onMouseDown={(event) => event.stopPropagation()}>
        <header className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="hud-label">Project dossier / {project.slug}</p>
            <h3 id="dossier-title" className="mt-2 text-2xl font-black uppercase leading-tight sm:text-4xl">{project.name}</h3>
            <p className="mt-2 max-w-3xl text-sm text-muted sm:text-base">{project.tagline}</p>
          </div>
          <button type="button" onClick={onClose} className="brut-btn shrink-0 px-3 py-2 text-xs" autoFocus aria-label="Close project details">Close <span aria-hidden="true">×</span></button>
        </header>

        <div className="mt-6 grid gap-7 lg:grid-cols-[minmax(0,1.65fr)_minmax(250px,0.75fr)] lg:items-start">
          <section aria-label="Project screenshot gallery" className="min-w-0">
            <div className="relative aspect-video overflow-hidden border-2 border-line bg-panel-2">
              {current ? (
                <Image key={current.src} src={current.src} alt={current.alt} fill priority sizes="(min-width: 1024px) 65vw, 100vw" className="object-contain" unoptimized />
              ) : (
                <div className="flex h-full items-center justify-center font-mono text-sm text-muted">Screenshots not supplied for this project.</div>
              )}
              {gallery.length > 1 && (
                <>
                  <button type="button" onClick={previous} aria-label="Previous screenshot" className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center border-2 border-white/70 bg-black/75 text-xl text-white shadow-lg transition hover:bg-lime hover:text-black">‹</button>
                  <button type="button" onClick={next} aria-label="Next screenshot" className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center border-2 border-white/70 bg-black/75 text-xl text-white shadow-lg transition hover:bg-lime hover:text-black">›</button>
                  <span className="absolute bottom-3 right-3 bg-black/80 px-3 py-1 font-mono text-xs text-white">{String(activeImage + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}</span>
                </>
              )}
            </div>
            {current && <p className="mt-2 font-mono text-xs text-muted">{current.label}</p>}
            {gallery.length > 1 && (
              <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {gallery.map((item, index) => (
                  <button key={item.src} type="button" onClick={() => setActiveImage(index)} aria-label={`Show screenshot: ${item.label}`} aria-pressed={activeImage === index} className={`relative aspect-video overflow-hidden border-2 bg-panel-2 ${activeImage === index ? "border-lime ring-2 ring-lime/30" : "border-line opacity-70 hover:border-cyan hover:opacity-100"}`}>
                    <Image src={item.src} alt="" fill sizes="(min-width: 640px) 20vw, 30vw" className="object-cover" unoptimized />
                  </button>
                ))}
              </div>
            )}
          </section>

          <aside className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`px-2 py-1 font-mono text-xs font-bold uppercase ${statusStyle[project.status]}`}>{project.status}</span>
              <span className="tag">{categoryOf(project)}</span>
            </div>
            <p className="mt-4 hud-label">My role</p>
            <p className="mt-2 text-sm text-muted">{project.role}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={project.repo} target="_blank" rel="noopener noreferrer" className="brut-btn text-xs">GitHub ↗<span className="sr-only"> (opens in new tab)</span></a>
              {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="brut-btn brut-btn-primary text-xs">Live app ↗<span className="sr-only"> (opens in new tab)</span></a>}
            </div>
            <div className="mt-6">
              <h4 className="hud-label">Technology stack</h4>
              <ul className="mt-3 flex flex-wrap gap-2">{project.tags.map((tag) => <li key={tag} className="tag">{tag}</li>)}</ul>
            </div>
          </aside>
        </div>

        <div className="mt-8 grid gap-7 border-t-2 border-line pt-7 md:grid-cols-2">
          <Section title="The problem">{project.problem}</Section>
          <Section title="Architecture & data flow">{project.architecture}</Section>
          <List title="Implemented capabilities" items={project.features} />
          {project.challenges.length > 0 && <List title="Engineering challenges and decisions" items={project.challenges} />}
          <List title="Known limitations and trade-offs" items={project.limitations} />
        </div>
      </article>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <section><h4 className="hud-label">{title}</h4><p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{children}</p></section>;
}
function List({ title, items }: { title: string; items: string[] }) {
  return <section><h4 className="hud-label">{title}</h4><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-lime">{items.map((item) => <li key={item}>{item}</li>)}</ul></section>;
}

export default function Projects() {
  const [filter, setFilter] = useState<"All" | Project["status"]>("All");
  const [category, setCategory] = useState<Category>("All");
  const [projectType, setProjectType] = useState<ProjectType>("All");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<Project | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const featuredProjects = projects.filter((project) => project.featured);
  const list = featuredProjects.filter((project) => {
    const searchable = [project.name, project.tagline, project.role, ...project.tags, project.problem].join(" ").toLowerCase();
    return (filter === "All" || project.status === filter)
      && (category === "All" || categoryOf(project) === category)
      && (projectType === "All" || typeOf(project) === projectType)
      && searchable.includes(query.trim().toLowerCase());
  });
  const statuses: Array<"All" | Project["status"]> = ["All", "Live", "Course project", "Team project", "In Development"];
  const close = useCallback(() => { setActive(null); trigger.current?.focus(); }, []);

  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-6xl px-4 py-20">
      <p className="hud-label">03 / Selected work</p>
      <h2 id="projects-title" className="section-title mt-3">Projects</h2>
      <p className="mt-4 max-w-2xl text-muted">A closer look at the applications, engineering decisions and systems I've built. Open a project to browse its screenshots and technical case study.</p>
      <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="sm:col-span-2"><span className="sr-only">Search projects</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search React, Python, C++, databases, AI..." className="w-full min-w-0 border-2 border-line bg-panel px-4 py-3 text-sm text-text placeholder:text-muted focus:border-cyan" /></label>
        <label><span className="sr-only">Filter by category</span><select value={category} onChange={(event) => setCategory(event.target.value as Category)} className="w-full border-2 border-line bg-panel px-3 py-3 text-sm text-text"><option value="All">All categories</option><option>Web</option><option>Desktop</option><option>AI & Computer Vision</option><option>Systems</option></select></label>
        <label><span className="sr-only">Filter by project type</span><select value={projectType} onChange={(event) => setProjectType(event.target.value as ProjectType)} className="w-full border-2 border-line bg-panel px-3 py-3 text-sm text-text"><option value="All">All project types</option><option value="Individual">Individual</option><option value="Team">Team</option><option value="Coursework">Coursework</option><option value="In Development">In development</option></select></label>
      </div>
      <div role="group" aria-label="Filter projects by status" className="mt-4 flex flex-wrap gap-2">
        {statuses.map((status) => <button key={status} type="button" aria-pressed={filter === status} onClick={() => setFilter(status)} className={`tag cursor-pointer py-1.5 ${filter === status ? "border-lime bg-lime text-ink" : "hover:border-cyan hover:text-text"}`}>{status}</button>)}
      </div>
      <p className="mt-4 font-mono text-xs text-muted" aria-live="polite">Showing {list.length} of {featuredProjects.length} selected projects</p>
      {list.length > 0 ? (
        <ul className="mt-7 grid gap-7 md:grid-cols-2">
          {list.map((project) => (
            <li key={project.slug} className="h-full">
              <Tilt className="h-full">
                <article className="brut-card flex h-full flex-col p-4 transition-transform sm:p-5">
                  <button type="button" onClick={(event) => { trigger.current = event.currentTarget; setActive(project); }} className="group block w-full text-left" aria-label={`Explore ${project.name} project gallery and case study`}>
                    <div className="relative mb-5 aspect-video w-full overflow-hidden border-2 border-line bg-panel-2">
                      {project.image ? (
                        <Image src={project.image} alt={project.imageAlt ?? `${project.name} application screenshot`} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]" />
                      ) : (
                        <div className="flex h-full items-center justify-center font-mono text-xs text-muted">Project preview unavailable</div>
                      )}
                      <span className="absolute bottom-3 right-3 bg-black/80 px-3 py-1.5 font-mono text-[0.65rem] font-bold uppercase text-white">Open gallery ↗</span>
                    </div>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <h3 className="text-xl font-black uppercase leading-tight sm:text-2xl">{project.name}</h3>
                      <span className={`shrink-0 px-2 py-1 font-mono text-[0.65rem] font-bold uppercase ${statusStyle[project.status]}`}>{project.status}</span>
                    </div>
                    <p className="mt-3 text-sm text-muted sm:text-base">{project.tagline}</p>
                  </button>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">{project.tags.map((tag) => <li key={tag} className="tag">{tag}</li>)}</ul>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
                    <button type="button" onClick={(event) => { trigger.current = event.currentTarget; setActive(project); }} className="brut-btn brut-btn-primary text-xs">Explore project <span aria-hidden="true">↗</span></button>
                    <a href={project.repo} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-cyan underline underline-offset-4">Source code ↗<span className="sr-only"> for {project.name} (opens in new tab)</span></a>
                  </div>
                </article>
              </Tilt>
            </li>
          ))}
        </ul>
      ) : <p className="mt-8 border-2 border-dashed border-line p-8 text-center text-muted">No projects match those filters. Try a broader search.</p>}
      {active && <Dossier key={active.slug} project={active} onClose={close} />}
    </section>
  );
}
