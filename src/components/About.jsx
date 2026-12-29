export default function About() {
    const education = [
        {
            institution: "Salim Habib University",
            qualification: "BS Computer Science",
            period: "2024–2028",
            result: "3.57 / 4.00 CGPA",
            detail: "Three consecutive Dean’s Honour Roll recognitions.",
            current: true,
        },
        {
            institution: "D. J. Sindh Government Science College",
            qualification: "Intermediate · Pre-Engineering",
            period: "2022–2024",
            result: "A Grade",
            detail: "Completed higher secondary education in the Pre-Engineering track.",
            current: false,
        },
    ];

    return (<section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl px-4 py-20">
      <p className="hud-label">01 / About</p>
      <h2 id="about-title" className="section-title mt-3">Who I am</h2>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="brut-card p-6 text-lg leading-relaxed text-muted">
          <p>
            I study <span className="text-text">Computer Science at Salim Habib University</span>, where I have been on the Dean&apos;s Honour Roll for three consecutive semesters.
          </p>
          <p className="mt-4">
            My interest is in software engineering. I learn by building: full-stack web applications, a C++ operating-systems simulator, and a Python gesture-recognition desktop application.
          </p>
        </div>
        <ul className="space-y-4">
          {[
            "Full-stack applications with Next.js, React, Express and databases",
            "Systems software in C++ and Qt, with OS scheduling concepts",
            "Applied AI project work in Python",
            "Learning by shipping real projects, with source code on GitHub",
        ].map((t) => (<li key={t} className="flex gap-3 border-l-4 border-cyan bg-panel px-4 py-3 text-text transition-transform duration-200 hover:translate-x-1">
              <span aria-hidden="true" className="font-mono text-cyan">▸</span>
              <span>{t}</span>
            </li>))}
        </ul>
      </div>

      <div className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="hud-label">Character progression</p>
            <h3 className="mt-2 font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">Education</h3>
          </div>
          <span className="tag">Academic record / 02 entries</span>
        </div>
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {education.map((item, index) => (
            <article key={item.institution} className="brut-card education-card group relative overflow-hidden p-6">
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-xs font-bold tracking-widest text-cyan">0{index + 1} / {item.current ? "CURRENT" : "COMPLETED"}</span>
                <span className="font-mono text-xs text-muted">{item.period}</span>
              </div>
              <h4 className="mt-6 max-w-md font-display text-2xl font-black uppercase leading-tight sm:text-3xl">{item.institution}</h4>
              <p className="mt-3 font-mono text-sm text-cyan">{item.qualification}</p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <span className="text-sm text-muted">{item.detail}</span>
                <span className="education-result font-mono text-sm font-bold text-lime">{item.result}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>);
}
