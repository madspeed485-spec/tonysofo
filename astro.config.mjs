import { defineConfig } from "astro/config";

// Live on GitHub Pages at the custom domain tonysofo.com (root base).
export default defineConfig({
  site: "https://tonysofo.com",
  output: "static",
  compressHTML: true,
});
