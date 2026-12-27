# CLAUDE.md

This file provides repository guidance to Claude Code (claude.ai/code) when working in this repo.

## Project overview

**Homepage** — the homepage for https://snailhat.com/: a directory listing all the other projects in the `snailhat` GitHub org. Something already serves as the homepage today, but this repo will replace it with our own simple app.

## Vision

A simple, static web app at `https://snailhat.com/` that acts as a directory of every snailhat project — each project shown with its name, a short description, and links to its repo and deployed site. No PWA — keep it simple.

## Current state

**Scaffolded.** `src/` contains `App.tsx`, `main.tsx`, `theme.ts`, `pages/` (HomePage, DictionaryPage, TermDetailPage), `components/` (SeverityBadge, Navbar), `data/projects.ts`. There is a `Makefile` (`make install/dev/build/lint/test/typecheck/format`), `biome.json` (lint/format), `vitest.config.ts`, `tsconfig.json`, `bun.lock`, plus `README.md`, `LICENSE` (GPL-3.0) and `CHANGELOG.md` (release-please). `dist/` is the production build output.

Project list is hard-coded in `src/data/projects.ts` (4 projects: hate-highlighter, diving, movies, drums) and edited by hand as new snailhat projects are added — no dynamic GitHub API fetch.

- **Stack**: React 19 + Vite, TypeScript, MUI, bun; Biome + vitest (per `reference/web-ui.md` and workspace standards)
- **Not a PWA** — plain static site, no manifest/service worker
- **Deploy**: GitHub Pages via GitHub Actions (lint/test/typecheck → release-please → publish); custom domain `snailhat.com` will be wired up later — no `CNAME` file yet
- **Remote**: GitHub repo `snailhat/homepage` (public, mature/production org), default branch `main`, GitHub Issues for tracking
- **Licence**: GPL-3.0 (workspace default)

## Agreed decisions

- **Stack**: TypeScript, React + Vite, bun, MUI, eslint + prettier, vitest, Makefile (per `reference/web-ui.md` and workspace standards)
- **Not a PWA** — plain static site, no manifest/service worker
- **Project list**: hard-coded in `src/data/projects.ts`, edited by hand as new snailhat projects are added (no dynamic GitHub API fetch)
- **Deploy**: GitHub Pages; the custom domain `snailhat.com` will be wired up later — no `CNAME` file yet
- **Remote**: GitHub repo `snailhat/homepage` (public, mature/production org), default branch `main`, GitHub Issues for tracking
- **Licence**: GPL-3.0 (workspace default)

## Known snailhat projects (as of 2026-12-24)

- **hate-highlighter** — browser extension + website highlighting and explaining hate speech — https://hate-highlighter.snailhat.com, https://github.com/snailhat/hate-highlighter
- **diving** (local: `repos/diving-app`) — Firebase-hosted app — https://github.com/snailhat/diving
- **movies** — https://github.com/snailhat/movies
