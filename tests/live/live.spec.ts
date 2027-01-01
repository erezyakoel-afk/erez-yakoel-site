import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { defaultLocale, getTexts, locales, type Locale } from "../../src/i18n";

// Also used in tests/e2e/blog.spec.ts, so CI fails first if this post is hidden or renamed.
const postSlug = "the-real-value-of-a-mentoring-session";

/** The title from the post's own file, so editing it doesn't cause a false alarm. */
function getPostTitle(locale: Locale): string {
  const file = new URL(
    `../../src/content/blog/${locale}/${postSlug}.md`,
    import.meta.url,
  );
  const title = /^title:\s*(.+?)\s*$/m.exec(readFileSync(file, "utf8"))?.[1];
  if (!title) throw new Error(`No title in ${file.pathname}`);
  return title.startsWith('"') ? JSON.parse(title) : title;
}

for (const locale of locales) {
  const { home, about, mentoring, testimonials, blog } = getTexts(locale);
  const headings = {
    "": home.hero.promise,
    "about/": about.opening.heading,
    "mentoring/": mentoring.opening.heading,
    "testimonials/": testimonials.opening.heading,
    "blog/": blog.opening.heading,
  };

  for (const [path, heading] of Object.entries(headings)) {
    test(`/${locale}/${path} works`, async ({ page }) => {
      const response = await page.goto(`/${locale}/${path}`);
      expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(
        page.getByRole("heading", { level: 1, name: heading }),
      ).toBeVisible();
    });
  }
}

test("a blog post works", async ({ page }) => {
  const response = await page.goto(`/${defaultLocale}/blog/${postSlug}/`);
  expect(response?.status()).toBe(200);
  await expect(
    page.getByRole("heading", { level: 1, name: getPostTitle(defaultLocale) }),
  ).toBeVisible();
});

test("/ redirects to the default language", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(`/${defaultLocale}/`);
});
