# Handoff: Albireo OS website

First draft of the public website for Albireo OS, to be hosted at https://albireoos.org.
Drafted in Lovable, then reviewed and corrected on 2026-12-29. It has not been deployed.

`README.md` covers day-to-day use. `AGENTS.md` holds the rules for AI agents working here.

## Technologies and versions

Exact versions are locked in `bun.lock`.

| Part                                             | Version         |
| ------------------------------------------------ | --------------- |
| React and React DOM                              | 19.2.8          |
| TanStack Router                                  | 1.170.42        |
| TanStack Start (builds the static pages)         | 1.168.61        |
| Vite                                             | 8.1.7           |
| Tailwind CSS                                     | 4.3.5           |
| TypeScript                                       | 5.9.3           |
| Vitest                                           | 4.1.12          |
| Nitro (build only, a beta release)               | 3.0.260603-beta |
| `@lovable.dev/vite-tanstack-config` (build only) | 2.31.0          |

## Install, run and build

Checked with Bun 1.5.0 and Node.js 24.14.0 on Windows. Node.js must be 22.12 or newer.

```sh
bun install --frozen-lockfile
bun run dev      # local preview
bun run test     # unit tests
bun run build    # writes the static site to .output/public
```

There is no npm lockfile, so installing with npm may pick different versions. That was not tested.

## Where things live

| What                                       | Where                                      |
| ------------------------------------------ | ------------------------------------------ |
| Approved wording, the only source of facts | `docs/site-content.md`                     |
| Page wording used by the site              | `src/content/`                             |
| Site address and repository address        | `src/site.config.ts`                       |
| Logos, icons, link preview image           | `public/` (never redraw or recolor)        |
| Fonts and their licenses                   | `src/assets/fonts/`                        |
| Built static files                         | `.output/public` (upload only this folder) |

When wording changes, update both `docs/site-content.md` and `src/content/`.

## Changed after the Lovable draft

- License wording now says "is released under the MIT license" — the repository is public and MIT-licensed (since 2026-12-28), and `repositoryUrl` points at it.
- "In early development" now appears at the top of the three inner pages. It replaces the small star accent there.
- `404.html` no longer loads the app's JavaScript (two small inline framework snippets remain and do nothing). Before, React failed on it with error #418 and changed the page title.
- Lovable's own instructions were removed from `AGENTS.md`. This copy is not meant to sync with Lovable.
- This file was added.

## To do before launch

- Choose a host. Serve `404.html` for unknown addresses, with status 404.
- Point https://albireoos.com at https://albireoos.org with a permanent redirect (kept until a commercial offering with enterprise-specific features extends the OS beyond the open-source version).
- Check trailing slashes. Canonical links and the sitemap use `/how-it-works`, but some hosts redirect that to `/how-it-works/`. Make the two agree.
- Test in Safari, Firefox and on real phones. Only Chrome has been used so far.
- Test with a screen reader and with the keyboard alone. Check contrast on the home page opening by eye, because the automated scan could not judge all of it.

## Open items

- `repositoryUrl` in `src/site.config.ts` points at the public repository; "Get involved" shows the "Visit the repository" button.
- `bun run lint` reports formatting errors only. `bun run format` fixes them.
- In the "Point with words" example on desktop, the document is mostly blank and the main chat box is empty. It could use more content.
- `@lovable.dev/vite-tanstack-config` can be replaced with the plain Vite plugins. See the notes in `README.md`.
- The build targets Cloudflare by default and also writes a server bundle and a `_headers` file. The server bundle is not needed. Some hosts ignore `_headers`; if yours does, set long caching for `/assets/` there.

## Assumptions

- "Trip notes", "Lisbon in spring", the clock time and the "AI use left" bar are placeholder details in the desktop illustration. They are not in the approved wording.
- Outfit and Inter were chosen for the website draft. No official Albireo OS typeface has been chosen.
- The name and logo have not been cleared by a trademark lawyer.
