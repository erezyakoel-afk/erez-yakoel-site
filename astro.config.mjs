// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import { markdownProcessor } from "./src/markdown/external-links.ts";

// https://astro.build/config
export default defineConfig({
  markdown: { processor: markdownProcessor },
  i18n: {
    locales: ["he", "en"],
    defaultLocale: "he",
    routing: {
      // Both languages get a prefix. "/" is handled by src/pages/index.astro.
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  // Self-hosted: the files are in the repo, so neither the build nor the site needs a font CDN.
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Assistant",
      cssVariable: "--font-assistant",
      fallbacks: ["sans-serif"],
      options: {
        // One variable font file per script. The browser loads only the scripts a page uses.
        variants: [
          {
            src: ["./src/assets/fonts/assistant-hebrew.woff2"],
            weight: "400 700",
            style: "normal",
            unicodeRange: [
              "U+0307-0308",
              "U+0590-05FF",
              "U+200C-2010",
              "U+20AA",
              "U+25CC",
              "U+FB1D-FB4F",
            ],
          },
          {
            src: ["./src/assets/fonts/assistant-latin.woff2"],
            weight: "400 700",
            style: "normal",
            unicodeRange: [
              "U+0000-00FF",
              "U+0131",
              "U+0152-0153",
              "U+02BB-02BC",
              "U+02C6",
              "U+02DA",
              "U+02DC",
              "U+0304",
              "U+0308",
              "U+0329",
              "U+2000-206F",
              "U+20AC",
              "U+2122",
              "U+2191",
              "U+2193",
              "U+2212",
              "U+2215",
              "U+FEFF",
              "U+FFFD",
            ],
          },
        ],
      },
    },
  ],
});
