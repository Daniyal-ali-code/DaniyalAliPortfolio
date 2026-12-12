# Daniyal Ali — DANIYAL.EXE Portfolio

Single-page portfolio built with Next.js (App Router), React, TypeScript and Tailwind CSS 4.
All content lives in `src/data/`, so updating facts never requires touching components.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
```

## Build and check

```bash
npm run build        # production build
npm run lint         # TypeScript type check (tsc --noEmit)
npm run start        # serve the production build
```

## Project structure

```
src/
├── app/            layout, page, global styles, sitemap, robots
├── components/     sections, navigation, command palette, terminal, boot sequence
├── data/           profile, skills, projects, experience, achievements (single source of truth)
└── lib/            section list and command palette commands
public/projects/    real screenshots taken from the FixMyArea repository
```

## Before deploying

1. **Set the real site URL.** `src/app/layout.tsx` and `src/app/sitemap.ts` / `robots.ts` use
   `https://daniyal-ali.vercel.app` as a placeholder. Replace it with the real domain.
2. **Add a resume** only when an updated PDF exists. The resume button is intentionally omitted until then.
3. **Re-verify** the Vercel links for FixMyArea and Gatekeeper, which could not be reached from the build environment.

## Deploy to Vercel

Import the repository (or this folder) into Vercel. The framework preset is detected as Next.js.
No environment variables are required, because the site has no backend and stores no secrets.

## Content rules followed

- Only verified facts are shown. Project status labels are Live, Course project, Team project, or In Development.
- Course work (Gatekeeper, Process Management Simulator) is labelled as coursework.
- Team work is credited to the team (Gestify with Ayesha Zafar, Food Recipe App with Rafay and Muiz).
- The IEEE InnovateX result is presented as a team achievement.
- No GitHub or API data is fetched, so nothing depends on rate limits or tokens.
