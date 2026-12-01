---
title: Installation
description: Install coolsam/filament-chrome from Packagist, publish its assets and register the plugin on a panel.
sidebar:
  order: 1
---

:::note[Open source]
Filament Chrome is free and open source under the [MIT license](/filament-chrome/license/).
It installs from public [Packagist](https://packagist.org/packages/coolsam/filament-chrome)
with no extra Composer repository, credentials or license key. The source is on
[GitHub](https://github.com/coolsam726/filament-chrome).
:::

## 1. Require the package

```bash
composer require coolsam/filament-chrome
```

The service provider is auto-discovered.

## 2. Publish assets

The plugin ships its CSS (base `chrome.css` plus one pack per theme) and `chrome-nav.js` as
Filament assets. Publish them with Filament’s asset command — and again after every package
update:

```bash
php artisan filament:assets
```

Assets are registered **loaded on request**: every pack is published, but only panels that
register `FilamentChromePlugin` link them. Other panels in the same app are unaffected.

## 3. Register the plugin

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

Nothing extra is needed: `composer install` resolves the package from Packagist like any
other dependency, so CI, Laravel Cloud and Forge deployments need no `auth.json` or
`COMPOSER_AUTH` for Filament Chrome. Add `php artisan filament:assets` to your deploy script
(or commit the published assets) so new releases’ CSS and JS are served.

## Updating

```bash
composer update coolsam/filament-chrome
php artisan filament:assets
```

Release notes are on the [Changelog](/filament-chrome/changelog/) and the package’s
[GitHub releases](https://github.com/coolsam726/filament-chrome/releases).
