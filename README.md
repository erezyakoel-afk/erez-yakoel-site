# Erez Yakoel's mentoring website

A personal website for Erez Yakoel, who mentors managers. It is in Hebrew (the default, right-to-left) and English, with pages about Erez and the mentoring, testimonials and a blog.

It is a static site built with [Astro](https://astro.build) and TypeScript, and hosted on Cloudflare.

**Live site:** <https://erez-yakoel-site.erez-yakoel.workers.dev>. This is the test address; it changes to erezyakoel.com at launch.

## Setup

You need [nvm](https://github.com/nvm-sh/nvm), which installs the right version of Node.

```sh
nvm install
npm install
npx playwright install --only-shell chromium
npm run dev
```

- `nvm install` reads the Node version from `.nvmrc`. In a new terminal, run `nvm use`.
- The Playwright command downloads the browser for the tests. Run it again after a Playwright update.
- `npm run dev` shows the site at <http://localhost:4321>.

## Main commands

| Command            | What it does                                             |
| ------------------ | -------------------------------------------------------- |
| `npm run dev`      | Starts the development server                            |
| `npm run build`    | Checks types and missing texts, then builds into `dist/` |
| `npm run preview`  | Serves the built site locally                            |
| `npm run format`   | Formats all files                                        |
| `npm run lint`     | Finds likely mistakes in the code                        |
| `npm run test:e2e` | Builds the site and runs the end-to-end tests against it |

## How a change goes live

1. Every change starts from a GitHub issue, on its own branch.
2. A pull request runs the checks (CI), and Cloudflare builds a preview of the branch.
3. When the checks pass, Erez reviews the pull request and merges it into `main`.
4. Cloudflare builds and deploys `main`. There are no manual steps.
5. An automatic check opens the live site and reports by email if something is broken.

## More

- [Tech guidelines](docs/tech-guidelines.md): the stack, the Git workflow, tests, hosting and working with Claude Code
- [Requirements](docs/requirements.md): what the first release includes
- [CLAUDE.md](CLAUDE.md): the project structure and the rules Claude Code follows
