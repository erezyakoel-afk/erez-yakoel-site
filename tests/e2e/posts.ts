import { readdirSync, readFileSync } from "node:fs";
import type { Locale } from "../../src/i18n";

// The site's own getPosts works only inside Astro, so the tests read the post files.

/** The value of a one-line front matter field, without quotes. */
function getField(frontMatter: string, name: string): string | undefined {
  return new RegExp(`^${name}:\\s*["']?(.*?)["']?\\s*$`, "m").exec(
    frontMatter,
  )?.[1];
}

/** One language's visible posts, newest first. */
export function readPosts(locale: Locale) {
  const folder = new URL(`../../src/content/blog/${locale}/`, import.meta.url);
  const posts = readdirSync(folder)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const text = readFileSync(new URL(file, folder), "utf8");
      const frontMatter = /^---\r?\n(.*?)\r?\n---/s.exec(text)?.[1] ?? "";
      const category = getField(frontMatter, "category");
      const date = getField(frontMatter, "date");
      if (!category || !date) {
        throw new Error(`No category or date in ${locale}/${file}`);
      }
      return {
        slug: file.replace(/\.md$/, ""),
        category,
        time: new Date(date).getTime(),
        hasImage: Boolean(getField(frontMatter, "image")),
        hidden: getField(frontMatter, "hidden") === "true",
      };
    })
    .filter((post) => !post.hidden)
    .sort((a, b) => b.time - a.time);
  if (posts.length === 0) throw new Error(`No posts in ${locale}`);
  return posts;
}
