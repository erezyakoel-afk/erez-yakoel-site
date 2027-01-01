import { expect, test } from "@playwright/test";
import { getTexts, locales } from "../../src/i18n";

// Written out here, so a change in the content is caught.
const postCount = 38;
const newest = "parting-ways-with-a-long-time-employee";
const withoutImage = "the-real-value-of-a-mentoring-session";

for (const locale of locales) {
  const { blog, buttons, home, nav } = getTexts(locale);

  test.describe(`Blog in ${locale}`, () => {
    test("lists every post, newest first", async ({ page }) => {
      await page.goto(`/${locale}/blog/`);
      await expect(page).toHaveTitle(nav.blog);
      await expect(
        page.getByRole("heading", { level: 1, name: blog.opening.heading }),
      ).toBeVisible();
      const items = page.locator("li[data-slug]");
      await expect(items).toHaveCount(postCount);
      await expect(items.first()).toHaveAttribute("data-slug", newest);
    });

    test("the category filter shows only that category", async ({ page }) => {
      await page.goto(`/${locale}/blog/`);
      const filter = page.getByRole("group", { name: blog.filterLabel });
      await filter
        .getByRole("button", { name: blog.categories["ai-engineering"] })
        .click();
      const visible = page.locator("li[data-slug]:visible");
      await expect(visible).toHaveCount(4);
      for (const item of await visible.all()) {
        await expect(item).toHaveAttribute("data-category", "ai-engineering");
      }
      await filter.getByRole("button", { name: blog.allCategories }).click();
      await expect(visible).toHaveCount(postCount);
    });

    test("the chosen category survives Back and a language switch", async ({
      page,
    }) => {
      await page.goto(`/${locale}/blog/`);
      await page
        .getByRole("button", { name: blog.categories["ai-engineering"] })
        .click();
      const visible = page.locator("li[data-slug]:visible");
      await expect(visible).toHaveCount(4);
      await visible.first().getByRole("link").click();
      await expect(page.locator(".original")).toBeVisible();
      await page.goBack();
      await expect(visible).toHaveCount(4);

      const other = locale === "he" ? "en" : "he";
      await page.locator(`[data-language-switch="${other}"]`).click();
      await expect(page).toHaveURL(new RegExp(`/${other}/blog/?\\?category=`));
      await expect(visible).toHaveCount(4);
      await expect(
        page.getByRole("button", {
          name: getTexts(other).blog.categories["ai-engineering"],
        }),
      ).toHaveAttribute("aria-pressed", "true");
    });

    test("a card opens its post, with the link to LinkedIn", async ({
      page,
    }) => {
      await page.goto(`/${locale}/blog/`);
      await page.locator(`li[data-slug="${newest}"] h3 a`).click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/blog/${newest}/?$`));
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(
        page.getByRole("link", { name: blog.original }),
      ).toHaveAttribute("href", /^https:\/\/www\.linkedin\.com\//);
      const image = page.locator(".image img");
      await expect(image).toBeVisible();
      await expect(image).toHaveAttribute("alt", /./);
    });

    test("a post without an image shows its category card", async ({
      page,
    }) => {
      await page.goto(`/${locale}/blog/${withoutImage}/`);
      await expect(page.locator(".image img")).toHaveCount(0);
      await expect(page.locator(".image .fallback")).toHaveText(
        blog.categories["managing-people"],
      );
    });

    test("the language switch opens the same post", async ({ page }) => {
      await page.goto(`/${locale}/blog/${newest}/`);
      const other = locale === "he" ? "en" : "he";
      await page.locator(`[data-language-switch="${other}"]`).click();
      await expect(page).toHaveURL(new RegExp(`/${other}/blog/${newest}/?$`));
    });

    test("Home shows the 3 newest posts and a link to all", async ({
      page,
    }) => {
      await page.goto(`/${locale}/`);
      const section = page.locator("section", {
        has: page.getByRole("heading", { name: home.blog.heading }),
      });
      await expect(section.locator("article")).toHaveCount(3);
      const allPosts = section.getByRole("link", { name: buttons.allPosts });
      // As wide as its text, not as the page.
      expect((await allPosts.boundingBox())?.width).toBeLessThan(400);
      await allPosts.click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/blog/?$`));
    });

    for (const path of ["blog/", `blog/${newest}/`]) {
      test(`/${path} fits a 360 px wide screen`, async ({ page }) => {
        await page.setViewportSize({ width: 360, height: 740 });
        await page.goto(`/${locale}/${path}`);
        const width = await page.evaluate(
          () => document.documentElement.scrollWidth,
        );
        expect(width).toBe(360);
      });
    }
  });
}
