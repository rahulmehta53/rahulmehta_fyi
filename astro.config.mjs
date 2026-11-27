// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://rahulmehta.fyi",
  // Pages build to /resume/index.html and are served at /resume
  build: { format: "directory" },
  trailingSlash: "ignore",
  // Keep source whitespace: compression drops the space where a line wraps before an inline tag.
  compressHTML: false,
});
