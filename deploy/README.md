# Deploying the Albireo OS website to the VPS (nginx)

Static output only: `bun run build` writes the finished site to
`.output/public`. That directory is the **only** thing served — nothing
else under `.output` is needed (no server internals, no API, no
`server` output).

## Ship a new build

```sh
# 1. Build (run it on your dev box or in CI)
bun run build

# 2. Copy .output/public to the server's site root (SERVER_SITE_ROOT
#    in deploy/nginx.conf)
rsync -av --delete .output/public/ user@VPS:SERVER_SITE_ROOT/

# 3. Reload nginx so it picks up any config change (the static files
#    themselves need no reload)
sudo systemctl reload nginx
```

Or, matching the existing website deploy scripts' shape, paste this
into the site's `scripts/deploy.sh`:

```sh
#!/usr/bin/env bash
set -euo pipefail
SERVER_SITE_ROOT="/var/www/albireoos.org"
build && rsync -av --delete .output/public/ user@VPS:$SERVER_SITE_ROOT/ \
  && ssh user@VPS "sudo systemctl reload nginx"
```

(nginx itself is only reloaded for config changes; static file copies
are served immediately.)

## What the config does

- `albireoos.org` + `www.albireoos.org` serve `.output/public` directly.
- Unknown paths serve `404.html` **with HTTP status 404**.
- `/how-it-works/` → `/how-it-works` (301) so both prerendered forms
  land on the canonical no-slash URL the sitemap declares.
- `/assets/` gets `Cache-Control: public, max-age=31536000, immutable`
  (asset filenames are hashed by the build, safe to cache forever).
- `albireoos.com` + `www.albireoos.com` → permanent 301 to
  `https://albireoos.org` with the request path preserved.

## Assumptions

- HTTPS is already terminated by the existing VPS setup (this config
  does not invent certificates or ACME).
- Replace `SERVER_SITE_ROOT` and `SERVER_LISTEN_PORT` in
  `deploy/nginx.conf` with the real server values before use.
- The site is static and content-only (no forms, cookies, or analytics
  per `AGENTS.md`), so no proxy_pass or upload limits are needed.
