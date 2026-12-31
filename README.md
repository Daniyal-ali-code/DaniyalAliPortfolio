# Daniyal Ali | DANIYAL.EXE Portfolio

A responsive software-engineering portfolio built with the Next.js App Router, React, JavaScript (JSX), and Tailwind CSS 4. It combines a game-inspired visual interface with a simplified recruiter view, project case studies, and an optional browser-based arcade.

## Run locally

Requirements: Node.js 22 or later and npm.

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

The GitHub Actions workflow installs dependencies with `npm ci` and verifies the production build with `npm run build` on pushes to its configured branches and pull requests targeting `main`. The package currently defines `dev`, `build`, and `start` scripts; it does not define separate lint or TypeScript-check scripts.

## Portfolio features

- **Two presentation modes:** a game-inspired visual portfolio and a simplified recruiter view.
- **Theme and preferences:** light/dark theme, motion and visual-effect preferences, plus audio controls in Settings.
- **Project case studies:** searchable and filterable project cards, technology tags, detailed project information, source links, and screenshot galleries.
- **GitHub activity:** public repository and recent-activity information, with locally maintained project data available as a fallback when the public API cannot be reached.
- **Arcade:** Breakout, Snake, and Pong, with game selection and locally stored high scores.
- **Original browser audio:** synthesized sound effects and selectable arcade music tracks. Audio is off by default and starts only after the visitor enables it in Settings.
- **Progressive Web App support:** web app manifest, custom SVG icon, service-worker registration, and an offline fallback.
- **Accessibility and motion preferences:** semantic controls, keyboard interaction where supported, visible focus treatment, and reduced-motion handling.

## Project structure

```text
src/
├── app/             Next.js routes, metadata, global styles, and PWA entry points
├── components/      Portfolio sections, recruiter view, navigation, settings, and games
├── data/            Profile, skills, projects, experience, and achievements
└── lib/             Settings, browser audio, commands, and shared utilities
public/
├── projects/        Project screenshots used by the case-study galleries
├── resume.pdf       Downloadable resume
├── icon.svg         PWA icon
└── sw.js            Service worker
docs/
└── PORTFOLIO_GUIDE.md  Content model and maintenance notes
```

Source files use JavaScript and JSX. The `@/*` import alias is configured in `jsconfig.json`.

## Content and media

- Portfolio profile and contact details are maintained in `src/data/profile.js`.
- Project descriptions, status, technology tags, links, architecture notes, and gallery references are maintained in `src/data/projects.js`.
- Skills, experience, and achievements are maintained in their corresponding files under `src/data/`.
- The resume is served from `public/resume.pdf`. Replace that file when the approved CV is updated.
- The `public/projects/` directory contains 28 screenshots across FixMyArea, Gatekeeper, the Process Management Simulator, and Gestify.
- Keep project claims aligned with the implementation. Mark unfinished work as in development and do not present planned features as shipped functionality.

For the content model, gallery conventions, settings, arcade/audio behaviour, and maintenance checklist, see [docs/PORTFOLIO_GUIDE.md](docs/PORTFOLIO_GUIDE.md).

## Deployment

The application is built with Next.js and is suitable for deployment on Vercel or another platform that supports the Next.js production build. The current application does not require application-specific environment variables. Configure the hosting platform to install dependencies and run the production build, then serve it with `npm run start` or the platform's Next.js integration.
