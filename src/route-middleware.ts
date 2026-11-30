import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { pluginForRoute } from './plugins.mjs';

/**
 * Scope the sidebar and prev/next links to the plugin being read, so
 * `/filament-chrome/*` never shows another plugin's pages.
 */
export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  const plugin = pluginForRoute(route.id);

  if (!plugin) {
    return;
  }

  const pluginGroup = route.sidebar.find(
    (entry) => entry.type === 'group' && entry.label === plugin.name,
  );

  route.sidebar = [
    {
      type: 'link',
      label: '← All plugins',
      href: '/',
      isCurrent: false,
      badge: undefined,
      attrs: { 'data-all-plugins': '' },
    },
    ...(pluginGroup?.type === 'group' ? pluginGroup.entries : []),
  ];

  const pluginPrefix = `/${plugin.slug}/`;
  const { prev, next } = route.pagination;

  route.pagination = {
    prev: prev?.href.startsWith(pluginPrefix) ? prev : undefined,
    next: next?.href.startsWith(pluginPrefix) ? next : undefined,
  };
});
