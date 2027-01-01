import { satteri } from "@astrojs/markdown-satteri";

// Astro's own Markdown processor, plus a small plugin: links that leave the site open in a new tab.
// Sätteri comes with Astro 7 and replaces rehype; a "hast plugin" is its version of a rehype plugin.
export const markdownProcessor = satteri({
  hastPlugins: [
    {
      name: "external-links",
      element: {
        filter: ["a"],
        visit(node, ctx) {
          if (/^https?:\/\//i.test(String(node.properties.href))) {
            ctx.setProperty(node, "target", "_blank");
            ctx.setProperty(node, "rel", "noopener noreferrer");
          }
        },
      },
    },
  ],
});
