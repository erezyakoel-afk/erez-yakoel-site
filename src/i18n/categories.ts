import type { IconName } from "../icons/lucide";

// The blog categories, in the order of the filter. Their names are in he.ts and en.ts.
// To add a category: add its id and icon here, then its name in both text files.
export const categoryIds = [
  "leadership",
  "managing-people",
  "personal-growth",
  "ai-engineering",
] as const;
export type CategoryId = (typeof categoryIds)[number];

export const categoryIcons: Record<CategoryId, IconName> = {
  leadership: "signpost",
  "managing-people": "users-round",
  "personal-growth": "lightbulb",
  "ai-engineering": "network",
};
