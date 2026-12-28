import { defineConfig } from "astro/config"
import mdx from "@astrojs/mdx"
import react from "@astrojs/react"

export default defineConfig({
  integrations: [react(), mdx()],
  site: "https://blog.jgosmann.de",
  vite: {
    esbuild: {
      jsxImportSource: "@emotion/react",
    },
  },
  markdown: {
    shikiConfig: {
      theme: "github-light",
    },
  },
})
