import { expect, test } from "@playwright/test";
import { getOtherLocale, getTexts, locales } from "../../src/i18n";

for (const locale of locales) {
  const { buttons, home, languageSwitch, mentoring, nav } = getTexts(locale);

  test.describe(`Mentoring page in ${locale}`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(`/${locale}/mentoring/`);
    });

    test("shows the title and the opening", async ({ page }) => {
      await expect(page).toHaveTitle(nav.mentoring);
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: mentoring.opening.heading,
          exact: true,
        }),
      ).toBeVisible();
      await expect(
        page.getByText(mentoring.opening.intro, { exact: true }),
      ).toBeVisible();
    });

    for (const [index, track] of home.tracks.items.entries()) {
      test(`shows track ${index + 1} with its details`, async ({ page }) => {
        const card = page.getByRole("listitem").filter({
          has: page.getByRole("heading", {
            level: 2,
            name: track.title,
            exact: true,
          }),
        });
        const { labels } = mentoring;
        const { format, length, included } = mentoring.trackDetails[index];
        for (const text of [track.audience, track.body]) {
          await expect(card.getByText(text, { exact: true })).toBeVisible();
        }
        await expect(card.getByRole("term")).toHaveText([
          labels.format,
          labels.length,
          labels.included,
        ]);
        const values = card.getByRole("definition");
        await expect(values.nth(0)).toHaveText(format);
        await expect(values.nth(1)).toHaveText(length);
        await expect(values.nth(2).getByRole("listitem")).toHaveText(included);
      });
    }

    for (const { width, sideBySide } of [
      { width: 360, sideBySide: false },
      { width: 1280, sideBySide: true },
    ]) {
      test(`the detail labels are ${sideBySide ? "beside" : "above"} their values at ${width} px`, async ({
        page,
      }) => {
        await page.setViewportSize({ width, height: 900 });
        const label = await page.getByRole("term").first().boundingBox();
        const value = await page.getByRole("definition").first().boundingBox();
        expect(label?.y === value?.y).toBe(sideBySide);
      });
    }

    test("shows how we start, in order", async ({ page }) => {
      const section = page.locator("section").filter({
        has: page.getByRole("heading", {
          level: 2,
          name: mentoring.start.heading,
          exact: true,
        }),
      });
      const { steps } = mentoring.start;
      await expect(section.getByRole("heading", { level: 3 })).toHaveText(
        steps.map(({ title }) => title),
      );
      for (const { body } of steps) {
        await expect(section.getByText(body, { exact: true })).toBeVisible();
      }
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

    test("fits a 360 px wide screen, with the header links on two rows at most", async ({
      page,
    }) => {
      await page.setViewportSize({ width: 360, height: 740 });
      const width = await page.evaluate(
        () => document.documentElement.scrollWidth,
      );
      expect(width).toBe(360);

      const links = page.getByRole("navigation").getByRole("link");
      const tops = await links.evaluateAll((items) =>
        items.map((item) => item.getBoundingClientRect().top),
      );
      expect(new Set(tops).size).toBeLessThanOrEqual(2);
    });

    test("the header links stay on a 360 px wide screen with the text at 200%", async ({
      page,
    }) => {
      await page.setViewportSize({ width: 360, height: 740 });
      await page.addStyleTag({ content: "html { font-size: 200%; }" });

      const links = page.getByRole("navigation").getByRole("link");
      const edges = await links.evaluateAll((items) =>
        items.map((item) => {
          const { left, right } = item.getBoundingClientRect();
          return { left, right };
        }),
      );
      expect(edges.length).toBeGreaterThan(0);
      for (const { left, right } of edges) {
        expect(left).toBeGreaterThanOrEqual(0);
        expect(right).toBeLessThanOrEqual(360);
      }
    });

    test("the language switch stays on the Mentoring page", async ({
      page,
    }) => {
      const other = getOtherLocale(locale);
      await page
        .getByRole("link", { name: languageSwitch, exact: true })
        .click();
      await expect(page).toHaveURL(new RegExp(`/${other}/mentoring/?$`));
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: getTexts(other).mentoring.opening.heading,
          exact: true,
        }),
      ).toBeVisible();
    });
  });
}

// The lists differ in length per track, so the types can't catch an item missing in one language.
test("every track includes the same number of items in all languages", () => {
  const [first, ...others] = locales.map((locale) =>
    getTexts(locale).mentoring.trackDetails.map(
      ({ included }) => included.length,
    ),
  );
  for (const counts of others) {
    expect(counts).toEqual(first);
  }
});
