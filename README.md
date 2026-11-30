# Savannabits Filament Docs

Central documentation site for the Filament plugins by Savannabits / coolsam, served at
**https://filament.savannabits.com**. Each plugin lives under its own path:

| URL | Content |
|-----|---------|
| `/` | Plugin index |
| `/filament-chrome/` | [`coolsam/filament-chrome`](https://github.com/coolsam726/filament-chrome) |

Built with [Astro Starlight](https://starlight.astro.build) as a fully static site, deployed to
Cloudflare Pages.

## Local development

Requires Node 22+ (see `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in ./dist
npm run preview    # serve ./dist with Astro
npm run pages:preview  # serve ./dist with Wrangler (applies _headers / _redirects like Pages)
```

## Project layout

```
astro.config.mjs            Starlight config; sidebar is generated from src/plugins.mjs
src/plugins.mjs             Plugin registry (slug, name, package, description, repo)
src/route-middleware.ts     Scopes sidebar + prev/next links to the current plugin
src/components/PluginIndex.astro  Plugin cards on the home page
src/content/docs/index.mdx  Home page (/)
src/content/docs/<slug>/    One directory per plugin → /<slug>/...
src/styles/savannabits.css  Savannabits colors
public/_headers             Cloudflare Pages response headers (asset caching)
public/_redirects           Cloudflare Pages redirects (short aliases)
wrangler.toml               Cloudflare Pages project config
```

## Adding a plugin

1. **Register it** in `src/plugins.mjs`:

   ```js
   {
     slug: 'filament-something',          // URL segment + content directory
     name: 'Filament Something',          // sidebar group label + card title
     package: 'coolsam/filament-something',
     description: 'One-line summary for the home page.',
     repository: 'https://github.com/coolsam726/filament-something',
     status: 'beta',                      // optional badge
     filament: 'v4 / v5',                 // optional badge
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

## Deploying to Cloudflare Pages

The site is static (`dist/`); every page is a real `index.html`, so nested plugin paths work
without SPA fallbacks. Starlight emits `404.html`, which Pages serves for unknown paths.

### Option A — Git integration (recommended)

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**,
   pick this repository.
2. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable: `NODE_VERSION` = `24`
3. Save and deploy. Pushes to `main` deploy production; other branches get preview URLs.
4. Project → **Custom domains** → **Set up a custom domain** → `filament.savannabits.com`.
   With `savannabits.com` on Cloudflare DNS, the CNAME is created for you; otherwise add a
   `CNAME filament → <project>.pages.dev` record at your DNS provider.

### Option B — Direct upload with Wrangler

```bash
npx wrangler login
npx wrangler pages project create savannabits-filament-docs --production-branch=main
npm run pages:deploy
```

Then attach the custom domain as in step 4 above.

No secrets are stored in this repository; Wrangler authenticates through `wrangler login`
(or `CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID` in CI).

## License

© Sam Maosa (Savannabits). All rights reserved. Each plugin is governed by the license in
its own repository.
