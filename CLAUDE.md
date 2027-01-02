@AGENTS.md

# Project

Bilingual personal mentoring website for Erez Yakoel.

- Hebrew is the default language (RTL); English is second (LTR).
- Static site built with Astro and TypeScript.
- The owner is learning AI-assisted development: briefly explain what you do and why.

## Commands

- `npm run dev`: start the dev server (as an agent, use `npm run dev -- --background`)
- `npm run build`: run `astro check` (type errors fail the build, including a text missing in one language), then build the static site into `dist/`
- `npm run preview`: serve the built site locally
- `npm run format`: format the whole repo with Prettier; `npm run format:check` only reports
- `npm run lint`: check the code with ESLint (recommended rules only)
- `npx wrangler deploy --dry-run`: check the Cloudflare config against the built site, without logging in or uploading. Run it after changing `wrangler.jsonc` or updating wrangler
- `npm run test:e2e`: build the site, serve it on port 4322 and run the Playwright tests against it. Needs `npx playwright install --only-shell chromium` once, and again after a Playwright update
- `LIVE_URL=https://... npm run test:live`: quick checks against the live site at that address; not part of the checks before a push

## Structure

This is what exists now; it will grow.

- `src/pages/`: pages, where each file becomes a route. `index.astro` only redirects `/` to the saved language, or to Hebrew
- `src/pages/[locale]/`: the real pages; each file builds both `/he/...` and `/en/...`. `index.astro` is Home, `about.astro` is About, `mentoring.astro` is Mentoring, `testimonials.astro` is Testimonials, `blog/index.astro` is the blog list and `blog/[slug].astro` is one post
- `src/i18n/`: all visible text (`he.ts`, `en.ts`) and language helpers. `he.ts` defines the type that `en.ts` must match. `testimonials.ts` holds the testimonials, each with its role (always in English) and its quote in both languages. `categories.ts` lists the blog categories and their icons (names are in `he.ts`/`en.ts`); `blog.ts` reads the posts
- `src/layouts/`: page layouts; `BaseLayout.astro` sets `lang`, `dir`, the title and the font, and includes the header (navigation and language switch) and the footer. When a page is added, add it to `links` there
- `src/components/`: reusable components. `Placeholder.astro` marks content a later phase will add; `ButtonLink.astro` is disabled until it gets a `page`, so add `page` when the target page is built; `Icon.astro` draws a decorative icon. `Portrait.astro`, `PointList.astro` (with icons, or numbered steps), `TrackSummary.astro`, `TestimonialCard.astro`, `PostCard.astro`, `PostImage.astro`, `AllPostsLink.astro` and `CtaPanel.astro` are shared between pages
- `src/styles/global.css`: the design settings (colors, sizes, spacing) as CSS variables, and the base styles. Change the look here, and use the variables in components
- `src/icons/`: the Lucide icons as inline SVG shapes, with their license. Add icons here, not as a dependency
- `src/assets/`: images that Astro optimizes, and the self-hosted Assistant font with its license (set up in `astro.config.mjs`). Strip all metadata from a photo before adding it
- `tests/e2e/`: Playwright end-to-end tests; the settings are in `playwright.config.ts`. `posts.ts` reads the blog posts' front matter, so the tests don't depend on how many posts there are
- `tests/live/`: a few quick checks of the live site; the settings are in `playwright.live.config.ts`. CI on PRs doesn't run them
- `src/content/blog/`: the blog posts, one Markdown file per post per language (`he/<slug>.md`, `en/<slug>.md`, same slug in both) and their images in `images/`. `src/content.config.ts` defines the front matter: title, summary, category, date, LinkedIn link, optional image with its `imageAlt`, `translated`, optional `hidden`. A post without an image shows a plum card with its category
- `src/markdown/`: the Markdown setup used by `astro.config.mjs`. `external-links.ts` makes links in posts that leave the site open in a new tab
- `public/`: static files served as they are (favicons), and `_headers`, which Cloudflare reads: it sends `X-Robots-Tag: noindex` only on `workers.dev` addresses
- `wrangler.jsonc`: the Cloudflare Workers config. It serves `dist/` as static assets, with no Astro adapter and no Worker code. Cloudflare builds and deploys from GitHub; never log in, deploy, or add tokens or account IDs to the repo
- `.claude/hooks/`: scripts that `.claude/settings.json` runs around every Claude edit: `block-env.js` blocks `.env` and `.dev.vars` files (except `.env.example` and `.dev.vars.example`), `format.js` runs the installed Prettier on the edited file
- `.claude/skills/add-page/`: the procedure for adding a page in both languages. Follow it for every new page except the 404 page, which Astro needs as one file outside `[locale]/`, and update it when the procedure changes
- `.github/workflows/ci.yml`: CI; on every PR and push to `main` it runs `npm ci`, `format:check`, `lint`, `build` and `test:e2e`, and uploads the Playwright report and traces only if a test fails. Pin every action to a full commit SHA, with the version in a comment
- `.github/workflows/live-check.yml`: runs `test:live` after each deploy of `main`, once a day and by hand. `.github/scripts/wait-for-deploy.sh` first waits for Cloudflare's check on the commit. The address is the GitHub repository variable `LIVE_URL`
- `.github/dependabot.yml`: weekly update PRs for npm packages and GitHub Actions
- `.nvmrc`: the Node version, used by nvm, by CI and by Cloudflare's build

## Way of working

- For any feature or multi-file change: read the relevant requirements, propose a short plan, and wait for the owner's OK before writing code.
- Keep changes small: one branch and one PR per logical change.
- The backlog is in GitHub Issues. Reference the issue in the PR (`Closes #N`).
- Work only on the issue you were given. Don't build ahead into other features, even if the requirements mention them.
- `docs/requirements.md` describes the full first release. The site is built in phases (GitHub milestones), so build only what the current issue asks. Where a page needs something from a later phase, leave a placeholder and say so.
- If you notice something else that's needed, don't do it: suggest a new issue instead.
- Before opening any PR, check `README.md`, `CLAUDE.md`, `docs/requirements.md` and `docs/tech-guidelines.md` for lines the change makes outdated, and fix them in the same PR. Add a "Docs" line to the PR description: what was updated, or "no docs affected".

## Git rules

- Never commit or push to `main` (it is protected).
- Branch names start with `feat/`, `fix/`, `chore/` or `docs/`.
- Commit messages follow Conventional Commits, e.g. `docs: add CLAUDE.md`.
- Before pushing, run only `npm run format:check`, `npm run lint` and the tests for what you're building, e.g. `npm run test:e2e -- about`. For changes only to `README.md`, `CLAUDE.md` or `docs/`, run only `npm run format:check`. Never run the full test set locally: CI does that on every PR.
- Open the PR with `gh pr create`, with a What / Why / How checked / Docs description.
- After opening the PR, wait for CI with `gh pr checks --watch`. If it's red, fix it and push again. Say the PR is ready only when CI is green.
- Never merge PRs.

## Code conventions

- TypeScript in strict mode; no `any` without a reason.
- Never hard-code visible text in components. All text lives in `src/i18n/he.ts` and `src/i18n/en.ts`, except the testimonials, which are in `src/i18n/testimonials.ts`, and the blog posts, which are in `src/content/blog/`.
- Use CSS logical properties (`margin-inline-start`, not `margin-left`) so RTL and LTR both work.
- Ask before adding any dependency.

## Testing

- End-to-end tests use Playwright, in Chromium only for now, and run against the built site.
- Read expected texts from `src/i18n/`; never copy strings into a test.
- When a change affects what a visitor sees or does, update or add tests in the same PR.
- Unit tests (Vitest) come later, when there is real logic to test. Don't add other test tooling without asking.

## Security

- The repo is public. Never commit secrets, `.env` or `.dev.vars` files, or personal data such as contact-form leads.
- `.env` and `.dev.vars` files hold test values only; the owner enters real keys in the Cloudflare dashboard. Permission rules in `.claude/settings.json` stop Claude from reading or editing these files. Don't work around them.
- Don't change git config.

## Docs

Requirements live in `docs/requirements.md`. Read the relevant part before planning any feature.

`docs/tech-guidelines.md` is the human guide to the stack and Git workflow.
