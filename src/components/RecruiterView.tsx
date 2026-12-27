import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { skills } from "@/data/skills";
import ResumeDownload from "./ResumeDownload";

export default function RecruiterView() {
  const featured = projects.filter((project) => project.featured).slice(0, 4);
  return (
    <div id="home" className="recruiter-view mx-auto max-w-5xl px-5 py-12 sm:px-8">
      <header id="about" className="border-b border-line pb-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">Software Developer · Portfolio</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">{profile.name}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{profile.intro}</p>
        <p className="mt-3 text-sm text-muted">{profile.location} · {profile.university} · {profile.degree} · CGPA {profile.cgpa}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
          <ResumeDownload />
          <a className="recruiter-link" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a className="recruiter-link" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="recruiter-link" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </header>
      <section id="projects" className="py-10" aria-labelledby="recruiter-projects">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Selected engineering work</p>
        <h2 id="recruiter-projects" className="mt-2 text-2xl font-bold">Projects</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {featured.map((project) => (
            <article key={project.slug} className="recruiter-card">
              <div className="flex flex-wrap items-start justify-between gap-2"><h3 className="text-lg font-bold">{project.name}</h3><span className="text-xs text-muted">{project.status}</span></div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{project.tagline}</p>
              <p className="mt-3 text-sm"><strong>Engineering:</strong> {project.architecture}</p>
              <p className="mt-3 text-xs text-muted">{project.tags.join(" · ")}</p>
              <div className="mt-4 flex gap-4 text-sm"><a className="recruiter-link" href={project.repo} target="_blank" rel="noreferrer">Source code</a>{project.live && <a className="recruiter-link" href={project.live} target="_blank" rel="noreferrer">Live demo</a>}</div>
            </article>
          ))}
        </div>
      </section>
      <section id="skills" className="border-t border-line py-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Technical toolkit</p><h2 className="mt-2 text-2xl font-bold">Skills</h2>
        <div className="mt-5 flex flex-wrap gap-2">{skills.map((skill) => <span key={skill.id} className="rounded-full border border-line px-3 py-1.5 text-sm">{skill.name}</span>)}</div>
      </section>
      <section id="experience" className="border-t border-line py-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Background</p><h2 className="mt-2 text-2xl font-bold">Experience & education</h2>
        <div className="mt-5 space-y-5">{experience.map((item) => <article key={item.title + item.period}><p className="text-xs text-muted">{item.period}</p><h3 className="mt-1 font-semibold">{item.title}</h3><p className="text-sm text-muted">{item.org}</p><p className="mt-1 text-sm leading-relaxed text-muted">{item.detail}</p></article>)}</div>
      </section>
      <section id="achievements" className="border-t border-line py-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Recognition</p><h2 className="mt-2 text-2xl font-bold">Achievements</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">{achievements.map((item) => <li key={item.title} className="recruiter-card"><h3 className="font-semibold">{item.title}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{item.detail}</p></li>)}</ul>
      </section>
      <section id="github" className="border-t border-line py-8"><h2 className="text-xl font-bold">Code & repositories</h2><a className="recruiter-link mt-3 inline-block" href={profile.github} target="_blank" rel="noreferrer">View public GitHub profile</a></section>
      <footer id="contact" className="border-t border-line py-8 text-sm text-muted">Interested in discussing an internship or software engineering opportunity? <a className="recruiter-link" href={`mailto:${profile.email}`}>Contact Daniyal</a>.</footer>
    </div>
  );
}
