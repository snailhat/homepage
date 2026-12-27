# snailhat homepage

The homepage for https://snailhat.com/: a simple static directory of snailhat projects — name, short description, and links to each project's repo and deployed site.

[![CI](https://github.com/snailhat/homepage/actions/workflows/ci.yml/badge.svg)](https://github.com/snailhat/homepage/actions/workflows/ci.yml)
[![Release](https://github.com/snailhat/homepage/actions/workflows/release.yml/badge.svg)](https://github.com/snailhat/homepage/actions/workflows/release.yml)
[![Licence: GPL-3.0](https://img.shields.io/badge/licence-GPL-3.0-green)](LICENSE)

## Stack

- React 19 + Vite, TypeScript, MUI, bun
- Biome (lint/format), vitest (tests)
- GitHub Pages deploy via GitHub Actions (release-please → publish)

## Getting started

```bash
make install   # bun install
make dev       # dev server (Vite)
make build     # production build to dist/
make lint      # biome check
make test      # vitest
make typecheck # tsc --noEmit
make format    # biome check --write
```

## Project list

Projects are hard-coded in `src/data/projects.ts` and edited by hand as new snailhat projects are added.

## Deploy

Pushes to `main` trigger the release workflow (lint, test, typecheck, then release-please). When a release is created, the site builds and deploys to GitHub Pages. The custom domain `snailhat.com` will be wired up later — there is no `CNAME` file yet.

## Licence

GPL-3.0. See `LICENSE`.
