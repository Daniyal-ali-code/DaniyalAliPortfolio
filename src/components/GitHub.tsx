import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export default function GitHub() {
  return (
    <section id="github" aria-labelledby="github-title" className="mx-auto max-w-6xl px-4 py-20">
      <p className="hud-label">06 / GitHub</p>
      <h2 id="github-title" className="section-title mt-3">Repositories</h2>
      <p className="mt-4 max-w-2xl text-muted">
        The projects I am proudest of are listed above. These are the repositories behind them. This list is static, so it works without an API.
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <li key={p.slug}>
            <a href={p.repo} target="_blank" rel="noopener noreferrer" className="block border-2 border-line bg-panel p-4 transition-colors hover:border-cyan">
              <span className="font-mono text-sm text-cyan">{p.repo.replace("https://github.com/", "")}</span>
              <span className="mt-2 block text-sm text-muted">{p.status}</span>
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </li>
        ))}
      </ul>
      <a href={profile.github} target="_blank" rel="noopener noreferrer" className="brut-btn mt-10">
        Full GitHub profile ↗<span className="sr-only"> (opens in new tab)</span>
      </a>
    </section>
  );
}
