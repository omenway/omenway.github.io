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

## Content

All copy lives in typed data files, not in templates:

- `app/data/projects.ts` — the seven projects
- `app/data/work-history.ts` — employment entries
- `app/data/site.ts` — name, contact details, nav, tech list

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
