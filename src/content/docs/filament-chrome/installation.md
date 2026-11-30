---
title: Installation
description: Install coolsam/filament-chrome from its private Composer repository and publish its assets.
sidebar:
  order: 1
---

:::note[Premium plugin]
Filament Chrome is a paid plugin. A license is required to install and use it in production —
see [License](/filament-chrome/license/). Your purchase confirmation includes your
**license key** and the **private Composer repository URL**.
:::

## 1. Add the private repository

Filament Chrome is not published on public Packagist. Add the repository URL from your
purchase to your app’s `composer.json`:

```json
{
  "repositories": [
    {
      "type": "composer",
      "url": "https://<repository-url-from-your-purchase>"
    }
  ]
}
```

or from the command line:

```bash
composer config repositories.filament-chrome composer https://<repository-url-from-your-purchase>
```

## 2. Authenticate

Store your credentials with Composer’s HTTP basic auth. The exact username / password pair
is shown with your license (commonly your purchase email and license key):

```bash
composer config http-basic.<repository-host> "your-email@example.com" "your-license-key"
```

This writes an `auth.json` next to your `composer.json`.

:::danger[Never commit `auth.json`]
Add `auth.json` to `.gitignore`, or pass `--global` to store the credentials in Composer’s
home directory instead.
:::

## 3. Require the package

```bash
composer require coolsam/filament-chrome
```

The service provider is auto-discovered.

## 4. Publish assets

The plugin ships its CSS (base `chrome.css` plus one pack per theme) and `chrome-nav.js` as
Filament assets. Publish them with Filament’s asset command — and again after every package
update:

```bash
php artisan filament:assets
```

Assets are registered **loaded on request**: every pack is published, but only panels that
register `FilamentChromePlugin` link them. Other panels in the same app are unaffected.

## 5. Register the plugin

Add the plugin to a panel provider:

```php
use Coolsam\FilamentChrome\FilamentChromePlugin;
use Filament\Panel;

public function panel(Panel $panel): Panel
{
    return $panel
        // ...
        ->plugin(FilamentChromePlugin::make());
}
```

With no further configuration the panel uses `DefaultTheme` (stock Filament look with chrome
navigation plumbing), which prefers **Side** navigation with **Static** groups.

Continue with [Plugin setup](/filament-chrome/plugin-setup/) for the full fluent API.

## CI and deployments

Provide the same credentials without committing them through the `COMPOSER_AUTH` environment
variable (a GitHub Actions secret, Forge / Laravel Cloud environment variable, etc.):

```bash
export COMPOSER_AUTH='{"http-basic":{"<repository-host>":{"username":"your-email@example.com","password":"your-license-key"}}}'
composer install --no-dev --prefer-dist
```

Bearer-token repositories use the same mechanism with `"bearer": {"<repository-host>": "token"}`
instead of `http-basic`.
