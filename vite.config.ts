// @lovable.dev/vite-tanstack-config is a build-time wrapper that already includes
// TanStack Start, React, Tailwind and the @ path alias. Do not add those plugins again.
// It is a development dependency only: nothing from it ships in the built site.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import type { Plugin } from "vite";

import { robotsTxt, sitemapXml } from "./src/lib/site-files";

/**
 * Writes sitemap.xml and robots.txt from src/site.config.ts, so the site
 * address is kept in one place. Also serves them from the dev server.
 */
function siteFiles(): Plugin {
  const files: Record<string, { type: string; body: () => string }> = {
    "/sitemap.xml": { type: "application/xml; charset=utf-8", body: sitemapXml },
    "/robots.txt": { type: "text/plain; charset=utf-8", body: robotsTxt },
  };

  return {
    name: "albireo:site-files",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const file = files[(req.url ?? "").split("?")[0] ?? ""];
        if (!file) return next();
        res.setHeader("Content-Type", file.type);
        res.end(file.body());
      });
    },
    generateBundle() {
      if (this.environment.name !== "client") return;
      for (const [path, file] of Object.entries(files)) {
        this.emitFile({ type: "asset", fileName: path.slice(1), source: file.body() });
      }
    },
  };
}

export default defineConfig({
  plugins: [siteFiles()],
  tanstackStart: {
    // Every page is rendered to static HTML at build time.
    prerender: {
      enabled: true,
      crawlLinks: true,
      failOnError: true,
    },
    pages: [
      { path: "/" },
      { path: "/how-it-works" },
      { path: "/your-control" },
      { path: "/open-source" },
      // Static hosts serve /404.html for unknown addresses.
      { path: "/404", prerender: { outputPath: "/404.html" } },
    ],
  },
});
