import { siteConfig } from "../site.config";

const SOCIAL_CARD = { path: "/social-card.png", width: "1200", height: "630" };

/** Full address of a page or file on the public site. */
export function absoluteUrl(path: string): string {
  return `${siteConfig.siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageMeta = { title: string; description: string };

/** Title, description, canonical address and link preview for one page. */
export function pageHead(meta: PageMeta, path: string) {
  const url = absoluteUrl(path);
  const image = absoluteUrl(SOCIAL_CARD.path);
  return {
    meta: [
      { title: meta.title },
      { name: "description", content: meta.description },
      { property: "og:title", content: meta.title },
      { property: "og:description", content: meta.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:width", content: SOCIAL_CARD.width },
      { property: "og:image:height", content: SOCIAL_CARD.height },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: meta.title },
      { name: "twitter:description", content: meta.description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

/** Head for pages that search engines should not list, such as page-not-found. */
export function hiddenPageHead(meta: PageMeta) {
  return {
    meta: [
      { title: meta.title },
      { name: "description", content: meta.description },
      { name: "robots", content: "noindex" },
    ],
  };
}
