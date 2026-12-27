"use client";

import { useState } from "react";
import { categories, skills, type Category, type Skill } from "@/data/skills";
import Tilt from "./Tilt";

const levelStyle: Record<Skill["level"], string> = {
  Intermediate: "text-lime border-lime",
  Basic: "text-cyan border-cyan",
  Independent: "text-magenta border-magenta",
};

export default function Skills() {
  const [filter, setFilter] = useState<Category | "All">("All");
  const [selected, setSelected] = useState<Skill | null>(skills[0]);

  const visible = filter === "All" ? skills : skills.filter((s) => s.category === filter);
  const groups = categories.map((category) => ({ category, items: visible.filter((skill) => skill.category === category) })).filter((group) => group.items.length > 0);

  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-6xl px-4 py-20">
      <p className="hud-label">02 / Skills</p>
      <h2 id="skills-title" className="section-title mt-3">Skill tree</h2>
      <p className="mt-4 max-w-2xl text-muted">
        Levels are my own honest assessment: Intermediate, Basic, or Independent. Select a node to see how I have used it.
      </p>

      <div role="group" aria-label="Filter skills by category" className="mt-8 flex gap-2 overflow-x-auto pb-2">
        {(["All", ...categories] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={`tag cursor-pointer py-1.5 ${filter === c ? "border-lime bg-lime text-ink" : "hover:border-cyan hover:text-text"}`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="min-w-0">
          {groups.map((group) => (
            <section key={group.category} aria-labelledby={`skill-group-${group.category.replace(/[^a-z0-9]+/gi, "-")}`} className="mb-7 last:mb-0">
              <h3 id={`skill-group-${group.category.replace(/[^a-z0-9]+/gi, "-")}`} className="hud-label mb-3">{group.category}</h3>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-label={`${group.category} skills`}>
                {group.items.map((s) => {
                  const tier = s.level === "Basic" ? 1 : s.level === "Intermediate" ? 2 : 3;
                  return (
                    <li key={s.id}>
                      <Tilt max={6}>
                        <button
                          type="button"
                          onClick={() => setSelected(s)}
                          aria-pressed={selected?.id === s.id}
                          className={`flex h-32 w-full flex-col justify-between border-2 bg-panel p-4 text-left transition-all hover:-translate-y-0.5 hover:border-lime ${selected?.id === s.id ? "border-lime shadow-[5px_5px_0_0_var(--color-lime)]" : "border-line"}`}
                        >
                          <span className="flex min-h-0 w-full items-center font-display text-lg font-black uppercase leading-7">{s.name}</span>
                          <span className="flex w-full items-center gap-1.5" aria-label={`Level: ${s.level}`}>
                            {[1, 2, 3].map((step) => <span key={step} aria-hidden="true" className={`h-1.5 flex-1 ${step <= tier ? "bg-lime" : "bg-line"}`} />)}
                            <span className={`ml-2 whitespace-nowrap font-mono text-[0.65rem] uppercase ${levelStyle[s.level].split(" ")[0]}`}>{s.level}</span>
                          </span>
                        </button>
                      </Tilt>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>

        <aside aria-live="polite" className="brut-card h-fit p-6 lg:sticky lg:top-24">
          {selected && (
            <>
              <p className="hud-label">Node detail</p>
              <h3 className="mt-2 font-display text-3xl font-black uppercase">{selected.name}</h3>
              <p className="mt-2 font-mono text-sm text-muted">
                Level: <span className={levelStyle[selected.level].split(" ")[0]}>{selected.level}</span>
              </p>
              <p className="mt-4 text-text">{selected.usage}</p>
              <p className="mt-4 font-mono text-xs text-muted">
                Related projects:{" "}
                {selected.projects.length ? selected.projects.join(", ") : "none listed in these repositories"}
              </p>
            </>
          )}
        </aside>
      </div>
    </section>
  );
}
