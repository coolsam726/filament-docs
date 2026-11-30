// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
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
        src: './src/assets/logo.svg',
        replacesTitle: false,
      },
      favicon: '/favicon.svg',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/coolsam726' },
      ],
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
