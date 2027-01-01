# Coaching site requirements (v0.5)

_As of 2026-12-21. Requirements only: tech choices come in a separate discussion._

## Purpose and goals

The site gives Erez, a mentor for R&D and other managers, a credible bilingual home that turns visitors into intro calls. It builds on four inputs: the Base44 prototype ([erez-growth-path.base44.app](https://erez-growth-path.base44.app/)) for structure and copy, Erez's Website Build and Maintenance Brief, the design references below, and Erez's review comments.

1. **Build trust.** Visitors understand who Erez is, how the mentoring helps, and see proof from past clients.
2. **Generate leads.** A visitor can ask for a 30-minute intro call in under a minute; Erez follows up personally.
3. **Track contacts.** Every inquiry reaches Erez and is kept where Erez can review it later.
4. **Keep the blog alive from LinkedIn.** Posts Erez publishes on LinkedIn reach the site, in both languages, without retyping.
5. **Stay cheap, easy to run and independent.** Costs stay near the domain fee, and Erez owns the code, content and domain.
6. **Give Erez direct control of the design.** Small visual changes are made by hand, not described in words.
7. **Serve as a learning project.** It is built with an AI-assisted workflow (requirements, spec, plan, small reviewed changes) using Claude Code and GitHub.

Success: the site is live on its own domain, both languages are complete, the existing posts are carried over, and a real inquiry arrives and is recorded.

## Audience

Erez works with anyone who manages people or processes, team leads and up by preference, and sometimes tech leads. The background behind it: 25 years leading development organizations of up to 200 people (RSA, Cellebrite, Fullpath) and a Kellogg MBA.

| Visitor                                                                                   | What they want                                                                | Language          |
| ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------- |
| VP R&D or development manager                                                             | A senior, independent thinking partner for people, budget and board questions | Hebrew mostly     |
| Team lead, or developer or tech lead moving into management                               | Help with the first 90 days and with managing people for the first time       | Hebrew mostly     |
| Other managers: product managers, directors and VPs; support and customer-success leaders | Help leading people and processes                                             | Hebrew mostly     |
| Company buyer (CEO, HR, VP) for a management team                                         | A workshop or mentoring for their managers; credentials and proof             | Hebrew or English |
| LinkedIn follower or referral                                                             | More posts, a credibility check, a way to get in touch                        | Either            |
| Erez as site owner                                                                        | Edit text, publish posts and testimonials, adjust the design, see leads       | Both              |

## Pages and content

The first release has six page types, each in Hebrew and English. The services wording gets its own careful review before launch.

| Page         | Purpose                                  | Main content                                                                                                                                                                                                         |
| ------------ | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home         | First impression and one clear next step | Promise line, short intro with photo, approach (3 points), the four tracks, short About, the best three or four testimonials, latest posts, intro-call button                                                        |
| About        | Personal trust                           | Path from developer to VP R&D, companies, MBA, mentoring experience, why mentoring, photo                                                                                                                            |
| Mentoring    | What is offered                          | Four tracks, each with who it is for and what the work looks like: personal mentoring, the move into management (first 90 days), thinking partner for VPs, workshops for management teams. No prices in this version |
| Testimonials | Social proof                             | All testimonials, each with quote and role                                                                                                                                                                           |
| Blog         | Expertise in Erez's LinkedIn voice       | Post list and single post page with image                                                                                                                                                                            |
| Contact      | Capture the lead                         | Contact form, WhatsApp link, email and LinkedIn links                                                                                                                                                                |

Every page also shares a header and footer with the language switch; the site has a privacy policy page and a 404 page.

## Design direction

The look follows two references Erez picked. The Base44 prototype supplies structure and copy, not its look (indigo background, lime buttons).

| Reference                                                      | What to take from it                                                                                                                   |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| [Danna Rachlin](https://www.dannarachlin.com/) (main)          | Light, warm feel; one gold accent; large personal photos; rounded buttons; WhatsApp as a quick contact; Hebrew right-to-left done well |
| [Tony Arad Felik](https://tonyaradfelik.com/) (second)         | Same niche (former R&D Director mentoring tech managers); navy and gold palette; clear service blocks; credentials up front            |
| [Ofer Reshef](https://www.resheftraining.com/) (acceptable)    | Hebrew site with a blog and an English version                                                                                         |
| [Liron Porat](https://lironporat.co.il/) (content, not design) | The richness of content to grow toward in 1 to 2 years: lectures, workshops, courses, reviews                                          |

Chosen in the design step (#37): "Plum and gold", with plum tones taken from the portrait, one gold accent, a white background, soft rounded cards and the Assistant font in both languages. The exact values are in `src/styles/global.css`.

## Functional requirements

**Languages**

- **FR-1** Every page exists in Hebrew and English with matching content. Hebrew renders right-to-left and English left-to-right, including forms, lists and navigation.
- **FR-2** Hebrew is the default for first-time visitors.
- **FR-3** The language switch on every page opens the same page in the other language. The chosen language stays for the following pages and is remembered on the next visit.
- **FR-4** Each language has its own URL (for example `/he/...` and `/en/...`) so both can be shared and indexed.

**Content editing**

- **FR-5** All visible text, including buttons, menus and form labels, lives in content files separate from layout code, with one source of truth for each text.
- **FR-6** Erez changes text or design by editing a file, by hand or by asking Claude Code. Each change is checked for errors and can be previewed privately, in both languages and on mobile, before it goes live. Publishing needs no manual deploy steps.
- **FR-7** A testimonial is one entry with the quote in both languages and the role, which stays in English. No names, initials or company names are shown, and any edit to the wording is light and keeps the original meaning.

**Blog and LinkedIn**

- **FR-8** The existing posts on the Base44 site (about 30, August to December 2026) are moved over once, with text, date and category, in both languages. All their images are copied into the new site.
- **FR-9** New posts come from LinkedIn. Erez lists the post URLs in a settings file and starts one short step: one command, or a one-line request to Claude Code, with no back-and-forth. The step reads the post's text and image and fills in the title, summary, category and the other language. The title is often inside the image, so it comes from the image, the post text, or Erez.
- **FR-10** An imported post goes live only after Erez approves it, and the site then rebuilds. A post can be edited, re-categorized or hidden on the site without changing it on LinkedIn.
- **FR-11** When a post is imported again, Erez is asked whether to keep the old or the new version.
- **FR-12** The blog lists posts newest first, with reading time and a category filter. Categories come from a list Erez can add to.

**Design control**

- **FR-13** Colors, fonts, spacing and similar settings are kept in one place Erez can change directly.
- **FR-14** Erez can make small layout changes (move or align a block, adjust a size) by hand or in a visual design tool, without describing them in words.

**Contact and leads**

- **FR-15** The contact form asks for name, email and mobile (WhatsApp) number, all required. The message is optional and starts with a default text along the lines of "Reach out and I will get back to you". Preferred language defaults to Hebrew, with English as the other choice.
- **FR-16** The form says clearly that sending it means Erez will get back to the visitor. One optional box lets the visitor agree to future contact from Erez, never from a third party.
- **FR-17** Each lead is emailed to Erez with all its details.
- **FR-18** Each lead is also saved in a private store (a spreadsheet, database or file) that Erez can easily view and edit. It is not in GitHub and not open to the public.
- **FR-19** The visitor sees a confirmation in their language after sending.
- **FR-20** The form blocks spam without making real visitors solve puzzles, and rejects harmful input such as injected code.
- **FR-21** A WhatsApp link sits beside the form. No meeting is booked online in this version.

**Statistics**

- **FR-22** Simple visit statistics (page views, top pages, referrers) are available to Erez, without cookie banners.

## Non-functional requirements

- **NFR-1 Cost.** Hosting, forms and storage stay on free tiers. The only fixed cost is the domain (roughly $10 to $20 a year), with no recurring platform subscription.
- **NFR-2 Performance.** Every page loads in under 1.5 seconds.
- **NFR-3 Availability.** The site is up at least 99% of the time each month.
- **NFR-4 Mobile first.** Every page works on screens from 360 px wide upward.
- **NFR-5 Accessibility.** Pages meet WCAG 2.1 AA basics: contrast, keyboard use, alt text, form labels.
- **NFR-6 Security.** No user accounts on the public site, secrets never in the repository, and dependencies kept up to date. Form protection is FR-20.
- **NFR-7 Privacy.** Visitors' personal details are protected, seen only by Erez, and used only as the visitor agreed. A privacy notice explains this, following Israeli privacy law and GDPR basics.
- **NFR-8 Backup.** Leads are backed up by more than the email copies. How is an implementation item for the tech discussion.
- **NFR-9 Reliability.** A broken change can be rolled back to the previous version in minutes.
- **NFR-10 Maintainability.** Every change goes through Git and GitHub, small and reviewed. The site has few dependencies, and the repository has a README and a CLAUDE.md covering setup, editing and deployment.
- **NFR-11 SEO and sharing.** Every page has a title, description and social preview image, correct language and direction tags, and links between its two language versions. The site has a sitemap.
- **NFR-12 Independence.** Erez owns the code, content, history and domain, and the site can move to another host without a rewrite. The live site needs no AI tool to run; AI is used only in the post import step (FR-9).
- **NFR-13 Room to grow.** The structure allows the growth listed under Later without a rebuild. Nothing for it is built now.
- **NFR-14 Rollout.** The first release is built and tested on Erez's local machine and on a free Cloudflare test address that search engines don't index. At the public launch, the site is connected to its domain, erezyakoel.com.

## Next version

These come after the first release.

- **NV-1** Online scheduling of the intro call, through Calendly or a similar service.
- **NV-2** Free-text search across the blog.
- **NV-3** An AI assistant that answers questions from the blog posts, possibly also drawing on private mentoring-session summaries (not decided).
- **NV-4** Prices on the Mentoring page, as an option.
- **NV-5** A newsletter sign-up.
- **NV-6** A small private page where Erez pastes LinkedIn post URLs and starts the import.
- **NV-7** A daily automatic check for new LinkedIn posts (Erez posts 2 to 3 times a week).
- **NV-8** Comments on blog posts.

## Later (1 to 2 years)

Lectures, workshops, courses, more reviews and hundreds of posts, toward the content richness of the Liron Porat site. Nothing for this is built now (see NFR-13).

## Out of scope

- Payments and client login areas
- A general online editor or CMS
- Languages other than Hebrew and English
- Keeping Base44 as the live platform

## Next step

No open questions remain. Tech decisions to make next, one at a time, each with alternatives first:

- [x] Choose how LinkedIn posts are imported (FR-9 to FR-11): Erez adds new posts to his Google Sheet; Claude drafts the title, summary, category and translation, and fetches the image (#11, #52)
- [ ] Choose where leads are stored and how they are backed up (FR-18, NFR-8)
- [ ] Choose the design tool: Claude Design is Erez's first thought, other options are open (FR-6, FR-13, FR-14)
- [x] Choose hosting and the domain (NFR-1 to NFR-3, NFR-14): Cloudflare Workers with static assets, on the free plan. The domain is erezyakoel.com, bought at Cloudflare and connected only at launch (#14)
