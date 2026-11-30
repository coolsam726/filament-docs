---
title: Installation
description: Buy Filament Chrome on Anystack, then install coolsam/filament-chrome from its private Composer repository.
sidebar:
  order: 1
---

:::note[Premium plugin]
Filament Chrome is a paid plugin sold through [Anystack](https://anystack.sh). It is **not**
on public Packagist, and its GitHub repository is not an install source.
[Buy a license](https://checkout.anystack.sh/filament-chrome) — Anystack emails you a
**license key**, which is also listed in your [Anystack account](https://auth.anystack.sh).
See [License](/filament-chrome/license/) for the tiers.
:::

<!-- TODO(anystack): confirm the product identifier once the product exists in the Anystack
     dashboard; replace `filament-chrome` in checkout.anystack.sh / *.composer.sh if it differs. -->


## 1. Add the private repository

Every customer uses the same repository URL, `https://filament-chrome.composer.sh`:

```bash
composer config repositories.filament-chrome composer https://filament-chrome.composer.sh
```

This adds the repository to your app’s `composer.json`:

```json
{
  "repositories": {
    "filament-chrome": {
      "type": "composer",
      "url": "https://filament-chrome.composer.sh"
    }
  }
}
```

## 2. Authenticate with your license key

Anystack uses HTTP basic auth. The **username** is the email address you purchased with and
the **password** is your **license key**:

```bash
composer config http-basic.filament-chrome.composer.sh "you@example.com" "YOUR-LICENSE-KEY"
```

This writes an `auth.json` next to your `composer.json`. Add `--global` to store the
credentials in Composer’s home directory for every project on the machine instead.

If your license requires an **activation** (Anystack calls it a *fingerprint* — usually your
production domain), append it to the key with a colon:

```bash
composer config http-basic.filament-chrome.composer.sh "you@example.com" "YOUR-LICENSE-KEY:app.example.com"
```

Activate and revoke fingerprints yourself in your [Anystack account](https://auth.anystack.sh).

:::danger[Never commit `auth.json`]
Add `auth.json` to `.gitignore`. Your license key is a credential — sharing it breaks the
license terms.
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
export COMPOSER_AUTH='{"http-basic":{"filament-chrome.composer.sh":{"username":"you@example.com","password":"YOUR-LICENSE-KEY"}}}'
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
Authentication** settings for `filament-chrome.composer.sh`.

## Renewals and updates

Licenses include one year of updates. When it ends, Composer can still install every release
published during that year, but not later ones. Renew from your
[Anystack account](https://auth.anystack.sh) to receive new releases again.
