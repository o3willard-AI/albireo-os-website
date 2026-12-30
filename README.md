# Albireo OS website

The public website for Albireo OS, to be hosted at https://albireoos.org.
A content-only site: four pages and a page-not-found page, all built to static HTML.
There is no database, sign-in, form, server function, cookie, analytics or request to another server.

New to the project? Start with `HANDOFF.md`: versions, open items and assumptions.

## Run and build

Needs [Bun](https://bun.sh) (or Node.js 22 with npm).

```sh
bun install
bun run dev      # local preview
bun run test     # checks pages, addresses, sitemap and the repository rule
bun run build    # writes the static site
```

The finished site is the folder `.output/public`. Upload that folder to any static host.
Nothing else in `.output` is needed. It holds:

- `index.html`, `how-it-works/index.html`, `your-control/index.html`, `open-source/index.html`
- `404.html`: point the host's "page not found" setting at this file. It does not load the app's JavaScript
- `sitemap.xml`, `robots.txt`, icons, the link preview image, fonts, CSS and JavaScript

Pages are readable without JavaScript. JavaScript adds the example picker and
Pause button in the desktop illustration, and faster page changes.

## Where things live

| What                                                          | Where                                                |
| ------------------------------------------------------------- | ---------------------------------------------------- |
| Site address and repository address                           | `src/site.config.ts` (the only place)                |
| Page wording                                                  | `src/content/*.ts`, one file per page                |
| Approved wording, the source of facts                         | `docs/site-content.md`                               |
| Pages                                                         | `src/routes/`                                        |
| Desktop illustration                                          | `src/components/DesktopIllustration.tsx`             |
| Colours, fonts, illustration motion                           | `src/styles.css`                                     |
| Titles, descriptions, canonical links, link previews          | `src/lib/seo.ts`                                     |
| sitemap.xml and robots.txt                                    | `src/lib/site-files.ts`, written by `vite.config.ts` |
| Logo, symbol, icons, link preview image (unchanged originals) | `public/`                                            |
| Fonts (Inter, Outfit) and their licences                      | `src/assets/fonts/`                                  |

When the code repository opens, set `repositoryUrl` in `src/site.config.ts`.
The Open source page then shows the "Visit the repository" button by itself.

## Rules for this site

- Wording comes from `docs/site-content.md`. Do not add features, dates, numbers, names, quotes or claims.
- The product is not available yet: no download, release date, waitlist, testimonials, counts, logos, awards, team, prices or requirements.
- The illustration always shows its "Concept illustration" caption, never plays by itself for people who prefer reduced motion, and keeps its Pause button.
- Never redraw, recolour or retype the logo. Gold is never used for text on light backgrounds.
- WCAG 2.2 AA. No sideways scrolling at 320 pixels wide.

## Notes for the team taking over

- Built with TanStack Start (React, Vite) and Tailwind CSS. Runtime dependencies are React and TanStack Router only.
- `@lovable.dev/vite-tanstack-config` is a build-time development dependency that bundles the Vite plugins. Nothing from it ships in the built site. It can be replaced with the plain `@tanstack/react-start`, `@vitejs/plugin-react` and `@tailwindcss/vite` plugins if preferred.
- The build also produces a server bundle next to `.output/public`. It is not used; only the static folder is published.
- Addresses work with and without a trailing slash; canonical links use the form without it.
