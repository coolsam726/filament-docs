// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import almasixTheme from '@almasix/starlight-theme';
import starlightImageZoom from 'starlight-image-zoom';
import { plugins } from './src/plugins.mjs';

export default defineConfig({
  site: 'https://filament.savannabits.com',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    starlight({
      title: 'Savannabits Filament',
      description: 'Documentation for Filament plugins by Savannabits (coolsam).',
      logo: {
        light: './src/assets/savannabits-banner.svg',
        dark: './src/assets/savannabits-banner.svg',
        alt: 'Savannabits',
        replacesTitle: true,
      },
      favicon: '/favicon.svg',
      components: {
        Hero: './src/components/HomeHero.astro',
        SiteTitle: './src/components/SiteTitle.astro',
        // Override almasix ThemeSelect/Header: Starlight 0.43 dropped #theme-icons /
        // updatePickers, which left the theme button empty. Keep toggle always visible.
        ThemeSelect: './src/components/ThemeSelect.astro',
        Header: './src/components/Header.astro',
        // Patched image zoom (Esc / backdrop re-entrancy); replaces starlight-image-zoom’s override.
        MarkdownContent: './src/components/MarkdownContent.astro',
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/coolsam726' },
      ],
      plugins: [
        almasixTheme({
          github: 'coolsam726/filament-docs',
          product: 'Filament',
          hubUrl: 'https://filament.savannabits.com',
        }),
        // Click-to-zoom lightbox for Markdown/MDX screenshots (<dialog>, Esc / backdrop).
        starlightImageZoom(),
      ],
      // Site-specific CSS only — theme CSS is injected by @almasix/starlight-theme.
      customCss: ['./src/styles/savannabits.css'],
      editLink: {
        baseUrl: 'https://github.com/coolsam726/filament-docs/edit/main/',
      },
      lastUpdated: true,
      routeMiddleware: './src/route-middleware.ts',
      sidebar: plugins.map((plugin) => ({
        label: plugin.name,
        items: [{ autogenerate: { directory: plugin.slug } }],
      })),
    }),
  ],
});
