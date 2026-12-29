import { expect, test } from "@playwright/test";
import { getTexts, locales } from "../../src/i18n";

for (const locale of locales) {
  const { buttons, home } = getTexts(locale);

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

    // The target pages don't exist yet. When a button gets its page, update this list.
    test("the disabled buttons lead nowhere", async ({ page }) => {
      // They keep role="link" for screen readers, but without href they are not real links.
      const disabled = page.getByRole("link", { disabled: true });
      await expect(disabled).toHaveText([
        buttons.bookCall,
        buttons.exploreMentoring,
        buttons.aboutErez,
        buttons.bookCall,
      ]);
      for (const button of await disabled.all()) {
        await expect(button).not.toHaveAttribute("href");
      }
    });
  });
}
