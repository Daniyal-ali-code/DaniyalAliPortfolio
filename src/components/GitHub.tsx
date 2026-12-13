"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

type Repo = { id: number; name: string; html_url: string; description: string | null; language: string | null; stargazers_count: number; updated_at: string; fork: boolean };
type PushEvent = { id: string; type: string; repo: { name: string }; created_at: string; payload?: { commits?: { message: string }[] } };

export default function GitHub() {
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [events, setEvents] = useState<PushEvent[] | null>(null);
  const [state, setState] = useState<"loading" | "live" | "fallback">("loading");

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const [repoResponse, eventResponse] = await Promise.all([
          fetch("https://api.github.com/users/Daniyal-ali-code/repos?sort=updated&per_page=8&type=owner", { signal: controller.signal, headers: { Accept: "application/vnd.github+json" } }),
          fetch("https://api.github.com/users/Daniyal-ali-code/events/public?per_page=20", { signal: controller.signal, headers: { Accept: "application/vnd.github+json" } }),
        ]);
        if (!repoResponse.ok) throw new Error("GitHub repository request unavailable");
        const repoData = await repoResponse.json() as Repo[];
        setRepos(repoData.filter((repo) => !repo.fork).slice(0, 6));
        if (eventResponse.ok) {
          const eventData = await eventResponse.json() as PushEvent[];
          setEvents(eventData.filter((event) => event.type === "PushEvent").slice(0, 5));
        } else setEvents([]);
        setState("live");
      } catch {
        if (!controller.signal.aborted) setState("fallback");
      }
    }
    void load();
    return () => controller.abort();
  }, []);

  const fallbackRepos = projects.slice(0, 6);
  const building = projects.filter((project) => project.status === "In Development");

  return (
    <section id="github" aria-labelledby="github-title" className="mx-auto max-w-6xl px-4 py-20">
      <p className="hud-label">06 / Developer activity</p><h2 id="github-title" className="section-title mt-3">GitHub activity</h2>
      <p className="mt-4 max-w-2xl text-muted">Public repository data is loaded directly from GitHub. If its API is unavailable or rate-limited, the verified project list remains available below.</p>
      <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-mono text-muted" aria-live="polite">
        <span className={`h-2.5 w-2.5 rounded-full ${state === "live" ? "bg-lime" : state === "fallback" ? "bg-magenta" : "bg-cyan"}`} />
        {state === "loading" ? "Fetching public GitHub data…" : state === "live" ? "Live public GitHub data" : "GitHub API unavailable — showing verified portfolio projects"}
      </div>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {(repos ?? fallbackRepos).map((repo) => (
          <li key={"id" in repo ? repo.id : repo.slug}>
            <a href={"html_url" in repo ? repo.html_url : repo.repo} target="_blank" rel="noopener noreferrer" className="block h-full border-2 border-line bg-panel p-4 transition-colors hover:border-cyan">
              <span className="break-all font-mono text-sm text-cyan">{"name" in repo ? repo.name : repo.repo.replace("https://github.com/", "")}</span>
              <span className="mt-2 block text-sm text-muted">{"description" in repo ? (repo.description || "No description published.") : repo.status}</span>
              {"language" in repo && <span className="mt-3 block text-xs text-muted">{repo.language || "Language not specified"} · {repo.stargazers_count} stars</span>}
            </a>
          </li>
        ))}
      </ul>
      {state === "live" && (
        <div className="mt-8 border-t-2 border-line pt-6">
          <h3 className="font-display text-xl font-black uppercase">Recent public pushes</h3>
          {events && events.length > 0 ? <ul className="mt-4 space-y-3">
            {events.map((event) => <li key={event.id} className="border-l-2 border-cyan pl-4 text-sm">
              <a className="text-cyan underline underline-offset-4" href={`https://github.com/${event.repo.name}`} target="_blank" rel="noreferrer">{event.repo.name}</a>
              <p className="mt-1 text-muted">{event.payload?.commits?.[0]?.message || "Pushed commits"} · {new Date(event.created_at).toLocaleDateString()}</p>
            </li>)}
          </ul> : <p className="mt-3 text-sm text-muted">No recent public push events were returned by GitHub.</p>}
        </div>
      )}
      {building.length > 0 && <div className="mt-10 border-t-2 border-line pt-8">
        <p className="hud-label">Now building</p><h3 className="mt-2 text-2xl font-black uppercase">In development</h3>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">{building.map((project) => <li key={project.slug} className="border-2 border-line bg-panel p-4">
          <h4 className="font-bold">{project.name}</h4><p className="mt-2 text-sm text-muted">{project.tagline}</p><p className="mt-3 text-xs text-muted">{project.tags.join(" · ")}</p>
          <a className="mt-3 inline-block text-sm text-cyan underline underline-offset-4" href={project.repo} target="_blank" rel="noreferrer">View repository</a>
        </li>)}</ul>
      </div>}
      <a href={profile.github} target="_blank" rel="noopener noreferrer" className="brut-btn mt-10">Full GitHub profile ↗<span className="sr-only"> (opens in new tab)</span></a>
    </section>
  );
}
