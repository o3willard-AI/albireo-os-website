# Albireo OS website

Read `HANDOFF.md` first.

## Project rules

- Content-only static site: no database, sign-in, forms, server functions, cookies, analytics or requests to other origins. Why: it is handed to another team and must host anywhere.
- Every page is listed under `pages` in `vite.config.ts` and prerendered; a new page is also added to `sitemapPaths` in `src/lib/site-files.ts`. Why: pages must read without JavaScript.
- The site and repository addresses live only in `src/site.config.ts`; page wording lives only in `src/content/`, never inside components. Why: one place to change each.
- Fonts are bundled from `src/assets/fonts`; brand files in `public/` are byte-for-byte copies of the originals. Why: no third-party requests, and the logo must never be altered.
- Keep runtime dependencies to React and TanStack Router; no UI kit. Why: few dependencies was a requirement.
- Router uses `trailingSlash: "preserve"`. Why: the prerenderer requests `/page/` and static hosts serve it that way.
