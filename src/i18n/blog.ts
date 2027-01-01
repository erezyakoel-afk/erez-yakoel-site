import { getCollection, type CollectionEntry } from "astro:content";
export { categoryIcons, categoryIds, type CategoryId } from "./categories";
import { locales, type Locale } from ".";

export type Post = CollectionEntry<"blog">;

/** The post's slug: its file name without the language folder. */
export function getSlug(post: Post): string {
  return post.id.split("/").slice(1).join("/");
}

/** One language's visible posts, newest first. Fails the build if a post is missing or hidden in only one language. */
export async function getPosts(locale: Locale): Promise<Post[]> {
  const visible = await getCollection("blog", (post) => !post.data.hidden);
  const ids = new Set(visible.map((post) => post.id));
  for (const post of visible) {
    for (const other of locales) {
      const id = `${other}/${getSlug(post)}`;
      if (!ids.has(id)) {
        throw new Error(`Blog post "${id}" is missing or hidden.`);
      }
    }
  }
  const posts = visible.filter((post) => post.id.startsWith(`${locale}/`));
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Minutes to read, at about 200 words a minute, at least 1. */
export function getReadingMinutes(post: Post): number {
  const words = (post.body ?? "").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function formatDate(date: Date, locale: Locale): string {
  return date.toLocaleDateString(locale === "he" ? "he-IL" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
