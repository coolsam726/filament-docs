# Savannabits Filament Docs

Central documentation site for the Filament plugins by Savannabits / coolsam, served at
**https://filament.savannabits.com**. Each plugin lives under its own path:

| URL | Content |
|-----|---------|
| `/` | Plugin index |
| `/filament-chrome/` | [`coolsam/filament-chrome`](https://github.com/coolsam726/filament-chrome) |

Built with [Astro Starlight](https://starlight.astro.build) and
[`@almasix/starlight-theme`](https://www.npmjs.com/package/@almasix/starlight-theme)
as a fully static site, deployed to Cloudflare Pages.

## Local development

Requires Node 22+ (see `.nvmrc`). The theme peers Starlight `^0.42`; this site uses
`0.43`, so `.npmrc` sets `legacy-peer-deps=true` for installs.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in ./dist
npm run preview    # serve ./dist with Astro
npm run deploy         # build + wrangler deploy (needs Cloudflare auth)
npm run pages:preview  # serve ./dist with Wrangler Pages (headers/redirects)
```

Optional: set `GITHUB_TOKEN` or `GH_TOKEN` in the environment (local or Cloudflare Builds)
so the header GitHub chip can fetch stars / forks / latest release without anonymous rate
limits.

## Theme

[`@almasix/starlight-theme`](https://www.npmjs.com/package/@almasix/starlight-theme) is
registered under Starlight `plugins` in `astro.config.mjs`. It injects theme CSS and owns
the `Header`, `PageFrame`, `Pagination`, `SiteTitle`, `ThemeSelect`, and `TwoColumnContent`
slots — do not override those in this repo.

Header: `src/components/SiteTitle.astro` replaces the theme’s `SiteTitle` (which links to
almasix.com). It renders `public/savannabits-wordmark.svg` plus a product label — `FILAMENT`
on the hub, or the current plugin name (e.g. `FILAMENT CHROME`) inside that plugin’s docs.
`ThemeSelect` and `Header` are also overridden so the light/dark toggle works with
Starlight 0.43+ (almasix’s cycle button still expects the removed `#theme-icons` API) and
stays visible on mobile / splash pages. Starlight `logo` still points at
`src/assets/savannabits-banner.svg` (social / fallback).

## Project layout

```
astro.config.mjs            Starlight + almasix theme; sidebar from src/plugins.mjs
src/plugins.mjs             Plugin registry (slug, name, package, license; Privato vs Packagist)
src/route-middleware.ts     Scopes sidebar + prev/next links to the current plugin
src/components/SiteTitle.astro    Header wordmark + hub/plugin product label
src/components/ThemeSelect.astro  Light/dark/auto cycle (Starlight 0.43-compatible)
src/components/Header.astro       Theme toggle always visible; plugin-aware GitHub chip (desktop)
src/components/MarkdownContent.astro  Patched starlight-image-zoom (safe Esc / backdrop close)
src/components/ImageZoom.astro    Local ImageZoom with re-entrant close guard
src/components/HomeHero.astro     Home hero (Starlight `Hero` override) + screenshot
src/components/HomeSections.astro Home sections below the hero
src/components/PluginIndex.astro  Clickable plugin cards on the home page
src/content/docs/index.mdx  Home page (/)
src/content/docs/<slug>/    One directory per plugin → /<slug>/...
src/styles/savannabits.css  Site-only styles (plugin cards, screenshot zoom); theme owns palette
public/images/<slug>/       Plugin screenshots referenced from docs (click-to-zoom via starlight-image-zoom)
public/savannabits-wordmark.svg  Cropped Savannabits wordmark (header + hero)
public/savannabits_*.svg    Source Savannabits banner + badge SVGs
public/_headers             Cloudflare Pages response headers (asset caching)
public/_redirects           Cloudflare Pages redirects (short aliases)
wrangler.toml               Cloudflare Workers Static Assets config (`dist/`)
```

## Distribution channels

Every plugin published today, including Filament Chrome, is `'open-source'` and installs from
public Packagist. The `'premium'` (Privato) channel is kept for future paid plugins only; the
home page hides its Premium sections while no premium plugin is registered. Match `license`
to the install channel:

| `license` | Buy / source | Install |
|-----------|--------------|---------|
| `'premium'` | Privato checkout (`purchaseUrl`) | Private registry `coolsam.privato.pub/composer` + license key |
| `'open-source'` | Packagist / GitHub (`package`, optional `packagistUrl` / `repository`) | Public Packagist: `composer require vendor/package` (no private registry) |

The home hero walkthrough and catalog cards branch on `license`. Use `checkoutUrlFor()` /
`packagistUrlFor()` helpers so OSS cards never get Privato buy links.

## Adding a plugin

1. **Register it** in `src/plugins.mjs`:

   ```js
   // Premium — Privato registry
   {
     slug: 'filament-something',
     name: 'Filament Something',
     package: 'coolsam/filament-something', // Composer name on Privato
     license: 'premium',
     description: 'One-line summary for the home page.',
     purchaseUrl: privato.checkoutUrl('filament-something'), // required for premium
     filament: 'v4 / v5',
   },

   // Open source — public Packagist
   {
     slug: 'filament-other',
     name: 'Filament Other',
     package: 'coolsam/filament-other',     // Packagist / Composer name
     license: 'open-source',
     description: 'One-line summary for the home page.',
     repository: 'https://github.com/coolsam726/filament-other',
     // packagistUrl: 'https://packagist.org/packages/coolsam/filament-other', // optional
     // never set purchaseUrl on OSS entries
     filament: 'v4 / v5',
   },
   ```

2. **Add content** in `src/content/docs/filament-something/`. At minimum an `index.md(x)`
   (served at `/filament-something/`). Order pages with frontmatter:

   ```md
   ---
   title: Installation
   description: Install the package.
   sidebar:
     order: 1
   ---
   ```

   Subdirectories become collapsible sidebar groups automatically.

3. Optionally add a short alias to `public/_redirects` (e.g. `/something /filament-something/ 301`).

4. `npm run build` and check `/` lists the plugin and `/filament-something/` shows only its
   own sidebar.

Link between pages with absolute, trailing-slash paths (`/filament-something/installation/`);
the site uses `trailingSlash: 'always'`.

Keep documented APIs in sync with the plugin's `main` branch — verify method names against
the source rather than copying from memory.

## Deploying to Cloudflare

The site is fully static (`dist/`); every page is a real `index.html`, so nested plugin paths
work without SPA fallbacks. Starlight emits `404.html` (served via
`assets.not_found_handling = "404-page"` in `wrangler.toml`). `public/_headers` and
`public/_redirects` are copied into `dist/` and applied by Cloudflare.

### Why `npx wrangler deploy` was failing

Cloudflare Git builds often set **Deploy command** to `npx wrangler deploy` (Workers).
That command needs either a Worker `main` entry or an `[assets]` directory. A Pages-only
`pages_build_output_dir` without `[assets]` triggers:

> Missing entry-point to Worker script or to assets directory

This repo uses **Workers Static Assets** (`[assets] directory = "./dist"`) so the default
deploy command works. Do **not** point Deploy command at a bare `wrangler deploy` against a
Pages-only config, and do **not** use `pages_build_output_dir` alone with that command.

### Option A — Git integration (recommended)

Use the settings that match how Cloudflare already builds this repo:

| Setting | Value |
|---------|--------|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Build output directory | `dist` (if the field is shown; Wrangler reads it from `wrangler.toml`) |
| Environment variable | `NODE_VERSION` = `24` (or `22`+ per `.nvmrc`) |

1. Cloudflare dashboard → **Workers & Pages** → open the project (or **Create** → connect
   this GitHub repo).
2. **Settings** → **Builds** (or build configuration): set the table above. If Deploy
   command is empty, set it to `npx wrangler deploy`.
3. Save and **Retry deployment** (or push to `main`). Preview URLs come from non-production
   branches when enabled.
4. **Custom domains** → `filament.savannabits.com`. With `savannabits.com` on Cloudflare DNS,
   the record is created for you; otherwise add
   `CNAME filament → <project>.workers.dev` / the hostname Cloudflare shows.

#### Classic Cloudflare Pages (no Wrangler deploy step)

If you prefer the older Pages flow (upload `dist/` after build, no deploy command):

1. **Create** → **Pages** → **Connect to Git**.
2. Framework preset: **Astro**
3. Build command: `npm run build`
4. Build output directory: `dist`
5. Leave **Deploy command** empty / unset (do **not** use `npx wrangler deploy` here).
6. Env: `NODE_VERSION` = `24`

CLI for that project: `npm run pages:deploy` (`wrangler pages deploy ./dist`).

### Option B — Direct upload with Wrangler

```bash
npx wrangler login
npm run deploy          # build + wrangler deploy (Workers Static Assets)
# or, for a classic Pages project:
# npm run pages:deploy
```

No secrets are stored in this repository; Wrangler authenticates through `wrangler login`
(or `CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID` in CI).

## License

© Sam Maosa (Savannabits). All rights reserved. Each plugin is governed by the license in
its own repository.
