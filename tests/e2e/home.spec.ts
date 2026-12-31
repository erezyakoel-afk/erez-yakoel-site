import { expect, test } from "@playwright/test";
import { getTexts, locales } from "../../src/i18n";
import { testimonials } from "../../src/i18n/testimonials";

for (const locale of locales) {
  const { about, buttons, home, mentoring } = getTexts(locale);

  test.describe(`Home page in ${locale}`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(`/${locale}/`);
    });

    test("shows the heading of every section", async ({ page }) => {
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: home.hero.promise,
          exact: true,
        }),
      ).toBeVisible();

      const sections = [
        home.approach,
        home.tracks,
        home.about,
        home.testimonials,
        home.blog,
        home.cta,
      ];
      for (const { heading } of sections) {
        await expect(
          page.getByRole("heading", { level: 2, name: heading, exact: true }),
        ).toBeVisible();
      }
    });

    test("shows the key numbers", async ({ page }) => {
      for (const { value, label } of home.hero.numbers) {
        await expect(
          page.getByText(`${value} ${label}`, { exact: true }),
        ).toBeVisible();
      }
    });

    for (const width of [360, 768, 1280]) {
      test(`no key number is alone on a row at ${width} px`, async ({
        page,
      }) => {
        await page.setViewportSize({ width, height: 900 });
        const itemsPerRow = new Map<number, number>();
        for (const { value, label } of home.hero.numbers) {
          const box = await page
            .getByText(`${value} ${label}`, { exact: true })
            .boundingBox();
          const top = Math.round(box?.y ?? -1);
          itemsPerRow.set(top, (itemsPerRow.get(top) ?? 0) + 1);
        }
        expect(Math.min(...itemsPerRow.values())).toBeGreaterThan(1);
      });
    }

    test("the key numbers fit their columns on a 320 px wide screen", async ({
      page,
    }) => {
      await page.setViewportSize({ width: 320, height: 740 });
      for (const { value, label } of home.hero.numbers) {
        const overflow = await page
          .getByText(`${value} ${label}`, { exact: true })
          .evaluate((item) => item.scrollWidth - item.clientWidth);
        expect(overflow).toBeLessThanOrEqual(0);
      }
    });

    test("shows the first three testimonials and links to the rest", async ({
      page,
    }) => {
      const section = page.locator("section").filter({
        has: page.getByRole("heading", {
          level: 2,
          name: home.testimonials.heading,
          exact: true,
        }),
      });
      const firstThree = testimonials.slice(0, 3);
      await expect(section.getByRole("blockquote")).toHaveText(
        firstThree.map(({ quote }) => quote[locale]),
      );
      await expect(section.locator("figcaption")).toHaveText(
        firstThree.map(({ role }) => role),
      );

      await section
        .getByRole("link", { name: buttons.allTestimonials, exact: true })
        .click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/testimonials/?$`));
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

    test("fits a 360 px wide screen", async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 740 });
      const width = await page.evaluate(
        () => document.documentElement.scrollWidth,
      );
      expect(width).toBe(360);
    });

    test("the About button opens the About page", async ({ page }) => {
      await page
        .getByRole("main")
        .getByRole("link", { name: buttons.aboutErez, exact: true })
        .click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/about/?$`));
      await expect(
        page.getByRole("heading", { level: 1, name: about.opening.heading }),
      ).toBeVisible();
    });

    test("the Mentoring button opens the Mentoring page", async ({ page }) => {
      await page
        .getByRole("main")
        .getByRole("link", { name: buttons.exploreMentoring, exact: true })
        .click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/mentoring/?$`));
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: mentoring.opening.heading,
        }),
      ).toBeVisible();
    });

    // The target pages don't exist yet. When a button gets its page, update this list.
    test("the disabled buttons lead nowhere", async ({ page }) => {
      // They keep role="link" for screen readers, but without href they are not real links.
      const disabled = page.getByRole("link", { disabled: true });
      await expect(disabled).toHaveText([buttons.bookCall, buttons.bookCall]);
      for (const button of await disabled.all()) {
        await expect(button).not.toHaveAttribute("href");
      }
    });
  });
}

test("the font loads, and nothing comes from another site", async ({
  page,
  baseURL,
}) => {
  const urls: string[] = [];
  page.on("request", (request) => urls.push(request.url()));
  await page.goto("/he/", { waitUntil: "networkidle" });

  const loadedFonts = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].filter((font) => font.status === "loaded")
      .length;
  });
  expect(loadedFonts).toBeGreaterThan(0);
  expect(urls.filter((url) => new URL(url).origin !== baseURL)).toEqual([]);
});
