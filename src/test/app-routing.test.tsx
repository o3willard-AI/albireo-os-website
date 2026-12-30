import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { sitemapPaths, sitemapXml, robotsTxt } from "@/lib/site-files";
import { getInvolved } from "@/lib/get-involved";
import { absoluteUrl, pageHead } from "@/lib/seo";
import { routeTree } from "@/routeTree.gen";
import { siteConfig } from "@/site.config";

const pages = ["/", "/how-it-works", "/your-control", "/open-source"];

describe("pages", () => {
  it.each(pages)("%s is a real page", (path) => {
    const router = createRouter({ routeTree });
    expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("unknown addresses fall back to page-not-found", () => {
    const router = createRouter({ routeTree });
    expect(router.matchRoutes("/download").at(-1)?.routeId).toBe(rootRouteId);
  });
});

describe("site address", () => {
  it("is https://albireoos.org, set in one place", () => {
    expect(siteConfig.siteUrl).toBe("https://albireoos.org");
  });

  it("gives each page its own canonical address and the shared link preview", () => {
    const head = pageHead({ title: "T", description: "D" }, "/your-control");
    expect(head.links).toEqual([{ rel: "canonical", href: "https://albireoos.org/your-control" }]);
    expect(head.meta).toContainEqual({
      property: "og:image",
      content: "https://albireoos.org/social-card.png",
    });
    expect(absoluteUrl("/")).toBe("https://albireoos.org/");
  });

  it("lists every page, and only pages, in the sitemap", () => {
    expect([...sitemapPaths]).toEqual(pages);
    const xml = sitemapXml();
    for (const path of pages) expect(xml).toContain(`<loc>https://albireoos.org${path}</loc>`);
    expect(xml).not.toContain("/404");
    expect(robotsTxt()).toContain("Sitemap: https://albireoos.org/sitemap.xml");
  });
});

describe("Get involved", () => {
  it("shows no button while the repository address is empty", () => {
    const result = getInvolved("");
    expect(result.text).toBe("The code repository link is not available.");
    expect(result.button).toBeUndefined();
  });

  it("links to the repository once the address is set", () => {
    const result = getInvolved("https://example.org/albireo");
    expect(result.text).toBe("Follow the work, report a problem or suggest an idea.");
    expect(result.button).toEqual({
      label: "Visit the repository",
      href: "https://example.org/albireo",
    });
  });

  it("points at the public repository", () => {
    expect(siteConfig.repositoryUrl).toBe("https://github.com/o3willard-AI/albireo-os");
  });
});
