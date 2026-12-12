import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

const repository = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "Certael-Website";
const isProjectPages = repository !== "violetweather.github.io";

export default defineConfig({
  site: "https://violetweather.github.io",
  base: isProjectPages ? `/${repository}` : "/",
  trailingSlash: "always",
  // Scope component styles with a short class instead of a data attribute: same specificity, smaller CSS and HTML.
  scopedStyleStrategy: "class",
  integrations: [react(), sitemap()],
  vite: {
    build: {
      sourcemap: false,
      // The only chunk above Vite's 500 kB default is three.js for the homepage canvas effect.
      // It is a dynamic import that loads after first paint, on demand, so the warning does not apply.
      chunkSizeWarningLimit: 600,
    },
  },
});
