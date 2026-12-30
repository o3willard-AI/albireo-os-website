# Deploying the Albireo OS website to the VPS (Caddy)

Static output only: `bun run build` writes the finished site to
`.output/public`. That directory is the **only** thing served — nothing
else under `.output` is needed (no server internals, no API).

The VPS runs **Caddy** (not nginx). `deploy/Caddyfile` is the live config
(it lives at `/etc/caddy/Caddyfile` on the VPS; web root `/var/www/albireoos.org`).
HTTPS and certificates are automatic — Caddy issues/renews Let's Encrypt certs
once DNS points at the VPS.

## Ship a new build

```sh
# 1. Build
bun run build

# 2. Copy .output/public to the server's site root
rsync -av --delete .output/public/ sblanken@VPS:/var/www/albireoos.org/

# 3. Reload Caddy only if the Caddyfile changed (static files need no reload)
ssh sblanken@VPS "sudo systemctl reload caddy"
```

## What the config does

- `albireoos.org` serves `.output/public` directly.
- `/how-it-works/` → `/how-it-works` (301) so the served URL matches the
  canonical/sitemap no-slash form; `try_files` serves the clean URL directly
  (no 308 loop).
- Unknown paths serve `404.html` with a real 404 status (Caddy's default).
- `/assets/` gets `Cache-Control: public, max-age=31536000, immutable`
  (filenames are hashed).
- `www.albireoos.org` → apex (301), `albireoos.com` + `www` → albireoos.org (301),
  path preserved.
