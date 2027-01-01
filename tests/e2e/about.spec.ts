import { expect, test } from "@playwright/test";
import { getOtherLocale, getTexts, locales } from "../../src/i18n";

for (const locale of locales) {
  const { about, buttons, home, languageSwitch, nav } = getTexts(locale);

  test.describe(`About page in ${locale}`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(`/${locale}/about/`);
    });

    test("shows the title, the opening and the story", async ({ page }) => {
      await expect(page).toHaveTitle(buttons.aboutErez);
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: about.opening.heading,
          exact: true,
        }),
      ).toBeVisible();
      for (const text of [about.opening.subheading, ...about.story]) {
        await expect(page.getByText(text, { exact: true })).toBeVisible();
      }
    });

    test("shows how I work", async ({ page }) => {
      await expect(
        page.getByRole("heading", {
          level: 2,
          name: about.work.heading,
          exact: true,
        }),
      ).toBeVisible();
      for (const { title, body } of about.work.points) {
        await expect(
          page.getByRole("heading", { level: 3, name: title, exact: true }),
        ).toBeVisible();
        await expect(page.getByText(body, { exact: true })).toBeVisible();
      }
    });

    test("shows the career timeline in order", async ({ page }) => {
      const section = page.locator("section").filter({
        has: page.getByRole("heading", {
          level: 2,
          name: about.path.heading,
          exact: true,
        }),
      });
      const items = section.getByRole("listitem");
      await expect(items).toHaveCount(about.path.items.length);
      for (const [index, job] of about.path.items.entries()) {
        const item = items.nth(index);
        await expect(item.getByRole("heading", { level: 3 })).toHaveText(
          `${job.role} · ${job.company}`,
        );
        await expect(item.getByText(job.years, { exact: true })).toBeVisible();
        await expect(item.getByText(job.body, { exact: true })).toBeVisible();
      }
    });

    test("shows the education", async ({ page }) => {
      const section = page.locator("section").filter({
        has: page.getByRole("heading", {
          level: 2,
          name: about.education.heading,
          exact: true,
        }),
      });
      const items = section.getByRole("listitem");
      await expect(items).toHaveCount(about.education.items.length);
      for (const [index, study] of about.education.items.entries()) {
        const item = items.nth(index);
        for (const text of [study.title, study.school, study.years]) {
          await expect(item.getByText(text, { exact: true })).toBeVisible();
        }
      }
    });

    test("shows the portrait", async ({ page }) => {
      const portrait = page.getByRole("img", {
        name: home.hero.photoAlt,
        exact: true,
      });
      await expect(portrait).toBeVisible();
      // A broken image is still "visible", but has no width of its own.
      await expect
        .poll(() =>
          portrait.evaluate((img: HTMLImageElement) => img.naturalWidth),
        )
        .toBeGreaterThan(0);
    });

    test("ends with the call-to-action panel", async ({ page }) => {
      await expect(
        page.getByRole("heading", {
          level: 2,
          name: home.cta.heading,
          exact: true,
        }),
      ).toBeVisible();
      // Disabled until the Contact page exists.
      await expect(page.getByRole("link", { disabled: true })).toHaveText([
        buttons.bookCall,
      ]);
    });

    test("fits a 360 px wide screen", async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 740 });
      const width = await page.evaluate(
        () => document.documentElement.scrollWidth,
      );
      expect(width).toBe(360);
    });

    test("the language switch stays on the About page", async ({ page }) => {
      const other = getOtherLocale(locale);
      await page
        .getByRole("link", { name: languageSwitch, exact: true })
        .click();
      await expect(page).toHaveURL(new RegExp(`/${other}/about/?$`));
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: getTexts(other).about.opening.heading,
          exact: true,
        }),
      ).toBeVisible();
    });

    test("the header links to every page and marks the current one", async ({
      page,
    }) => {
      const links = page.getByRole("navigation").getByRole("link");
      const current = page.getByRole("navigation").locator("[aria-current]");
      await expect(links).toHaveText([
        nav.home,
        buttons.aboutErez,
        nav.mentoring,
        nav.testimonials,
        nav.blog,
      ]);
      await expect(current).toHaveText([buttons.aboutErez]);
      await expect(current).toHaveAttribute("aria-current", "page");

      await links.first().click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/?$`));
      await expect(current).toHaveText([nav.home]);

      await links.nth(1).click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/about/?$`));

      await links.nth(2).click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/mentoring/?$`));
      await expect(current).toHaveText([nav.mentoring]);

      await links.nth(3).click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/testimonials/?$`));
      await expect(current).toHaveText([nav.testimonials]);

      await links.last().click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/blog/?$`));
      await expect(current).toHaveText([nav.blog]);
    });

    test("the footer shows who the site belongs to", async ({ page }) => {
      await expect(page.getByRole("contentinfo")).toHaveText(
        home.hero.photoCaption,
      );
    });
  });
}
