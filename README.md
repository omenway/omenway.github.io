# Portfolio

Personal portfolio for Marwan Ahmed Shbeeb. Nuxt 4, statically generated, deployed
to GitHub Pages at the repository root URL.

## Commands

```bash
npm install
npm run dev        # dev server on http://localhost:3000
npm run generate   # static build into .output/public
npm run preview    # serve the static build
npm run typecheck  # vue-tsc
node scripts/build-images.mjs   # rebuild public/images from raw/
```

## Images

Source images live in `raw/` (git-ignored). `scripts/build-images.mjs` converts them
to WebP at the dimensions declared in `app/data/projects.ts`, and generates a
labelled grey placeholder for anything not yet supplied.

**Placeholders currently in place — drop the real file into `raw/` and re-run the
script:**

| Expected file | Used for |
|---|---|
| `raw/valorant-hud.png` | Valorant HUD project image |
| `raw/lol-hud.png` | League of Legends HUD project image |
| `raw/ess.png` | ESS stage photograph |
| `raw/portrait.png` | Home page hero portrait |
| `raw/about.png` | About page photograph |

`.jpg`, `.jpeg` and `.webp` are also accepted. Re-run
`node scripts/build-images.mjs` after adding files, then commit `public/images/`.

## Content

All copy lives in typed data files, not in templates:

- `app/data/projects.ts` — the seven projects
- `app/data/work-history.ts` — employment entries
- `app/data/site.ts` — name, contact details, nav, tech list

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs
`npm run generate` and publishes `.output/public` to GitHub Pages.

First-time setup: repository **Settings → Pages → Source → GitHub Actions**.

The repository must be named `omenway.github.io` for the site to serve from the
domain root. If it is renamed, set `app.baseURL` in `nuxt.config.ts` to
`/<repo-name>/` or every asset path will 404.

## Docs

- `docs/superpowers/specs/2026-07-20-portfolio-design.md` — design spec
- `docs/superpowers/plans/2026-07-20-portfolio.md` — implementation plan
- `docs/LEARNINGS.md` — annotated notes on the decisions in this codebase
