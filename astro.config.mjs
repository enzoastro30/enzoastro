import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  site: "https://enzoastro30.github.io",
  base: "/enzoastro",
  output: "static",
  integrations: [tailwind()]
});
