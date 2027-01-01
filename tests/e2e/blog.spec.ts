import { expect, test } from "@playwright/test";
import { getTexts, locales } from "../../src/i18n";
import { readPosts } from "./posts";

// Chosen by name for what they show; adding posts doesn't affect them.
const withoutImage = "the-real-value-of-a-mentoring-session";

for (const locale of locales) {
  const { blog, buttons, home, nav } = getTexts(locale);
  const posts = readPosts(locale);
  const aiPosts = posts.filter((post) => post.category === "ai-engineering");
  // With an image, because one test checks it and a new post may not have one.
  const newest = posts.find((post) => post.hasImage)?.slug;
  if (!newest) throw new Error(`No post with an image in ${locale}`);

  test.describe(`Blog in ${locale}`, () => {
    test("lists every post, newest first", async ({ page }) => {
      await page.goto(`/${locale}/blog/`);
      await expect(page).toHaveTitle(nav.blog);
      await expect(
        page.getByRole("heading", { level: 1, name: blog.opening.heading }),
      ).toBeVisible();
      const items = page.locator("li[data-slug]");
      await expect(items).toHaveCount(posts.length);
      const slugs = await items.evaluateAll((all) =>
        all.map((item) => item.getAttribute("data-slug")),
      );
      expect([...slugs].sort()).toEqual(posts.map((post) => post.slug).sort());
      // Compares dates, not slugs: posts from the same day can be in any order.
      const times = slugs.map(
        (slug) => posts.find((post) => post.slug === slug)?.time,
      );
      expect(times).toEqual(posts.map((post) => post.time));
    });

    test("the category filter shows only that category", async ({ page }) => {
      await page.goto(`/${locale}/blog/`);
      const filter = page.getByRole("group", { name: blog.filterLabel });
      await filter
        .getByRole("button", { name: blog.categories["ai-engineering"] })
        .click();
      const visible = page.locator("li[data-slug]:visible");
      await expect(visible).toHaveCount(aiPosts.length);
      for (const item of await visible.all()) {
        await expect(item).toHaveAttribute("data-category", "ai-engineering");
      }
      await filter.getByRole("button", { name: blog.allCategories }).click();
      await expect(visible).toHaveCount(posts.length);
    });

    test("the chosen category survives Back and a language switch", async ({
      page,
    }) => {
      await page.goto(`/${locale}/blog/`);
      await page
        .getByRole("button", { name: blog.categories["ai-engineering"] })
        .click();
      const visible = page.locator("li[data-slug]:visible");
      await expect(visible).toHaveCount(aiPosts.length);
      await visible.first().getByRole("link").click();
      await expect(page.locator(".end")).toBeVisible();
      await page.goBack();
      await expect(visible).toHaveCount(aiPosts.length);

      const other = locale === "he" ? "en" : "he";
      await page.locator(`[data-language-switch="${other}"]`).click();
      await expect(page).toHaveURL(new RegExp(`/${other}/blog/?\\?category=`));
      await expect(visible).toHaveCount(aiPosts.length);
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

    test("links that leave the site open in a new tab", async ({ page }) => {
      await page.goto(
        `/${locale}/blog/your-first-team-is-the-leadership-team/`,
      );
      const bodyLinks = page.locator('.body a[href^="http"]');
      await expect(bodyLinks).toHaveCount(2);
      const original = page.getByRole("link", { name: blog.original });
      for (const link of [...(await bodyLinks.all()), original]) {
        await expect(link).toHaveAttribute("target", "_blank");
        await expect(link).toHaveAttribute("rel", "noopener noreferrer");
      }
    });

    for (const [kind, slug] of [
      ["wide image", "the-modern-software-engineer-in-the-ai-era"],
      ["tall image", "choosing-the-challenging-path-over-the-easy-one"],
      ["category card", withoutImage],
    ]) {
      test(`the post page shows a ${kind} in a square`, async ({ page }) => {
        await page.goto(`/${locale}/blog/${slug}/`);
        const picture = page.locator(".image > *");
        const box = await picture.boundingBox();
        expect(box?.width).toBe(480);
        expect(box?.height).toBe(480);
        if (slug !== withoutImage) {
          await expect(picture).toHaveCSS("object-fit", "contain");
        }
      });
    }

    for (const position of ["first", "last"] as const) {
      test(`the ${position} All posts link goes back to the same place in the list`, async ({
        page,
      }) => {
        await page.goto(`/${locale}/blog/`);
        await page
          .getByRole("button", { name: blog.categories.leadership })
          .click();
        const visible = page.locator("li[data-slug]:visible");
        const count = await visible.count();
        const card = visible.nth(7);
        await card.scrollIntoViewIfNeeded();
        const scroll = await page.evaluate(() => window.scrollY);
        expect(scroll).toBeGreaterThan(0);
        await card.getByRole("link").click();

        const links = page.getByRole("link", { name: blog.back });
        await expect(links).toHaveCount(2);
        await links[position]().click();
        await expect(page).toHaveURL(/\/blog\/?\?category=leadership$/);
        await expect(visible).toHaveCount(count);
        await expect
          .poll(async () =>
            Math.abs((await page.evaluate(() => window.scrollY)) - scroll),
          )
          .toBeLessThan(5);
        // Back in history, not a new visit: the post is still ahead.
        await page.goForward();
        await expect(page.locator(".end")).toBeVisible();
      });
    }

    test("All posts is a normal link for a visitor from elsewhere", async ({
      page,
    }) => {
      // From Home, and from the other language's post.
      await page.goto(`/${locale}/`);
      await page.locator("article h3 a").first().click();
      await page.getByRole("link", { name: blog.back }).first().click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/blog/?$`));

      const other = locale === "he" ? "en" : "he";
      await page.goto(`/${other}/blog/`);
      await page.locator(`li[data-slug="${newest}"] h3 a`).click();
      await page.locator(`[data-language-switch="${locale}"]`).click();
      await page.getByRole("link", { name: blog.back }).last().click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/blog/?$`));
    });

    test("All posts works in an older browser with nothing to go back to", async ({
      context,
      page,
    }) => {
      await context.addInitScript(() => {
        Reflect.deleteProperty(window, "navigation");
      });
      await page.goto(`/${locale}/blog/`);
      const opened = context.waitForEvent("page");
      await page
        .locator(`li[data-slug="${newest}"] h3 a`)
        .click({ modifiers: ["ControlOrMeta"] });
      const tab = await opened;
      // Home and back: the post is the tab's first page, with one page ahead of it.
      await tab.getByRole("link", { name: nav.home, exact: true }).click();
      await expect(tab).toHaveURL(new RegExp(`/${locale}/?$`));
      await tab.goBack();
      expect(await tab.evaluate(() => "navigation" in window)).toBe(false);
      await tab.getByRole("link", { name: blog.back }).first().click();
      await expect(tab).toHaveURL(new RegExp(`/${locale}/blog/?$`));
    });

    test("All posts works without JavaScript", async ({ browser }) => {
      const context = await browser.newContext({ javaScriptEnabled: false });
      const page = await context.newPage();
      await page.goto(`/${locale}/blog/${newest}/`);
      await page.getByRole("link", { name: blog.back }).last().click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/blog/?$`));
      await context.close();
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
