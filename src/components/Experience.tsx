import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="mx-auto max-w-6xl px-4 py-20">
      <p className="hud-label">04 / Experience</p>
      <h2 id="experience-title" className="section-title mt-3">Mission log</h2>
      <ol className="mt-12 space-y-8 border-l-4 border-line pl-8">
        {experience.map((e) => (
          <li key={e.title + e.period} className="relative">
            <span aria-hidden="true" className="absolute -left-[2.6rem] top-1 h-4 w-4 border-2 border-lime bg-ink" />
            <p className="hud-label">{e.period}</p>
            <h3 className="mt-1 font-display text-2xl font-black uppercase">{e.title}</h3>
            <p className="font-mono text-sm text-cyan">{e.org}</p>
            <p className="mt-2 max-w-2xl text-muted">{e.detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
