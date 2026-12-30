import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () =>
  createRouter({
    routeTree,
    scrollRestoration: true,
    // Static hosts serve /page/index.html at /page/, so accept both forms.
    // Canonical links (src/lib/seo.ts) always point at the form without the slash.
    trailingSlash: "preserve",
    defaultPreload: "intent",
  });
