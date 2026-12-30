import { defineConfig } from "astro/config"
import mdx from "@astrojs/mdx"
import react from "@astrojs/react"

export default defineConfig({
  integrations: [react(), mdx()],
  site: "https://blog.jgosmann.de",
  vite: {
    oxc: {
      jsx: {
        importSource: "@emotion/react",
      },
    },
  },
  markdown: {
    syntaxHighlight: "prism",
  },
})
