import { expect, test } from "@playwright/test";
import { getOtherLocale, getTexts, locales } from "../../src/i18n";
import { testimonials } from "../../src/i18n/testimonials";

// Written out here, so a change in the page is caught.
const visibleCount = 10;

for (const locale of locales) {
  const {
    buttons,
    home,
    languageSwitch,
    nav,
    testimonials: { opening },
  } = getTexts(locale);

  test.describe(`Testimonials page in ${locale}`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(`/${locale}/testimonials/`);
    });

    test("shows the title and the opening", async ({ page }) => {
      await expect(page).toHaveTitle(nav.testimonials);
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: opening.heading,
          exact: true,
        }),
      ).toBeVisible();
      await expect(
        page.getByText(opening.intro, { exact: true }),
      ).toBeVisible();
    });

    test("has every testimonial, in order, with its role in English", async ({
      page,
    }) => {
      await expect(page.locator("blockquote")).toHaveText(
        testimonials.map(({ quote }) => quote[locale]),
      );
      await expect(page.locator("figcaption")).toHaveText(
        testimonials.map(({ role }) => role),
      );
      await expect(page.locator('figcaption [lang="en"]')).toHaveCount(
        testimonials.length,
      );
    });

    test("the button shows and hides the last testimonials", async ({
      page,
    }) => {
      const visible = page.locator("blockquote").filter({ visible: true });
      const more = page.getByText(buttons.showMore, { exact: true });
      const less = page.getByText(buttons.showLess, { exact: true });
      const firstOnes = testimonials
        .slice(0, visibleCount)
        .map(({ quote }) => quote[locale]);

      await expect(visible).toHaveText(firstOnes);
      await expect(less).toBeHidden();

      await more.click();
      await expect(visible).toHaveCount(testimonials.length);
      await expect(more).toBeHidden();

      await less.click();
      await expect(visible).toHaveText(firstOnes);
      await expect(more).toBeVisible();
    });

    test("the button works with the keyboard", async ({ page }) => {
      const visible = page.locator("blockquote").filter({ visible: true });
      await page.locator("summary").focus();
      await page.keyboard.press("Enter");
      await expect(visible).toHaveCount(testimonials.length);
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

    test("fits a 360 px wide screen, with every testimonial open", async ({
      page,
    }) => {
      await page.setViewportSize({ width: 360, height: 740 });
      await page.getByText(buttons.showMore, { exact: true }).click();
      const width = await page.evaluate(
        () => document.documentElement.scrollWidth,
      );
      expect(width).toBe(360);
    });

    // Around the width where the header links move to their own row.
    for (const width of [360, 640, 735, 736]) {
      test(`the language switch is beside the name at ${width} px`, async ({
        page,
      }) => {
        await page.setViewportSize({ width, height: 740 });
        const header = page.getByRole("banner");
        const name = await header
          .getByRole("link", { name: home.title, exact: true })
          .boundingBox();
        const languageLink = await header
          .getByRole("link", { name: languageSwitch, exact: true })
          .boundingBox();
        const middle = (box: typeof name) =>
          box ? box.y + box.height / 2 : NaN;
        expect(Math.abs(middle(name) - middle(languageLink))).toBeLessThan(5);
      });
    }

    test("the language switch stays on the Testimonials page", async ({
      page,
    }) => {
      const other = getOtherLocale(locale);
      await page
        .getByRole("link", { name: languageSwitch, exact: true })
        .click();
      await expect(page).toHaveURL(new RegExp(`/${other}/testimonials/?$`));
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: getTexts(other).testimonials.opening.heading,
          exact: true,
        }),
      ).toBeVisible();
    });
  });
}
