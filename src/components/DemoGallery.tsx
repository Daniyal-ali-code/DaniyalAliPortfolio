import Image from "next/image";

type GalleryItem = { name: string; kind: string; summary: string; nodes: string[]; screenshot?: boolean; repo: string };

const galleries: GalleryItem[] = [
  {
    name: "FixMyArea",
    kind: "Web application",
    summary: "Community issue reporting, map-based discovery and status tracking.",
    nodes: ["Next.js UI", "Route Handlers", "Supabase PostgreSQL", "Map & media"],
    screenshot: true,
    repo: "https://github.com/Daniyal-ali-code/fixmyarea",
  },
  {
    name: "Gatekeeper",
    kind: "MERN application",
    summary: "Authentication and role-based access control with server-enforced permissions.",
    nodes: ["React client", "Express API", "Auth & RBAC middleware", "MongoDB"],
    repo: "https://github.com/Daniyal-ali-code/Gatekeeper",
  },
  {
    name: "Gestify",
    kind: "Desktop / AI",
    summary: "Hand-landmark recognition, custom gesture workflows and offline speech-to-text.",
    nodes: ["Webcam input", "MediaPipe landmarks", "TFLite classifier", "CustomTkinter UI"],
    repo: "https://github.com/Daniyal-ali-code/gestify",
  },
  {
    name: "Process Management Simulator",
    kind: "C++ desktop application",
    summary: "Process-state simulation and CPU scheduling visualized through Qt.",
    nodes: ["Simulation model", "Scheduler algorithms", "Qt Graphics View", "Gantt & event log"],
    repo: "https://github.com/Daniyal-ali-code/ProcessManagementSimulator",
  },
];

export default function DemoGallery() {
  return (
    <section id="demos" aria-labelledby="demos-title" className="mx-auto max-w-6xl px-4 py-20">
      <p className="hud-label">Project media</p>
      <h2 id="demos-title" className="section-title mt-3">Demo gallery</h2>
      <p className="mt-4 max-w-2xl text-muted">Verified project media and high-level architecture. Additional screenshots, recordings and before/after captures will appear when authentic source assets are available.</p>
      <div className="mt-9 grid gap-6 md:grid-cols-2">
        {galleries.map((item) => (
          <article key={item.name} className="brut-card min-w-0 p-4 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h3 className="text-xl font-black uppercase">{item.name}</h3>
              <span className="tag">{item.kind}</span>
            </div>
            <p className="mt-3 text-sm text-muted">{item.summary}</p>
            {item.screenshot ? (
              <div className="relative mt-5 aspect-video overflow-hidden border-2 border-line">
                <Image src="/projects/fixmyarea-home.png" alt="Authentic desktop screenshot of the FixMyArea home page" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover object-top" />
              </div>
            ) : (
              <div className="mt-5 flex aspect-video items-center justify-center border-2 border-dashed border-line bg-panel-2 p-5 text-center text-xs text-muted">
                No project screenshot or recording has been supplied for this entry.
              </div>
            )}
            <div className="mt-5">
              <p className="hud-label">Architecture overview</p>
              <ol className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {item.nodes.map((node, index) => (
                  <li key={node} className="relative flex min-h-16 items-center justify-center border border-line bg-panel-2 p-2 text-center text-xs font-medium">
                    <span className="absolute left-1 top-1 font-mono text-[0.6rem] text-muted">0{index + 1}</span>
                    {node}
                  </li>
                ))}
              </ol>
            </div>
            <a href={item.repo} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm text-cyan underline underline-offset-4">Inspect source repository ↗</a>
          </article>
        ))}
      </div>
      <p className="mt-6 text-xs text-muted">The architecture cards are concise conceptual summaries, not generated screenshots or deployment telemetry. Demo videos and before/after comparisons are intentionally omitted until real captures are provided.</p>
    </section>
  );
}
