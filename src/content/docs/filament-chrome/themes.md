---
title: Themes
description: The ten bundled Filament Chrome themes and their layout defaults.
sidebar:
  order: 4
---

Themes are **CSS skins** over Filament’s own layout. Set one with `->theme()`:

```php
use Coolsam\FilamentChrome\Themes\MidnightGlassTheme;

FilamentChromePlugin::make()->theme(MidnightGlassTheme::make());
```

All themes live in the `Coolsam\FilamentChrome\Themes` namespace.

## Gallery

| Soft Floating | Soft Neumorphic |
| --- | --- |
| ![Soft Floating theme](/images/filament-chrome/theme-soft-floating.png) | ![Soft Neumorphic theme](/images/filament-chrome/theme-soft-neumorphic.png) |

| Neo Brutalist | Navy Sidebar |
| --- | --- |
| ![Neo Brutalist theme](/images/filament-chrome/theme-neo-brutalist.png) | ![Navy Sidebar theme](/images/filament-chrome/theme-navy-sidebar.png) |

| Warm Forest Editorial | Obsidian |
| --- | --- |
| ![Warm Forest Editorial theme](/images/filament-chrome/theme-warm-forest.png) | ![Obsidian theme](/images/filament-chrome/theme-obsidian.png) |

| Shamar | Default |
| --- | --- |
| ![Shamar theme](/images/filament-chrome/theme-shamar.png) | ![Default theme](/images/filament-chrome/theme-default.png) |

## Bundled themes

| Theme | `id()` | `base()` | Look |
|-------|--------|----------|------|
| `DefaultTheme` | `default` | `both` | Stock Filament plus chrome navigation plumbing. |
| `ShamarTheme` | `shamar` | `both` | Flat primary-tinted chrome, Poppins / Outfit, accent treeline (primary `#F1511B`, accent `#286291`). |
| `HarborTheme` | `harbor` | `both` | Sample alternate full chrome. |
| `ObsidianTheme` | `obsidian` | `dark` | Linear-style dark design with an invented light twin. |
| `SoftFloatingTheme` | `soft-floating` | `light` | Soft UI floating sidebar (periwinkle light, Soft Floating dark panel). |
| `SoftNeumorphicTheme` | `soft-neumorphic` | `both` | Floating shell with neumorphic dual elevate / inset press shadows. |
| `MidnightGlassTheme` | `midnight-glass` | `both` | Docked shell with hairline borders and glass panels (violet). |
| `NeoBrutalistTheme` | `neo-brutalist` | `both` | Yellow rail, hard borders and zero-blur offset shadows, Space Grotesk (pink). |
| `NavySidebarTheme` | `navy-sidebar` | `both` | Navy rail with a light workspace, continuous sidebar-through-topbar seam. |
| `WarmForestEditorialTheme` | `warm-forest-editorial` | `both` | Forest rail with a cream workspace, Georgia serif, pill search. |

`base()` names the Filament mode the theme’s design tokens describe (`dark`, `light`, or
`both` for intentionally dual themes). Every bundled theme still styles the opposite mode.

```php
use Coolsam\FilamentChrome\Themes\NavySidebarTheme;
use Coolsam\FilamentChrome\Themes\NeoBrutalistTheme;
use Coolsam\FilamentChrome\Themes\ObsidianTheme;
use Coolsam\FilamentChrome\Themes\SoftFloatingTheme;
use Coolsam\FilamentChrome\Themes\SoftNeumorphicTheme;
use Coolsam\FilamentChrome\Themes\WarmForestEditorialTheme;

->theme(ObsidianTheme::make())            // dark design + light twin
->theme(SoftFloatingTheme::make())        // soft floating light + dark panel
->theme(SoftNeumorphicTheme::make())      // float + dual/inset shadows
->theme(NeoBrutalistTheme::make())        // yellow rail + hard shadows
->theme(NavySidebarTheme::make())         // navy sidebar + light workspace
->theme(WarmForestEditorialTheme::make()) // forest rail + cream
```

## Theme layout defaults

Themes may prefer a navigation layout. These apply only when the plugin does **not** set the
value explicitly (and the user has not overridden it in the theme switcher).

| Theme | `defaultNavigationType()` | `defaultSideNavMode()` | `defaultTreeline()` |
|-------|---------------------------|------------------------|---------------------|
| `SoftFloatingTheme` | `Side` | `Accordion` | `null` (→ on) |
| `SoftNeumorphicTheme` | `Side` | `Accordion` | `null` (→ on) |
| `MidnightGlassTheme` | `Side` | `Accordion` | `null` (→ on) |
| `NeoBrutalistTheme` | `Side` | `Accordion` | `null` (→ on) |
| `NavySidebarTheme` | `Side` | `Accordion` | `null` (→ on) |
| `WarmForestEditorialTheme` | `Side` | `Accordion` | `null` (→ on) |
| `DefaultTheme` | `Side` | `Static` | `null` (→ off) |
| `ShamarTheme` | `AppInverse` | `null` | `null` |
| `HarborTheme`, `ObsidianTheme` | `null` | `null` | `null` |

`null` means “no preference”: the package defaults (`App` + `Accordion`, treeline following
the side-nav mode) apply.

## Brand colors over themes

Plugin `->primary()` / `->accent()` always win over a theme’s color tokens, so any theme can
be re-branded. See [Branding colors](/filament-chrome/branding/).

To build your own, see [Custom themes](/filament-chrome/custom-themes/).
