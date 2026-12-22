@AGENTS.md

# Project

Bilingual personal mentoring website for Erez Yakoel.

- Hebrew is the default language (RTL); English is second (LTR).
- Static site built with Astro and TypeScript.
- The owner is learning AI-assisted development: briefly explain what you do and why.

## Commands

- `npm run dev`: start the dev server (as an agent, use `npm run dev -- --background`)
- `npm run build`: build the static site into `dist/`
- `npm run preview`: serve the built site locally

## Structure

This is what exists now; it will grow.

- `src/pages/`: pages, where each file becomes a route
- `public/`: static files served as they are (favicons)

## Way of working

- For any feature or multi-file change: read the relevant requirements, propose a short plan, and wait for the owner's OK before writing code.
- Keep changes small: one branch and one PR per logical change.
- The backlog is in GitHub Issues. Reference the issue in the PR (`Closes #N`).

## Git rules

- Never commit or push to `main` (it is protected).
- Branch names start with `feat/`, `fix/`, `chore/` or `docs/`.
- Commit messages follow Conventional Commits, e.g. `docs: add CLAUDE.md`.
- Run `npm run build` before pushing; it must pass.
- Open the PR with `gh pr create`, with a What / Why / How checked description.
- Never merge PRs.

## Code conventions

- TypeScript in strict mode; no `any` without a reason.
- Never hard-code visible text in components. All text will live in content files (the structure comes later).
- Use CSS logical properties (`margin-inline-start`, not `margin-left`) so RTL and LTR both work.
- Ask before adding any dependency.

## Testing

There are no tests yet. Don't add test tooling without asking.

## Security

- The repo is public. Never commit secrets, `.env` files or personal data such as contact-form leads.
- Don't change git config.

## Docs

Requirements will live in `docs/requirements.md` (not added yet). Read the relevant part before planning any feature.
