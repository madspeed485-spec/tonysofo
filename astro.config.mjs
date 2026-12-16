import { defineConfig } from "astro/config";

// Preview only. tonysofo.com is not registered and is intentionally not set
// as `site`, so this project does not emit canonical URLs for that domain.
export default defineConfig({
  output: "static",
  compressHTML: true,
});
