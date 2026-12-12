export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl px-4 py-20">
      <p className="hud-label">01 / About</p>
      <h2 id="about-title" className="section-title mt-3">Who I am</h2>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="brut-card p-6 text-lg leading-relaxed text-muted">
          <p>
            I study <span className="text-text">Computer Science at Salim Habib University</span>, where I have been on the Dean&apos;s Honour Roll for three consecutive semesters.
          </p>
          <p className="mt-4">
            My interest is in software engineering. I learn by building: full-stack web applications, a C++ operating-systems simulator, and a computer-vision desktop app.
          </p>
        </div>
        <ul className="space-y-4">
          {[
            "Full-stack applications with Next.js, React, Express and databases",
            "Systems software in C++ and Qt, with OS scheduling concepts",
            "Practical AI and computer-vision experiments in Python",
            "Learning by shipping real projects, with source code on GitHub",
          ].map((t) => (
            <li key={t} className="flex gap-3 border-l-4 border-cyan bg-panel px-4 py-3 text-text">
              <span aria-hidden="true" className="font-mono text-cyan">▸</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
