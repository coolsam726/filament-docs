---
title: Installation
description: Buy Filament Chrome on Privato, then install coolsam/filament-chrome from the private Savannabits Composer registry.
sidebar:
  order: 1
---

:::note[Premium plugin]
Filament Chrome is a paid plugin sold through [Privato](https://privato.pub). It is **not**
on public Packagist, and its GitHub repository is not an install source.
[Buy a license](https://coolsam.privato.pub/portal/filament-chrome/checkout) — Privato emails you a
**license key**, which is also listed in the
[customer portal](https://coolsam.privato.pub/portal). See
[License](/filament-chrome/license/) for the tiers.
:::
## 1. Add the private repository

Premium Savannabits plugins (including Filament Chrome) share the same Privato registry,
`https://coolsam.privato.pub/composer`. Open source plugins are not on this registry — they
install from public Packagist with a normal `composer require`.

```bash
composer config repositories.coolsam composer https://coolsam.privato.pub/composer
```

This adds the repository to your app’s `composer.json`:

```json
{
  "repositories": {
    "coolsam": {
      "type": "composer",
      "url": "https://coolsam.privato.pub/composer"
    }
  }
}
```

## 2. Authenticate with your license key

Privato uses HTTP basic auth on the registry host. The **username** is the email address you
purchased with and the **password** is your **license key**:

```bash
composer config --auth http-basic.coolsam.privato.pub "you@example.com" "YOUR-LICENSE-KEY"
```

This writes an `auth.json` next to your `composer.json`. Add `--global` to store the
credentials in Composer’s home directory for every project on the machine instead.

:::danger[Never commit `auth.json`]
Add `auth.json` to `.gitignore`. Your license key is a credential — sharing it breaks the
license terms. If a key leaks, roll a new one from the
[customer portal](https://coolsam.privato.pub/portal); the old key stops working immediately.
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
export COMPOSER_AUTH='{"http-basic":{"coolsam.privato.pub":{"username":"you@example.com","password":"YOUR-LICENSE-KEY"}}}'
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
Authentication** settings for `coolsam.privato.pub`.

## Renewals and updates

Licenses include one year of updates. When it ends, Composer can still install every release
published during that year, but not later ones. Renew to receive new releases again; your
licenses and receipts are in the [customer portal](https://coolsam.privato.pub/portal).
