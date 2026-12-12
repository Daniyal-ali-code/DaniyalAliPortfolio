"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

type Line = { kind: "in" | "out"; text: string };

const help = "Commands: help, about, projects, skills, contact, github, linkedin, clear";

function run(raw: string): { lines: string[]; clear?: boolean; open?: string } {
  const cmd = raw.trim().toLowerCase();
  switch (cmd) {
    case "": return { lines: [] };
    case "help": return { lines: [help] };
    case "about": return { lines: [profile.intro, `Location: ${profile.location}`] };
    case "projects": return { lines: projects.map((p) => `- ${p.name}: ${p.tagline}`) };
    case "skills": return { lines: [`${skills.length} listed skills across ${new Set(skills.map((s) => s.category)).size} categories. Open the Skills section to explore.`] };
    case "contact": return { lines: [`Email: ${profile.email}`] };
    case "github": return { lines: [profile.github], open: profile.github };
    case "linkedin": return { lines: [profile.linkedin], open: profile.linkedin };
    case "clear": return { lines: [], clear: true };
    default: return { lines: [`command not found: ${cmd}. Type "help".`] };
  }
}

export default function Terminal() {
  const [history, setHistory] = useState<Line[]>([{ kind: "out", text: help }]);
  const [value, setValue] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const result = run(value);
    if (result.clear) {
      setHistory([]);
    } else {
      setHistory((h) => [...h, { kind: "in", text: value }, ...result.lines.map((t) => ({ kind: "out" as const, text: t }))]);
    }
    if (result.open) window.open(result.open, "_blank", "noopener,noreferrer");
    setValue("");
  };

  return (
    <section aria-label="Interactive terminal" className="brut-card w-full max-w-xl">
      <div className="flex items-center justify-between border-b-2 border-line px-4 py-2">
        <span className="hud-label">terminal://daniyal</span>
        <span className="font-mono text-xs text-muted">simulated</span>
      </div>
      <div className="max-h-56 min-h-40 space-y-1 overflow-auto p-4 font-mono text-sm" aria-live="polite">
        {history.map((l, i) => (
          <p key={i} className={l.kind === "in" ? "text-cyan" : "text-text"}>
            {l.kind === "in" ? `> ${l.text}` : l.text}
          </p>
        ))}
      </div>
      <form onSubmit={submit} className="flex items-center gap-2 border-t-2 border-line px-4 py-3">
        <label htmlFor="term-input" className="font-mono text-lime">{">"}</label>
        <input
          id="term-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoComplete="off"
          spellCheck={false}
          placeholder="type 'help'"
          className="flex-1 bg-transparent font-mono text-text placeholder:text-muted focus:outline-none"
        />
      </form>
    </section>
  );
}
