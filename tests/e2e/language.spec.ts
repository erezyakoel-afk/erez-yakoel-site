import { expect, test, type Page } from "@playwright/test";
import {
  defaultLocale,
  getOtherLocale,
  getTexts,
  locales,
  type Locale,
} from "../../src/i18n";

async function switchLanguage(page: Page, from: Locale) {
  await page
    .getByRole("link", { name: getTexts(from).languageSwitch, exact: true })
    .click();
  await expect(page).toHaveURL(`/${getOtherLocale(from)}/`);
}

test("/ redirects to the default language on a first visit", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page).toHaveURL(`/${defaultLocale}/`);
});

test("the language switch goes both ways and / opens the saved language", async ({
  page,
}) => {
  await page.goto("/he/");

  await switchLanguage(page, "he");
  await page.goto("/");
  await expect(page).toHaveURL("/en/");

  await switchLanguage(page, "en");
  await page.goto("/");
  await expect(page).toHaveURL("/he/");
});

// Written out here, not taken from getDirection(), so a mistake there is caught.
const directions: Record<Locale, string> = { he: "rtl", en: "ltr" };

for (const locale of locales) {
  test(`/${locale}/ has the right lang and dir`, async ({ page }) => {
    await page.goto(`/${locale}/`);
    const html = page.locator("html");
    await expect(html).toHaveAttribute("lang", locale);
    await expect(html).toHaveAttribute("dir", directions[locale]);
  });
}
