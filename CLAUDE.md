# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

"Boussole" — a French-language marketing/landing site (data dashboards & automated reporting service for SMEs) built with Next.js App Router, React 19, TypeScript, and Tailwind CSS v4.

## Commands

- `npm run dev` — start the dev server (http://localhost:3000)
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint (flat config in `eslint.config.mjs`, extends `eslint-config-next`)

There is no test suite configured in this repo.

## Architecture

- App Router under `app/`, one route per folder (`app/offre`, `app/realisations`, `app/a-propos`, `app/contact`), each exporting a page component from `page.tsx`. `app/layout.tsx` is the root layout: it loads Geist fonts via `next/font/google`, sets page metadata, and wraps every page with the shared `Header`/`Footer` from `components/`.
- `components/` holds shared chrome (`Header.tsx`, `Footer.tsx`) used across all routes. Page-specific content lives inline in each `page.tsx` as local data arrays (e.g. `benefits`, `services`, `offers`) mapped into JSX — there is no CMS or data-fetching layer.
- All UI copy is in French and styled with Tailwind utility classes directly in JSX (no separate CSS modules); `app/globals.css` only defines the Tailwind import and the light/dark CSS variables.
- Path alias `@/*` maps to the repo root (see `tsconfig.json`), so imports use `@/components/...`.
- The contact form (`app/contact/page.tsx`) posts via a `mailto:` action — there is no backend/API route in this project.

## Next.js version note

This repo pins `next@16.2.10`, which is ahead of this model's training data and has breaking API changes from earlier Next.js versions. Bundled docs are available locally at `node_modules/next/dist/docs/` — consult them (especially `01-app/`) before relying on remembered Next.js APIs or conventions.
