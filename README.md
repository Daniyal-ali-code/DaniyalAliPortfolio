# Daniyal Ali | DANIYAL.EXE Portfolio

A responsive, installable software-engineering portfolio built with the Next.js App Router, React, JavaScript (JSX), and Tailwind CSS 4. The cyberpunk interface is the default, with a simplified recruiter view and a light theme available.

## Run locally

Requirements: Node.js and npm.

```bash
git clone https://github.com/Daniyal-ali-code/DaniyalAliPortfolio.git
cd DaniyalAliPortfolio
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm run start
```

The GitHub Actions workflow installs dependencies with `npm ci` and runs `npm run build` for pushes to its configured branches and pull requests targeting `main`. There is currently no lint or TypeScript-check script in `package.json`.

## Features

- Cyberpunk visual mode and a simplified recruiter-focused view.
- Persistent light/dark theme preference and visual settings.
- Responsive navigation, project cards, filters, and case-study details.
- Project search by name, technology, and description, with category, status, and type filters.
- Public GitHub repository and recent push activity fetched from GitHub's unauthenticated API, with a static project-list fallback.
- Project screenshot galleries with images stored in the repository.
- Installable PWA manifest, custom SVG icon, service worker, and offline fallback page.
- Reduced-motion support and keyboard-accessible controls.
- No fabricated visitor counts or testimonials.

## Project structure

```text
src/
├── app/             Next.js routes, metadata, manifest, and offline page
├── components/      Portfolio sections, recruiter view, galleries, and PWA registration
├── data/            Profile, skills, projects, experience, and achievements
└── lib/             Settings, audio, commands, and shared utilities
public/
├── icon.svg         PWA icon
├── resume.pdf       Downloadable resume
├── sw.js            Service worker
└── projects/        Verified project screenshots
```

Source files use JavaScript and JSX. Path aliases are configured in `jsconfig.json`.

## Content and media

- The resume download is served from `public/resume.pdf`. Replace this file when the approved CV is updated.
- The `public/projects/` directory contains 28 screenshots covering FixMyArea, Gatekeeper, Gestify, and the OS Simulator.
- Project descriptions and architecture summaries should remain grounded in the actual implementations. Add media only when it depicts the real project.
- GitHub activity depends on the public API. Rate limits or network failures use the locally maintained project data as a fallback.
- The “Now building” section is derived from project entries marked `In Development` in `src/data/projects.js`.

## Update portfolio content

Edit the source-of-truth files in `src/data/`. Keep project status, roles, technologies, links, and achievements accurate. Store verified project screenshots in `public/projects/` and update the corresponding project data when adding them.

## Deploy

The project uses the Next.js framework and is configured for deployment on Vercel. No environment variables are required by the current application.
