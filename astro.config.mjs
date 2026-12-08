import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";

// URL pública do site (sitemap e canonical/og:url). Pode ser trocada por PUBLIC_SITE_URL no build.
const site = process.env.PUBLIC_SITE_URL?.trim() || "https://caoquixote.org.br";

export default defineConfig({
  site,
  output: "server",
  security: {
    checkOrigin: false,
  },
  adapter: cloudflare({
    platformProxy: {
      enabled: true,
      persist: { path: "./.wrangler/state/v3" },
    },
  }),
  vite: {
    ssr: {
      external: ["node:fs", "node:path"],
    },
    // CSP não permite data: nem script inline
    build: {
      assetsInlineLimit: 0,
    },
  },
});
