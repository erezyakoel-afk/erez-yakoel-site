// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  i18n: {
    locales: ["he", "en"],
    defaultLocale: "he",
    routing: {
      // Both languages get a prefix. "/" is handled by src/pages/index.astro.
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
});
