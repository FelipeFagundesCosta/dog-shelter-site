import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  build: {
    inlineStylesheets: "always",
  },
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
