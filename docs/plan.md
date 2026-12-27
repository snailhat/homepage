# Plan: New homepage project for snailhat.com

## Context

The user wants a new project created in `~/Documents/code/repos/` that serves as the homepage for https://snailhat.com/. It will be a directory listing all the other snailhat projects. The snailhat org on GitHub currently has three repos: `hate-highlighter`, `diving`, and `movies`. Something already runs as a "homepage" today, but the user wants their own simple app instead.

This is a new project under the `snailhat` org → treated as mature/production work per CLAUDE.md.

## Recommended approach

Create `repos/homepage` — a simple static web app (React + Vite + TypeScript, managed with bun, styled with MUI per `reference/web-ui.md`), deployed as a PWA to GitHub Pages. The custom domain `snailhat.com` will be wired later by the user.

### Stack & standards (per root CLAUDE.md + references)

| Standard | Choice |
|---|---|
| Language | TypeScript (Web UI reference: frontend) |
| Package manager | bun |
| Build tool | Vite |
| Component library | MUI (`mui/material` + `mui/system` theme tokens via `sx` prop) |
| Linter | eslint |
| Formatter | prettier |
| Tests | vitest |
| Buildfile | Makefile |
| Licence | GPL-3.0 (workspace default) |
| Remote | GitHub, `snailhat` org (mature/production) |
| Default branch | `main` |
| Issue tracking | GitHub Issues |
| CI/CD | GitHub Actions: lint + test on PRs; release workflow + release-please on push to `main`; publish pipeline deploys to GitHub Pages on release |
| Deploy | GitHub Pages (user preference) |

### Critical files to create

**Project root (`repos/homepage/`):**
- `package.json` — bun scripts: `dev`, `build`, `lint`, `test`, `typecheck`; deps: `react`, `react-dom`, `@mui/material`, `@mui/system`, `vite`, `@vitejs/plugin-react`, eslint, prettier, vitest
- `bun.lockb` — committed lockfile (source of truth; CI uses `bun install --frozen-lockfile`)
- `Makefile` — `make install` / `make build` / `make lint` / `make test` / `make dev`
- `tsconfig.json` — strict TS for Vite/React
- `vite.config.ts` — Vite + React plugin, PWA service-worker plugin
- `eslint.config.mjs` — ESLint flat config (eslint-config-prettier etc.)
- `.prettierrc` / prettier config
- `.gitignore` — node_modules, dist, .env, etc.
- `LICENSE` — full GPL-3.0 text
- `CLAUDE.md` — project instructions (stack, commands, deploy target)
- `README.md` — purpose, how to run, deploy info
- `.github/workflows/lint-and-test.yml` — PR checks (lint, test, typecheck)
- `.github/workflows/release.yml` — push-to-main: install/test + release-please
- `.github/workflows/publish.yml` — on release published: build + deploy to GitHub Pages (peaceiris/actions-gh-pages, per `reference/cicd.md`)
- `.github/dependabot.yml` — npm weekly updates

**App source (`repos/homepage/src/`):**
- `main.tsx`, `App.tsx` — entry + app shell
- `pages/Home.tsx` — project directory listing
- `components/ProjectCard.tsx` — per-project card (name, description, link)
- `data/projects.ts` — hard-coded list of snailhat projects (name, description, repo URL, deploy URL) — e.g. hate-highlighter, diving, movies
- `theme.ts` — MUI theme (primary colour, typography)
- `vite-env.d.ts`

**Public assets (`repos/homepage/public/`):**
- `manifest.json` — PWA manifest (name/short_name/start_url/display/background_color/theme_color/icons 192/512)
- favicon/icon assets
- (No `CNAME` yet — custom domain `snailhat.com` is wired later by the user)

### Reuse

No existing homepage project exists locally or in the snailhat org to reuse. Follow the patterns from `reference/web-ui.md` (MUI, responsive mobile/desktop, PWA) and `reference/cicd.md` (release-please, GitHub Pages publish job, Dependabot). Use the `reference/cicd.md` §2 GitHub Pages publish pipeline (peaceiris/actions-gh-pages) for deployment.

### Verification

1. `bun install` — install succeeds from scratch
2. `bun run dev` — dev server starts (Vite)
3. `bun run lint` — eslint passes
4. `bun run test` — vitest passes
5. `bun run typecheck` — `tsc --noEmit` passes
6. `bun run build` — `vite build` produces `dist/`
7. Confirm `manifest.json` validates and app loads as PWA (service worker registers)
8. Confirm CI workflows parse correctly (no syntax errors)

## Confirmed decisions

- **Repo name**: `homepage` — `repos/homepage` → GitHub org `snailhat/homepage` (workspace convention; name dropped prefix per CLAUDE.md)
- **Deploy target**: GitHub Pages (user preference; custom domain `snailhat.com` will be wired later)
- **Project list**: Hard-coded in `data/projects.ts` — simple list editable by hand as new snailhat projects are added; no dynamic GitHub API fetch at build time
- **Custom domain**: Wire later — no `CNAME` in repo yet; user will configure `snailhat.com` on Firebase/GitHub Pages after deployment
- **Repo visibility**: public (consistent with all existing snailhat repos)

## Next step

Once approved, scaffold `repos/homepage/` with the files above, init git, commit, and create the `snailhat/homepage` repo on GitHub.
