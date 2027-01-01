---
name: add-page
description: Add a new page to the site in Hebrew and English - texts, page file, header link, tests and checks. Use when an issue or the owner asks for a new page, such as Contact, Testimonials or the privacy policy. Not for the 404 page, for single blog posts, or for changing the content of an existing page.
---

# Add a bilingual page

Builds one page at `/he/<page>/` and `/en/<page>/`. The rules in `CLAUDE.md` apply throughout; this is the order of work.

Before writing anything, read the newest similar page and its test, and follow their pattern. Good examples:

- `src/pages/[locale]/mentoring.astro` and `tests/e2e/mentoring.spec.ts`
- `src/pages/[locale]/about.astro` and `tests/e2e/about.spec.ts`

## 1. Prepare and plan

1. Read the issue, the page's row and FRs in `docs/requirements.md`, and the approved texts file.
2. Texts come only from the owner. If the file, a language or a single text (including labels and alt text) is missing, ask. Never write or translate a text yourself. If something in the file looks wrong, ask; don't correct it.
3. Show a short plan and wait for the owner's OK. Include:
   - the page's path and its header label in both languages. If it stays out of the header, where visitors reach it from, e.g. a footer link
   - how the header will look on a phone: at 360 px, the links may take two rows, which the owner approved. A third row needs a new OK
   - its sections, and which shared components each one uses
   - what gets a placeholder because it belongs to a later phase
   - every question about the texts
4. Branch from an up-to-date `main`: `feat/<page>-page`. Take "before" screenshots of the existing pages for step 6.

## 2. Texts

1. Add a `<page>` section to `src/i18n/he.ts`, and the same shape to `en.ts`. Copy the texts word for word.
2. Give every list a fixed length with `satisfies [Point, Point, Point]`, so an item missing in one language fails the build. Where the length can't be fixed, add a test that compares the two languages.
3. Reuse a text that already exists (`nav`, `buttons`, `home.cta`) instead of adding it again.

## 3. Page

1. Create `src/pages/[locale]/<page>.astro` with `getStaticPaths = getLocalePaths` and `BaseLayout`.
2. Use one `h1`, then `h2` and `h3` without skipping a level.
3. Build from what exists: the components in `src/components/`, and `.wrap`, `.space`, `.space-tight` and `.lead` from `src/styles/global.css`. Inner pages use the closer `.space-tight`. End with `CtaPanel`, unless the plan says otherwise.
4. The space between the opening's heading and its intro is set in each page's own styles (`.opening` in `mentoring.astro`), so without it they touch.
5. When a second page needs part of an existing page, move that part to a shared component. Don't copy it.
6. In styles, use the variables from `global.css` and logical properties only (`margin-inline-start`, not `margin-left`).

## 4. Links

1. Add the page to `links` in `src/layouts/BaseLayout.astro`, if the plan puts it in the header. Otherwise add the link the plan names. Every page needs at least one link to it.
2. Find the buttons that were waiting for this page: `grep -rn "<ButtonLink" -A5 src`. Give each one `page="<page>"`.

## 5. Tests

1. Add `tests/e2e/<page>.spec.ts`, run for every locale, with texts read from `src/i18n/`. Cover:
   - the title and every text on the page
   - lists in the right order
   - the language switch staying on this page
   - the link that leads to this page, if it isn't in the header
   - no sideways scrolling at 360 px
2. Update the tests that the new page changes:
   - a new header link: in `about.spec.ts`, the list of links and the clicks that follow it; in `mentoring.spec.ts`, the test that the links fit on two rows. If they no longer do, change that test only after the owner approved the new header
   - a button that now works: the lists of disabled buttons in every spec, and a new Home test that the button opens the page

## 6. Check

1. Compare every text in `he.ts` and `en.ts` with the texts file, using a script outside the repo. Report every difference.
2. Look at screenshots of the page in both languages at 360, 768 and 1280 px. Read the Hebrew closely for the problems listed below.
3. Compare the existing pages with their "before" screenshots. Only the planned changes, such as the new header link, may differ.
4. Ask the owner to look at the page in the browser and send design comments. Fix them before the PR.
5. When the owner is unsure about a layout, show 2 to 3 options as screenshots and let them pick.
6. Update `CLAUDE.md`: the page, and any new shared component.
7. Run `format:check`, `lint` and the tests for the new page and for the specs you changed, then commit on the branch. Commit before the review, because it can miss new files that Git doesn't track yet.
8. Run `/code-review`. Fix real problems, run the checks again and commit.

## 7. Finish

Push and open the PR with "Closes #N", as `CLAUDE.md` describes. In the PR and to the owner, name every text that differs from the texts file, every placeholder, and anything left for a separate issue.

## Known problems

- **Mixed Hebrew and English in the wrong order.** Wrap years and company names in `<bdi>`, so they don't swap places. Don't wrap a text that mixes both languages: `<bdi>` takes its direction from the first letter, so "BSc בהנדסת מחשבים" comes out reversed.
- **A word split at its hyphen.** "AI-SDLC" broke across two lines and read wrong in Hebrew. `about.astro` keeps such words together with `splitHyphenated`.
- **The header on phones.** Every new link takes room. Check at 360 px in both languages that no link is off the screen, also with the text at 200%. If the links need a second row, show the owner; don't shrink the text.
- **Labels beside values.** Their room depends on the card, not the screen. `mentoring.astro` uses a container query for this.
