# Portfolio Maintenance Guide

This document describes where the portfolio's content and interactive features are implemented, and how to update them without introducing inaccurate project claims.

## 1. Main application areas

| Area | Main source | Responsibility |
| --- | --- | --- |
| App shell and metadata | `src/app/layout.jsx` | Global CSS, page metadata, settings provider, and app-wide audio bridge |
| Main portfolio | `src/components/PortfolioContent.jsx` | Visual portfolio section order and recruiter-mode switch |
| Navigation | `src/components/Nav.jsx` and `src/lib/sections.js` | Section links, active-section tracking, theme switch, view switch, and Settings link |
| Recruiter presentation | `src/components/RecruiterView.jsx` | Condensed profile, selected projects, skills, experience, achievements, and contact links |
| Project data and case studies | `src/data/projects.js` and `src/components/Projects.jsx` | Project cards, search/filter behaviour, case-study content, and image galleries |
| Preferences | `src/lib/settings.jsx` and `src/components/SettingsPanel.jsx` | Local preferences, audio controls, motion/effect settings, and arcade score reset |
| Audio engine | `src/lib/audio.js` and `src/components/AudioBridge.jsx` | Browser-generated sound effects and music playback |
| Arcade | `src/components/Arcade.jsx`, `SnakeGame.jsx`, and `PongGame.jsx` | Breakout, Snake, and Pong games |
| PWA | `src/components/PWARegistration.jsx`, `public/sw.js`, and the app manifest | Service-worker registration and install/offline support |

## 2. Updating portfolio content

Most portfolio content is data-driven. Update the relevant file under `src/data/` rather than hardcoding new content inside a presentation component.

- `profile.js`: name, introduction, location, education summary, contact details, and profile links.
- `projects.js`: project name, slug, status, tags, repository/demo URLs, summary, role, architecture, features, challenges, limitations, and screenshots.
- `skills.js`: technical skill entries and their grouping.
- `experience.js`: work and other relevant experience entries.
- `achievements.js`: awards, academic recognition, and competition results.

### Project entry checklist

When adding or editing a project in `src/data/projects.js`:

1. Use a unique, URL-safe `slug`.
2. Set a status that reflects the current state, such as `In Development`, `Course project`, or `Team project`.
3. Keep the role precise. Distinguish individual work from team contributions.
4. List technologies that are actually used in the repository.
5. Keep the architecture and feature descriptions consistent with the current implementation.
6. Record meaningful limitations. Do not describe planned functionality as completed.
7. Add a repository URL and a live URL only when each destination exists and is accessible.
8. Use a real screenshot for `image` and provide useful `imageAlt` text.
9. Add gallery images with `src`, `alt`, and a concise `label`. Keep the referenced files in `public/projects/`.
10. Check the project in both Visual and Recruiter views after changing its data.

The Visual view presents the featured project collection as interactive cards and case studies. The Recruiter view currently selects up to four projects where `featured: true`. Changing a project's `featured` value can therefore change what recruiters see.

### Screenshot conventions

Store project screenshots in `public/projects/` and reference them with root-relative paths, for example:

```js
image: "/projects/example-homepage.png",
imageAlt: "Example project homepage",
gallery: [
  {
    src: "/projects/example-homepage.png",
    alt: "Example project homepage",
    label: "Homepage"
  }
]
```

Use descriptive, stable filenames. Do not reference local machine paths, temporary screenshots, or files that are not committed to the repository.

## 3. Settings and audio

Settings are managed by `SettingsProvider` and stored in the current browser's local storage under the `daniyal-portfolio-settings` key. They are device/browser-local, not synced to an account.

The Settings screen includes:

- Sound-effects enable/disable and volume.
- Background-music enable/disable, track selection, and volume.
- Visual-effect and motion preferences.
- A control to clear locally stored arcade high scores.
- A control to restore settings defaults.

Audio is generated in the browser using the Web Audio API; the current soundtrack does not depend on external audio files. Music and sound effects are off by default. Music playback requires the visitor to enable it from Settings, in keeping with browser autoplay restrictions. The available tracks are defined in `MUSIC_TRACKS` in `src/lib/audio.js`.

When adding a track, update its musical pattern and metadata in `MUSIC_TRACKS`. Keep the track identifier stable once it is referenced by saved settings. Test the track in a browser at low and high volume and verify that switching tracks and disabling music work correctly.

## 4. Arcade games

The Arcade section currently exposes three games:

- **Breakout:** paddle-and-brick game implemented in `Arcade.jsx`.
- **Snake:** implemented in `SnakeGame.jsx`.
- **Pong:** player-versus-CPU game implemented in `PongGame.jsx`.

The game selector and selected game are managed in `Arcade.jsx`. Keep each game's controls and instructions close to its heading. Verify pause/resume, restart, keyboard input, responsive sizing, and status feedback after game changes.

High scores are stored locally in the browser. The Settings screen's reset action clears the current keys:

- `daniyal-arcade-high`
- `daniyal-snake-high`
- `daniyal-pong-high`

If a high-score key is renamed in a game component, update the reset action in `SettingsPanel.jsx` as well.

## 5. Accessibility and motion

Preserve semantic headings, buttons, labels, and accessible names when changing components. Interactive controls should remain keyboard-operable and expose their state where applicable (for example, `aria-pressed` for selected game buttons).

The app supports reduced-motion preferences through the system setting and the user preference in Settings. New animations should respect the existing reduced-motion handling. Avoid relying on colour alone to communicate game state, selection, or errors.

## 6. Verification before pushing

Run these commands from the repository root:

```bash
npm ci
npm run build
git diff --check
```

Then manually verify the affected area in a browser. For UI changes, check desktop and mobile layouts, both portfolio modes, and light/dark themes where relevant. For content changes, open each changed project case study and confirm its repository/demo links and screenshots.

GitHub Actions runs the production build using Node.js 22. A successful build verifies compilation and static generation; it does not replace browser testing of audio, game controls, navigation, or PWA behaviour.

## 7. Contribution and documentation conventions

- Keep changes scoped to the feature or content being updated.
- Use accurate, past-tense commit subjects, such as `Updated project case study content`.
- Update this guide when file responsibilities, settings, game behaviour, or content conventions change.
- Update the README when setup commands, top-level capabilities, scripts, or repository structure change.
