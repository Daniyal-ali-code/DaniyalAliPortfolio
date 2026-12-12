import { achievements } from "@/data/achievements";
import Tilt from "./Tilt";

const kindStyle = { Academic: "bg-lime text-ink", Team: "bg-magenta text-ink", Event: "bg-cyan text-ink" } as const;

export default function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="mx-auto max-w-6xl px-4 py-20">
      <p className="hud-label">05 / Achievements</p>
      <h2 id="achievements-title" className="section-title mt-3">Badge board</h2>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2">
        {achievements.map((a) => (
          <li key={a.title} className="h-full"><Tilt className="h-full"><div className="brut-card h-full p-6">
            <span className={`inline-block px-2 py-1 font-mono text-[0.7rem] font-bold uppercase ${kindStyle[a.kind]}`}>{a.kind}</span>
            <h3 className="mt-3 font-display text-xl font-black uppercase leading-tight">{a.title}</h3>
            <p className="mt-2 text-muted">{a.detail}</p>
          </div></Tilt></li>
        ))}
      </ul>
    </section>
  );
}
