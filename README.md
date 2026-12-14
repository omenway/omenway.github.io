# Portfolio

Personal portfolio for Marwan Ahmed Shbeeb. Nuxt 4, statically generated, deployed
to GitHub Pages at the repository root URL.

## Commands

```bash
npm install
npm run dev        # dev server on http://localhost:3000
npm run generate   # static build into .output/public (runs fix-404 afterwards)
npm run preview    # serve the static build
npm run typecheck  # vue-tsc
node scripts/build-images.mjs   # rebuild public/images from raw/
node scripts/build-clips.mjs    # rebuild the homepage highlight clips from raw/clips/ (needs ffmpeg)
```

## Images

Source images live in `raw/` (git-ignored). `node scripts/build-images.mjs` builds
three things into `public/`:

- **Photography** — resized to the dimensions declared in `app/data/projects.ts`,
  capped at 1200px wide (roughly 2x the largest size any of them is displayed at).
  A labelled grey placeholder is generated for any source that is missing.
- **Brand logos** — trimmed of transparent padding, resized on height only so each
  keeps its natural aspect ratio. Display height is set per logo in
  `app/data/site.ts`.
- **`public/og.png`** — the 1200x630 social preview card.

Accepted source extensions: `.png`, `.jpg`, `.jpeg`, `.webp`. Re-run the script
after adding or replacing a file, then commit `public/images/` and `public/og.png`.

All sources are currently present — no placeholders in the build.

## Highlight clips

The homepage roll has three cards, one per role, each with short silent clips of
that work. One clip plays at a time: a card plays its clips in order, then hands
over to the next card on screen. Sources live in
`raw/clips/<name>.mp4` (git-ignored). `node scripts/build-clips.mjs` cuts each one
to the in-point and length listed in the script and writes:

- `public/video/highlights/<name>.mp4` — 960x540, 30 fps, H.264, no audio
- `public/images/highlights/<name>.webp` — the first frame, used as the poster

Each clip runs as long as its skill takes to read rather than a fixed length. The
six clips total about 2.3 MB. A card's clips only download when its turn comes,
only play while it is on screen, and stay still posters for visitors who prefer
reduced motion. These are the one exception to keeping video out of the repo (see
`MEDIA_TODO.md`): a YouTube embed cannot play silently without its player chrome.

## Content

All copy lives in typed data files, not in templates:

- `app/data/projects.ts` — work credits and projects, grouped by discipline
- `app/data/work-history.ts` — employment entries
- `app/data/site.ts` — name, contact details, nav, skills, CV path
- `app/data/highlights.ts` — the homepage highlight roll: cards, and the skill, event and project per clip

Media slots that have no asset yet render as labelled placeholders. `MEDIA_TODO.md`
lists each one and the exact value to fill in.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs
`npm run generate` and publishes `.output/public` to GitHub Pages.

First-time setup: repository **Settings → Pages → Source → GitHub Actions**.

`npm run generate` triggers `scripts/fix-404.mjs`, which replaces Nuxt's empty
`404.html` SPA fallback with the prerendered error page. GitHub Pages serves that
file for every unmatched URL, so without it a mistyped link renders a blank page.

The repository must be named `omenway.github.io` for the site to serve from the
domain root. If it is renamed, set `app.baseURL` in `nuxt.config.ts` to
`/<repo-name>/` or every asset path will 404.

## Docs

- `docs/superpowers/specs/2026-07-20-portfolio-design.md` — design spec
- `docs/superpowers/plans/2026-07-20-portfolio.md` — implementation plan
- `docs/LEARNINGS.md` — annotated notes on the decisions in this codebase
