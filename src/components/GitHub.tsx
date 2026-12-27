"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

type Repo = { id: number; name: string; html_url: string; description: string | null; language: string | null; stargazers_count: number; updated_at: string; fork: boolean };

function repoKey(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export default function GitHub() {
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [state, setState] = useState<"loading" | "live" | "fallback">("loading");

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("https://api.github.com/users/Daniyal-ali-code/repos?sort=updated&per_page=100&type=owner", {
          signal: controller.signal,
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!response.ok) throw new Error("GitHub repository request unavailable");
        const data = await response.json() as Repo[];
        const curatedNames = new Set(projects.map((project) => repoKey(project.repo.split("/").pop() ?? "")));
        setRepos(data.filter((repo) => !repo.fork && Boolean(repo.description?.trim()) && curatedNames.has(repoKey(repo.name))));
        setState("live");
      } catch {
        if (!controller.signal.aborted) setState("fallback");
      }
    }
    void load();
    return () => controller.abort();
  }, []);

  const curatedProjects = projects.filter((project) => project.featured).slice(0, 6);

  return (
    <section id="github" aria-labelledby="github-title" className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
      <p className="hud-label">06 / Developer activity</p>
      <h2 id="github-title" className="section-title mt-3">GitHub activity</h2>
      <p className="mt-4 max-w-2xl text-muted">A curated view of public repositories. Projects without a published repository description are kept out of this feed.</p>
      <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-mono text-muted" aria-live="polite">
        <span className={`h-2.5 w-2.5 rounded-full ${state === "live" ? "bg-lime" : state === "fallback" ? "bg-magenta" : "bg-cyan"}`} />
        {state === "loading" ? "Loading curated repositories…" : state === "live" ? "Curated public repositories" : "GitHub data unavailable — showing selected portfolio projects"}
      </div>

      {state === "loading" ? (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Loading repositories">
          {Array.from({ length: 3 }, (_, index) => <li key={index} aria-hidden="true" className="h-32 animate-pulse border-2 border-line bg-panel p-4"><div className="h-4 w-2/3 bg-panel-2" /><div className="mt-4 h-3 w-full bg-panel-2" /><div className="mt-2 h-3 w-1/2 bg-panel-2" /></li>)}
        </ul>
      ) : state === "live" && repos?.length ? (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo) => (
            <li key={repo.id}>
              <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="block h-full border-2 border-line bg-panel p-4 transition-colors hover:border-cyan focus-visible:border-cyan">
                <span className="break-all font-mono text-sm text-cyan">{repo.name}</span>
                <span className="mt-2 block text-sm leading-relaxed text-muted">{repo.description}</span>
                <span className="mt-3 block text-xs text-muted">{repo.language || "Language not specified"} · {repo.stargazers_count} stars</span>
                <span className="mt-2 block font-mono text-[0.65rem] text-muted">Updated {new Date(repo.updated_at).toLocaleDateString()}</span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {curatedProjects.map((project) => (
            <li key={project.slug}>
              <a href={project.repo} target="_blank" rel="noopener noreferrer" className="block h-full border-2 border-line bg-panel p-4 transition-colors hover:border-cyan">
                <span className="break-all font-mono text-sm text-cyan">{project.name}</span>
                <span className="mt-2 block text-sm leading-relaxed text-muted">{project.tagline}</span>
                <span className="mt-3 block text-xs text-muted">{project.tags.slice(0, 4).join(" · ")}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
      {state === "live" && !repos?.length && <p className="mt-5 border border-line p-4 text-sm text-muted">No curated repositories with published descriptions were returned. The full repository list remains available on GitHub.</p>}
      <a href={profile.github} target="_blank" rel="noopener noreferrer" className="brut-btn mt-8">Full GitHub profile ↗<span className="sr-only"> (opens in new tab)</span></a>
    </section>
  );
}