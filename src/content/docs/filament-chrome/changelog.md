---
title: Changelog
description: Notable changes to coolsam/filament-chrome.
sidebar:
  order: 9
---

The authoritative changelog is `CHANGELOG.md`, shipped inside the package. Releases are
tagged on [GitHub](https://github.com/coolsam726/filament-chrome/releases) and published to
[Packagist](https://packagist.org/packages/coolsam/filament-chrome); there is no tagged
release yet.

## Unreleased

### Changed — licensing and distribution

- Filament Chrome stays free and open source under the [MIT license](/filament-chrome/license/).
  The short-lived commercial license and private-registry distribution were withdrawn before
  any release.
- Install from public Packagist with `composer require coolsam/filament-chrome` — no extra
  repository, credentials or license key. See [Installation](/filament-chrome/installation/).

### Added

- Navigation shorthands: `navigationTypeSide()`, `navigationTypeTop()`, `navigationTypeApp()`,
  `navigationTypeAppInverse()`, `sideNavModeAccordion()`, `sideNavModeStatic()`
  ([#23](https://github.com/coolsam726/filament-chrome/pull/23)).
- [Theme switcher](/filament-chrome/theme-switcher/):
  `->themeSwitcher(false|array $themes = ThemeSwitcher::BUNDLED_THEMES)` with theme, light /
  dark color and navigation overrides; trigger hook configurable via
  `->themeSwitcherRenderHook()`; per-panel session + encrypted cookie persistence; auto-apply
  on close ([#23](https://github.com/coolsam726/filament-chrome/pull/23)).
- `getConfiguredTheme()`, `getDefaultTheme()`, `getResolvedPrimary()`, `getResolvedAccent()`,
  `brandingCss()` on the plugin; package translations (`filament-chrome::theme-switcher.*`).

### Changed

- `getTheme()` returns the active theme (the switcher choice when enabled); navigation type,
  side-nav mode and treeline defaults follow the active theme.
- Chrome nav uses stock-like `<ul>` / `<li>` nesting so plugin child-combinator selectors
  match; stock Filament class names and the navigation contract (badges, SPA links,
  extra attributes, collapsible groups) are preserved
  ([#21](https://github.com/coolsam726/filament-chrome/pull/21)).
- CI covers Laravel 11–13 and Filament ^4 / ^5 (Laravel 13 on PHP 8.3–8.5).

### Fixed

- Collapsed desktop rail keeps navigation badges visible
  ([#22](https://github.com/coolsam726/filament-chrome/pull/22)).
- App Inverse empty secondary / Top offcanvas: sidebar collapse chevrons hidden and topbar
  brand ink corrected on dark-rail themes.
- Treeline ticks and nested sidebar gaps after the `<li>` restructure.
- Soft Neumorphic shadow, topbar and asset publishing fixes.
- Collapsed-rail flyout regression guards.

### Initial release

- Filament v4 / v5 chrome plugin with themes, navigation modes and branding overrides.
- Themes: `DefaultTheme`, `ShamarTheme`, `HarborTheme`, `ObsidianTheme`, `SoftFloatingTheme`,
  `SoftNeumorphicTheme`, `MidnightGlassTheme`, `NeoBrutalistTheme`, `NavySidebarTheme`,
  `WarmForestEditorialTheme`.
- `ChromeTheme::base()` and optional theme `defaultNavigationType()` / `defaultSideNavMode()` /
  `defaultTreeline()`.
- Navigation types Side, Top, App and App Inverse with Accordion / Static side-nav modes and
  optional treelines.
