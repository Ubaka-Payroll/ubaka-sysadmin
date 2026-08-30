# Ubaka System Admin

Server & application monitoring dashboard for the deployed Ubaka backend. Separate app
from `ubaka-desktop/frontend` (the desktop attendance app) and `ubaka-desktop/portal`
(the owner/subscription management portal) — this one is for infrastructure monitoring
only, and access is restricted to emails listed in the backend's `ADMIN_ALLOWED_EMAILS`.

This app lives outside the `ubaka-desktop` git repo/workspace, so it isn't wired into
its `npm run dev`/`install:all` scripts — run it standalone.

## Setup

```bash
npm install
npm run dev
```

Opens on `http://localhost:5174`. The dev server proxies `/api` requests to
`https://api.ubaka.site` by default — point it at a local backend instead with:

```bash
VITE_API_PROXY_TARGET=http://localhost:5000 npm run dev
```

## First account

There's no admin UI to create the first sysadmin account. Either:

- Use the existing seeded `admin@ubaka.site` account if its email is added to
  `ADMIN_ALLOWED_EMAILS` on the backend, or
- Visit `/signup` in this app and create an account with an email already listed in
  `ADMIN_ALLOWED_EMAILS`.

## Build & deploy

```bash
npm run build
```

Outputs static files to `dist/`. Deploy as a static site (e.g. Caddy/nginx) on its own
subdomain — see `server-setup-runbook.md` in the repo root for the pattern used for
`api.ubaka.site`, applied here as `sysadmin.ubaka.site`. Because this app is served from
a different origin than the API with no shared reverse-proxy path, the production build
points at the API's absolute URL via `.env.production` (`VITE_API_BASE_URL`).
