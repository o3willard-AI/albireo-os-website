/**
 * Site-wide settings. This is the only place these addresses are written.
 *
 * - siteUrl: the public address of the site, without a trailing slash. Used for
 *   canonical links, link previews, sitemap.xml and robots.txt.
 * - repositoryUrl: the public code repository. Leave it empty until the
 *   repository opens; the Open source page then shows a note instead of a button.
 */
export type SiteConfig = {
  siteUrl: string;
  repositoryUrl: string;
};

export const siteConfig: SiteConfig = {
  siteUrl: "https://albireoos.org",
  repositoryUrl: "https://github.com/o3willard-AI/albireo-os",
};
