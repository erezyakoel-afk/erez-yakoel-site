import { en } from "./en";
import { he, type Texts } from "./he";

// Keep in sync with the locales in astro.config.mjs.
export const locales = ["he", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "he";

const texts: Record<Locale, Texts> = { he, en };

export function getTexts(locale: Locale): Texts {
  return texts[locale];
}

export function getDirection(locale: Locale): "rtl" | "ltr" {
  return locale === "he" ? "rtl" : "ltr";
}

export function getOtherLocale(locale: Locale): Locale {
  return locale === "he" ? "en" : "he";
}

/** For getStaticPaths: builds a page once per language. */
export function getLocalePaths() {
  return locales.map((locale) => ({ params: { locale } }));
}
