# Audrey Raymond — Portfolio

Personal portfolio for Audrey Raymond, an Informatics student and software developer interested in software development, AI, automation, and IoT.

## Live demo

https://website-audrey-raymond.vercel.app

## Screenshots

<!-- TODO: add images to public/screenshots/ with these exact filenames -->
<!-- Drop the PNG files into public/screenshots/ — the table below will render them on GitHub. -->

| Hero | Projects |
|---|---|
| ![Hero](./public/screenshots/hero.png) | ![Projects](./public/screenshots/projects.png) |

| WireLens | FlowState | GhostPing |
|---|---|---|
| ![WireLens](./public/screenshots/wirelens.png) | ![FlowState](./public/screenshots/flowstate.png) | ![GhostPing](./public/screenshots/ghostping.png) |

## Tech stack

- Next.js 16 (App Router, Cache Components, Partial Prefetching)
- React 19 and TypeScript
- Tailwind CSS 4
- Framer Motion
- Lucide icons

## Prerequisites

- Node.js v24 or newer (`engines.node` = `>=24`)

## Getting started

```bash
git clone https://github.com/almondaja/portfolio.git
cd portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm run start
```

## Project structure

- `src/app/` — routes, layout, metadata, sitemap, robots, generated Open Graph image
- `src/app/projects/[slug]/` — project detail pages
- `src/app/experiments/[slug]/` — experiment detail pages
- `src/components/sections/` — Hero, About, Skills, Projects, Experiments, Contact
- `src/components/ui/` — navbar, custom cursor, diagrams, status LEDs, circuit rail
- `src/components/character/` — hero character sprites
- `src/data/` — single source of truth: personal info, skills, projects, experiments
- `src/lib/` — shared utilities and hooks

## Available scripts

| Script | Command | Purpose |
|---|---|---|
| `dev` | `next dev` | Start development server |
| `build` | `next build` | Production build |
| `start` | `next start` | Serve production build |
| `lint` | `eslint` | Lint source |
| `test` | `vitest run` | Run smoke tests for portfolio data |

## Content notes

- Project and experiment content lives in `src/data/portfolio.ts`.
- Experiment detail links and sitemap entries are shown only when an experiment has `notes`.
- Screenshots should be dropped into `public/screenshots/` with filenames matching the placeholders above (`hero.png`, `projects.png`, `wirelens.png`, `flowstate.png`, `ghostping.png`).
- CV and project screenshots are not included yet; add them when available.

## License

MIT
