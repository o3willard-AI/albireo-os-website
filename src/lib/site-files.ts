import { siteConfig } from "../site.config";

/** Every page search engines should list. Keep in step with src/routes. */
export const sitemapPaths = ["/", "/how-it-works", "/your-control", "/open-source"] as const;

export function sitemapXml(siteUrl: string = siteConfig.siteUrl): string {
  const urls = sitemapPaths.map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function robotsTxt(siteUrl: string = siteConfig.siteUrl): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
}
