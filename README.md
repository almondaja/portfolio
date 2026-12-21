# Audrey Raymond — Portfolio

Personal portfolio for Audrey Raymond, an Informatics student and software developer interested in software development, AI, automation, and IoT.

## Stack

- Next.js 16 (App Router, Cache Components, Partial Prefetching)
- React 19 and TypeScript
- Tailwind CSS 4
- Framer Motion
- Lucide icons

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Structure

- `src/app/` — routes, layout, metadata, sitemap, and generated Open Graph image
- `src/components/sections/` — page sections
- `src/components/ui/` — navbar, custom cursor, diagrams, and status LEDs
- `src/components/bit/` — original animated Bit character
- `src/data/portfolio.ts` — single source for personal info, skills, projects, and experiments
- `src/app/projects/[slug]/` and `src/app/experiments/[slug]/` — detail pages

## Content notes

- Project and experiment content lives in `src/data/portfolio.ts`.
- Experiment detail links and sitemap entries are shown only when an experiment has `notes`.
- Bit visibility preference is stored in `localStorage` under `audrey.bit.enabled`.
- Project screenshots and CV are not included yet; add them when available.
