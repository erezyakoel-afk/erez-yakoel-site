import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { categoryIds } from "./i18n/categories";

// One Markdown file per post per language: src/content/blog/<locale>/<slug>.md.
// The same slug in both folders is the same post. Images are in src/content/blog/images/.
const blog = defineCollection({
  loader: glob({ pattern: "{he,en}/*.md", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        summary: z.string(),
        category: z.enum(categoryIds),
        date: z.coerce.date(),
        linkedinUrl: z.url(),
        // Posts without an image get a card with their category's icon.
        image: image().optional(),
        // What the image shows, with any text written in it, in this file's language.
        imageAlt: z.string().optional(),
        // true when this language is a translation of the original post.
        translated: z.boolean(),
        // A hidden post stays in the repo but is not on the site.
        hidden: z.boolean().default(false),
      })
      .refine((post) => !post.image || post.imageAlt, {
        message: "A post with an image needs an imageAlt.",
        path: ["imageAlt"],
      }),
});

export const collections = { blog };
