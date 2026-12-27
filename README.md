# Daniyal Ali — DANIYAL.EXE Portfolio

A responsive, installable portfolio built with Next.js App Router, React, TypeScript and Tailwind CSS 4. The original cyberpunk interface remains the default; visitors can switch to a simplified recruiter view and light theme.

## Run locally

```bash
npm ci
npm run dev          # http://localhost:3000
```

## Validate and build

GitHub Actions runs the TypeScript check and production build for pushes and pull requests targeting `main`.

```bash
npm run lint         # TypeScript type check (tsc --noEmit)
npm run build        # production build
npm run start        # serve the production build
```

## Features

- Cyberpunk visual mode and a clean recruiter-focused view.
- Persistent light/dark theme preference and visual settings.
- Responsive navigation, project cards, filters and case-study dossiers.
- Project search by name, technology and description; category, status and type filters.
- Public GitHub repository and recent push activity fetched from GitHub's unauthenticated API, with a static verified-project fallback.
- A project media gallery with an authentic FixMyArea screenshot and concise architecture summaries.
- Installable PWA manifest, custom SVG icon and offline fallback page.
- Reduced-motion support, keyboard-accessible controls and no fake visitor counts or testimonials.

## Project structure

```
src/
├── app/             Next.js routes, metadata, manifest and offline page
├── components/      Portfolio sections, recruiter view, gallery and PWA registration
├── data/            Profile, skills, projects, experience and achievements
└── lib/             Settings and shared utilities
public/
├── icon.svg         PWA icon
├── sw.js            Service worker
└── projects/        Verified project screenshots
```

## Content and media integrity

- The recruiter-facing resume download is served from `/resume.pdf`; update the embedded PDF in `src/app/resume.pdf/route.ts` whenever the approved general CV changes.
- Only the FixMyArea screenshot is currently available in the repository. Other project screenshots, demo videos and before/after captures are not fabricated; add verified assets under `public/projects/` when available.
- The architecture summaries are conceptual descriptions based on the project dossiers, not generated screenshots or live telemetry.
- GitHub activity is fetched from the public API. Rate limits or network failures fall back to the locally maintained project list.
- The "Now building" section is derived from projects marked `In Development` in `src/data/projects.ts`, so it does not invent progress updates.

## Update content

Edit the source-of-truth files in `src/data/`. Keep project status, roles, technologies and achievements accurate. Add new media only after checking that it depicts the actual project.

## Deploy

The project is configured for Vercel with the Next.js framework. No environment variables are required. The service worker is registered only in browsers that support it.
