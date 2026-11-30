---
title: Installation
description: Buy Filament Chrome on Privato, then install coolsam/filament-chrome from the private Savannabits Composer registry.
sidebar:
  order: 1
---

:::note[Premium plugin]
Filament Chrome is a paid plugin sold through [Privato](https://privato.pub). It is **not**
on public Packagist, and its GitHub repository is not an install source.
[Buy a license](https://privato.pub/packages/coolsam/filament-chrome) — Privato emails you a
**license key**, which is also listed in the
[customer portal](https://savannabits.privato.pub/p). See
[License](/filament-chrome/license/) for the tiers.
:::

<!-- TODO(privato): confirm the team slug (`savannabits`) and the package page path once the
     package exists in Privato; replace them here if they differ. -->

## 1. Add the private repository

Every Savannabits plugin is served from the same registry,
`https://savannabits.privato.pub/composer`:

```bash
composer config repositories.savannabits composer https://savannabits.privato.pub/composer
```

This adds the repository to your app’s `composer.json`:

```json
{
  "repositories": {
    "savannabits": {
      "type": "composer",
      "url": "https://savannabits.privato.pub/composer"
    }
  }
}
```

## 2. Authenticate with your license key

Privato uses HTTP basic auth on the registry host. The **username** is the email address you
purchased with and the **password** is your **license key**:

```bash
composer config --auth http-basic.savannabits.privato.pub "you@example.com" "YOUR-LICENSE-KEY"
```

This writes an `auth.json` next to your `composer.json`. Add `--global` to store the
credentials in Composer’s home directory for every project on the machine instead.

:::danger[Never commit `auth.json`]
Add `auth.json` to `.gitignore`. Your license key is a credential — sharing it breaks the
license terms. If a key leaks, roll a new one from the
[customer portal](https://savannabits.privato.pub/p); the old key stops working immediately.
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
variable (a GitHub Actions secret, Laravel Cloud / Forge environment variable, etc.):

```bash
export COMPOSER_AUTH='{"http-basic":{"savannabits.privato.pub":{"username":"you@example.com","password":"YOUR-LICENSE-KEY"}}}'
composer install --no-dev --prefer-dist
```

In GitHub Actions, store the JSON as a secret and expose it to the install step:

```yaml
- name: Install dependencies
  run: composer install --no-interaction --prefer-dist
  env:
    COMPOSER_AUTH: ${{ secrets.COMPOSER_AUTH }}
```

On Laravel Forge you can instead add the credentials under the server’s **Composer Package
Authentication** settings for `savannabits.privato.pub`.

## Renewals and updates

Licenses include one year of updates. When it ends, Composer can still install every release
published during that year, but not later ones. Renew to receive new releases again; your
licenses and receipts are in the [customer portal](https://savannabits.privato.pub/p).
