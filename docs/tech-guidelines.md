# Tech guidelines

How this project is built and how to work on it, for a human reader.
Claude Code's own rules are in `CLAUDE.md`. The requirements are in `docs/requirements.md`.

## Stack

- **Astro** (static site), **TypeScript** in strict mode, Node 26 (via nvm; the version is in `.nvmrc`), npm.
- Hebrew (default, right-to-left) and English: URLs `/he/...` and `/en/...`; `/` redirects to the saved language, or Hebrew.
- All visible text is in `src/i18n/he.ts` and `src/i18n/en.ts`, except the testimonials, which are in `src/i18n/testimonials.ts`, and the blog posts, which are Markdown files in `src/content/blog/` (one per post per language). A text missing in one language fails the build.

## Where things live

| What                                                 | Where                                           |
| ---------------------------------------------------- | ----------------------------------------------- |
| Code and docs                                        | GitHub repo `erez-yakoel-site` (public)         |
| Backlog                                              | GitHub Issues                                   |
| Phases                                               | GitHub Milestones ("Phase 1: Home page" and on) |
| Built site (`dist/`)                                 | Never in Git; Cloudflare builds it from `main`  |
| Secrets, `.env` and `.dev.vars` files, contact leads | Never in Git                                    |

## The change cycle (one issue, one branch, one PR)

| #   | Step                                           | Command or place                                                           |
| --- | ---------------------------------------------- | -------------------------------------------------------------------------- |
| 1   | Start from an up-to-date main                  | `git switch main`, then `git pull --prune`                                 |
| 2   | Install tools if `package.json` changed        | `npm install`                                                              |
| 3   | Start Claude Code fresh                        | `claude`, or `/clear` in an open session                                   |
| 4   | Give it one issue                              | "Work on issue #N ..."                                                     |
| 5   | Review its plan; say OK or correct it          | Claude Code                                                                |
| 6   | It creates a branch                            | `feat/...`, `fix/...`, `chore/...` or `docs/...`                           |
| 7   | It changes the files; review the diff          | Claude Code, VS Code                                                       |
| 8   | It checks formatting, lint and related tests   | `npm run format:check`, `npm run lint`, `npm run test:e2e -- <page>`       |
| 9   | It commits                                     | Conventional Commits, e.g. `feat: add language switch`                     |
| 10  | It pushes the branch                           | `git push -u origin <branch>`                                              |
| 11  | It opens the PR and waits until CI is green    | `gh pr create` with "Closes #N", `gh pr checks --watch`                    |
| 12  | Review the PR on GitHub; comment if needed     | PR page, Files changed                                                     |
| 13  | Fixes go as new commits on the same branch     | Claude Code                                                                |
| 14  | CI is green and all conversations are resolved | PR page                                                                    |
| 15  | Merge                                          | **Squash and merge** (only Erez merges)                                    |
| 16  | GitHub closes the issue and deletes the branch | automatic                                                                  |
| 17  | Back to main and update                        | `git switch main`, then `git pull --prune`                                 |
| 18  | Delete the local branch                        | `git branch -D <branch>` (capital D, because squash gives a new commit ID) |

In step 8, changes only to `README.md`, `CLAUDE.md` or `docs/` need only the format check. The full test set runs only in CI.

A "Decide:" issue with no code is closed with `gh issue close N --comment "Decided: ..."`.

## Undo: which command when

| Situation                     | Command                                                  | Reaches GitHub?  |
| ----------------------------- | -------------------------------------------------------- | ---------------- |
| Edited a file, not added      | `git restore <file>` (edit is lost for good)             | No               |
| Added (staged), not committed | `git restore --staged <file>`, then `git restore <file>` | No               |
| Committed, not pushed         | `git reset --soft HEAD~1` (keeps the change staged)      | No               |
| Committed and pushed          | `git revert HEAD` (new commit that undoes it), then push | At the next push |
| A merged PR broke something   | **Revert** button on the PR page, then merge that new PR | Yes, as a new PR |

Rule of thumb: before pushing, rewrite freely. After pushing, only add new commits.
Only `git push` sends to GitHub; `git pull` and `git fetch` bring from it. Everything else is local.

## npm commands

| Command                | What it does                                                                            |
| ---------------------- | --------------------------------------------------------------------------------------- |
| `npm install`          | Downloads the tools listed in `package.json` / `package-lock.json` into `node_modules/` |
| `npm run dev`          | Live development server; pages are built when opened                                    |
| `npm run build`        | `astro check` (type errors, missing texts), then builds the site into `dist/`           |
| `npm run preview`      | Serves `dist/` locally, as a host would                                                 |
| `npm run format`       | Formats the whole repo with Prettier                                                    |
| `npm run format:check` | Reports files that are not formatted, without changing them                             |
| `npm run lint`         | Finds likely mistakes in the code with ESLint                                           |
| `npm run test:e2e`     | Builds the site and runs the end-to-end tests against it                                |
| `npm run test:live`    | Quick checks of the live site; needs `LIVE_URL`                                         |

Don't run `npm audit fix --force`: it can downgrade Astro. Updates come as Dependabot PRs.

## Formatting and linting

- **Prettier** decides how code looks (spaces, quotes, line breaks), with its default style. Config: `.prettierrc.json`; skipped files: `.prettierignore`.
- **ESLint** looks for likely mistakes, with the recommended rules only. Config: `eslint.config.js`.
- Each has its Astro plugin, so `.astro` files are covered. Prettier and its plugin are pinned to exact versions, because a new version can change the formatting.

## Tests

End-to-end tests open the built site in a real browser and check it as a visitor would. They use **Playwright**, in Chromium only for now. Tests are in `tests/e2e/`; the config is `playwright.config.ts`.

- Once, and again after a Playwright update, download the browser: `npx playwright install --only-shell chromium`.
- `npm run test:e2e` builds the site, serves it on port 4322 and runs the tests. A running dev server doesn't matter.
- Expected texts come from `he.ts` and `en.ts`, so editing a text doesn't break a test.
- After a failure, `npx playwright show-report` opens the report, with a trace (a step-by-step recording) and a video of each failed test.
- Playwright is pinned to an exact version, because each version needs its own browser build.

Unit tests with Vitest come later, when the site has real logic to test.

## CI and Dependabot

**CI** (`.github/workflows/ci.yml`) runs on GitHub for every PR and every push to `main`. On a clean machine, with the Node version from `.nvmrc`, its `check` job runs:

1. `npm ci`: installs exactly what `package-lock.json` lists
2. `npm run format:check`
3. `npm run lint`
4. `npm run build`
5. `npx playwright install ...`: downloads only Chromium
6. `npm run test:e2e`

If a step fails, the PR shows a red `check`; open its details to see the error. If a test failed, the run's Summary page also has a `playwright-report` file with the report and traces, kept for 7 days. Unzip it and run `npx playwright show-report <unzipped folder>/playwright-report`.

A PR can't be merged until `check` passes. This is set in the repo's Settings, Rules, `protect-main`.

For security, CI has read-only access and no secrets, and every action is pinned to a full commit SHA, because a tag can be moved to other code.

**Dependabot** (`.github/dependabot.yml`) checks weekly for new versions of npm packages and GitHub Actions, and opens PRs. Small npm updates come together in one PR; each major version gets its own. Review and merge them like any other PR. If a Prettier update fails `format:check`, run `npm run format` on that branch.

## Hosting

The site is hosted on **Cloudflare Workers** with static assets, on the free plan: Cloudflare only serves the files in `dist/`, and no code of ours runs there. Workers was chosen over Cloudflare Pages because new development goes there, and it can also run the contact form code later.

- **Config:** `wrangler.jsonc` has the Worker's name and the folder to serve. **Wrangler** is Cloudflare's command-line tool. It is pinned to an exact version, and Cloudflare's build uses that version.
- **Deploys:** every merge to `main` is built and deployed by Cloudflare. No manual steps.
- **Previews:** preview builds are on, so every other branch gets its own address. These addresses are public: anyone with the link can open them.
- **Test address:** until launch the site is at <https://erez-yakoel-site.erez-yakoel.workers.dev>. It is public too, but `public/_headers` sends `X-Robots-Tag: noindex` there, so search engines don't list it. The rule matches only `workers.dev` addresses, so erezyakoel.com is not affected.
- **Node version:** Cloudflare reads it from `.nvmrc`, like CI.
- **Check without deploying:** `npm run build`, then `npx wrangler deploy --dry-run`. It needs no login and uploads nothing.

The repo is connected in the Cloudflare dashboard, with these settings:

| Setting           | Value                                             |
| ----------------- | ------------------------------------------------- |
| Worker name       | `erez-yakoel-site` (the same as `wrangler.jsonc`) |
| Production branch | `main`                                            |
| Build command     | `npm run build`                                   |
| Deploy command    | `npx wrangler deploy` (the default)               |

Tokens and account IDs stay in Cloudflare, never in the repo.

## Live site check

The **Live site check** workflow (`.github/workflows/live-check.yml`) opens the live site in a browser: the main pages in both languages, one blog post, and the `/` redirect. The expected headings come from the site's own text files.

- **When:** after every merge to `main`, once a day, and by hand.
- **After a merge:** it first waits for Cloudflare's check on that commit, "Workers Builds: erez-yakoel-site", so it doesn't check the old version. If Cloudflare's build fails, this workflow fails too. If a newer commit is already on `main`, it stops, and the newer run does the check.
- **Alert:** GitHub's failure email. A failed check is tried again after a minute, and only a second failure sends an email. Keep email on for Actions in GitHub Settings, Notifications.
- **Address:** the `LIVE_URL` variable in the repo's Settings, Secrets and variables, Actions, Variables. At launch, change it to `https://erezyakoel.com`.
- **Test the alert:** Actions, Live site check, Run workflow, and enter `https://example.com` as the address. The checks fail there, and the email should arrive. The real site and the saved address don't change.
- **If GitHub pauses it:** in a public repo, scheduled workflows are turned off after 60 days without activity. Don't count on a warning: no email looks the same as a working site. After a merge, the commit on `main` should show "Live site check"; if it doesn't, open the workflow in the Actions tab and enable it.

## Working with Claude Code

- Use **auto mode** for a plan you approved, and **manual mode** for secrets, hosting or DNS, accounts and deleting history. Shift+Tab switches between them.
- One issue per session; `/clear` between issues.
- To run a command yourself inside Claude Code, start it with `!` (e.g. `!git status`). Without `!`, Claude Code treats it as a request.
- `gh` login lasts until about June 2027. If git or gh gives an authentication error, run `gh auth login`.

## Claude Code hooks

Hooks are scripts that Claude Code runs automatically. Ours are in `.claude/hooks/` and are switched on in `.claude/settings.json`.

| Hook           | When                                 | What it does                                                                       |
| -------------- | ------------------------------------ | ---------------------------------------------------------------------------------- |
| `block-env.js` | Before Claude edits or writes a file | Blocks `.env` and `.dev.vars` files, except `.env.example` and `.dev.vars.example` |
| `format.js`    | After Claude edits or writes a file  | Formats that file with the Prettier in `node_modules/`; never downloads it         |

They cover Claude's edit and write tools, not shell commands or your own edits. For your own edits, run `npm run format`.

## Secret files

`.env` and `.dev.vars` (where Cloudflare's local tools keep secrets) hold **test values only**. Enter real keys in the Cloudflare dashboard, never in these files.

- **Git** ignores both, except `.env.example` and `.dev.vars.example`, which hold no real values.
- **Claude** is denied reading and editing them by the permission rules in `.claude/settings.json`. The `block-env.js` hook also blocks edits.

This prevents accidents, but it isn't a wall. A script that opens the file itself, or a search of a whole folder such as `grep -r`, can still read it. Claude also sees the output of commands you run with `!`.

## Claude Code skills

A skill is a written procedure that Claude Code follows when a task matches it, or when you type its name. Ours are in `.claude/skills/`.

| Skill       | When                                 | What it does                                                                                                        |
| ----------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| `/add-page` | A new page, in Hebrew and in English | Goes from the approved texts file to the PR: plan, texts, page, links, tests, checks. Waits for your OK on the plan |

Example: "Work on issue #N (Contact page). The texts are in ~/Downloads/contact-texts.md." To change the procedure, edit `SKILL.md` in the skill's folder.

## Claude Code plugins

| Plugin or command                                                        | Status            | Why                                                                                                     |
| ------------------------------------------------------------------------ | ----------------- | ------------------------------------------------------------------------------------------------------- |
| security-guidance                                                        | On, project scope | Security warnings on edits, review per turn and on commit, secret scan. Public repo, contact form later |
| context7                                                                 | On                | Current library docs (Astro 7)                                                                          |
| frontend-design                                                          | On                | Design quality, for Phase 2. Must follow the design references                                          |
| playwright                                                               | Off               | Not needed: the tests use `@playwright/test`. The plugin runs an unpinned `@latest` version             |
| Built-in `/code-review`, `/simplify`, `/goal`                            | Use these         | Replace the code-review, code-simplifier and ralph-loop plugins                                         |
| typescript-lsp, learning-output-style, claude-md-management, superpowers | Not installed     | Low value here (`.astro` not covered), overlap with our process, or extra tokens                        |

Connectors (Gmail, Drive and others) are disabled in this project. Enable one only for a task that needs it.

## Safety nets

- `main` is protected: changes only through a PR, all conversations resolved, no force-push.
- Squash merge only: one commit per PR on main, easy to revert.
- Claude Code never merges.
- CI checks every PR, and a PR can't be merged until it passes.
- End-to-end tests run in CI on every PR.
