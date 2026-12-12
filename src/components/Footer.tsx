import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t-2 border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 font-mono text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="text-lime">DANIYAL.EXE — End of transmission.</p>
        <ul className="flex flex-wrap gap-4">
          <li><a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-lime">GitHub<span className="sr-only"> (opens in new tab)</span></a></li>
          <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-lime">LinkedIn<span className="sr-only"> (opens in new tab)</span></a></li>
          <li><a href={`mailto:${profile.email}`} className="hover:text-lime">Email</a></li>
        </ul>
        <p>© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  );
}
