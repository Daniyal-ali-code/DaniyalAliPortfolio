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

  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-6xl px-4 py-20">
      <p className="hud-label">02 / Skills</p>
      <h2 id="skills-title" className="section-title mt-3">Skill tree</h2>
      <p className="mt-4 max-w-2xl text-muted">
        Levels are my own honest assessment: Intermediate, Basic, or Independent. Select a node to see how I have used it.
      </p>

      <div role="group" aria-label="Filter skills by category" className="mt-8 flex flex-wrap gap-2">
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
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-label="Skill nodes">
          {visible.map((s) => (
            <li key={s.id}>
              <Tilt max={6}>
                <button
                  type="button"
                  onClick={() => setSelected(s)}
                  aria-pressed={selected?.id === s.id}
                  style={{ height: "128px" }}
                  className={`flex w-full flex-col justify-between border-2 bg-panel p-4 text-left transition-all hover:-translate-y-0.5 hover:border-lime ${selected?.id === s.id ? "border-lime shadow-[5px_5px_0_0_var(--color-lime)]" : "border-line"}`}
                >
                  <span
                    style={{ height: "56px" }}
                    className="flex w-full shrink-0 items-center font-display text-lg font-black uppercase leading-7"
                  >
                    {s.name}
                  </span>
                  <span className="flex w-full items-center gap-2">
                    <span className="tag inline-flex h-7 min-w-0 flex-1 items-center justify-center whitespace-nowrap text-center">{s.category}</span>
                    <span className={`inline-flex h-7 min-w-0 flex-1 items-center justify-center whitespace-nowrap border-2 px-1 text-center font-mono text-[0.62rem] uppercase ${levelStyle[s.level]}`}>{s.level}</span>
                  </span>
                </button>
              </Tilt>
            </li>
          ))}
        </ul>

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
