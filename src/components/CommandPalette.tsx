"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { commands, type Command } from "@/lib/commands";
import { profile } from "@/data/profile";

type Props = { open: boolean; onClose: () => void };

export default function CommandPalette({ open, onClose }: Props) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.label} ${c.keywords}`.toLowerCase().includes(q));
  }, [query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setIndex(0);
      setStatus("");
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  useEffect(() => { setIndex(0); }, [query]);

  if (!open) return null;

  const run = async (cmd: Command) => {
    if (cmd.run === "scroll") {
      const el = document.getElementById(cmd.target);
      if (el) el.scrollIntoView({ behavior: "smooth" });
      else window.location.href = `/#${cmd.target}`;
      onClose();
    } else if (cmd.run === "route") {
      window.location.href = cmd.target;
    } else if (cmd.run === "external") {
      window.open(cmd.target, "_blank", "noopener,noreferrer");
      onClose();
    } else if (cmd.run === "copy") {
      try {
        await navigator.clipboard.writeText(cmd.target);
        setStatus(`Copied ${profile.email}`);
      } catch {
        setStatus("Copy failed. Email: " + profile.email);
      }
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { onClose(); }
    if (e.key === "ArrowDown") { e.preventDefault(); setIndex((i) => Math.min(i + 1, results.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setIndex((i) => Math.max(i - 1, 0)); }
    if (e.key === "Enter" && results[index]) { e.preventDefault(); run(results[index]); }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center bg-black/70 p-4 pt-[15vh]" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="palette-title"
        className="brut-card w-full max-w-xl"
        style={{ boxShadow: "8px 8px 0 0 var(--color-cyan)" }}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <h2 id="palette-title" className="hud-label border-b-2 border-line px-4 py-2">Command palette</h2>
        <div className="p-4">
          <label htmlFor="palette-input" className="sr-only">Search commands</label>
          <input
            id="palette-input"
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Type a command…"
            aria-controls="palette-list"
            aria-activedescendant={results[index] ? `cmd-${results[index].id}` : undefined}
            className="w-full border-2 border-line bg-ink px-3 py-2 font-mono text-text placeholder:text-muted focus:border-cyan focus:outline-none"
          />
          <ul id="palette-list" role="listbox" className="mt-3 max-h-72 overflow-auto">
            {results.length === 0 && <li className="px-3 py-2 text-muted">No matching command.</li>}
            {results.map((c, i) => (
              <li
                key={c.id}
                id={`cmd-${c.id}`}
                role="option"
                aria-selected={i === index}
                onMouseEnter={() => setIndex(i)}
                onClick={() => run(c)}
                className={`cursor-pointer px-3 py-2 font-mono text-sm ${i === index ? "bg-lime text-ink" : "text-text"}`}
              >
                {c.label}
              </li>
            ))}
          </ul>
          <p aria-live="polite" className="mt-3 min-h-5 font-mono text-xs text-cyan">{status}</p>
          <p className="mt-2 font-mono text-xs text-muted">↑ ↓ navigate · Enter run · Esc close</p>
        </div>
      </div>
    </div>
  );
}
