import { RenderMode, ServerRoute } from '@angular/ssr';
import { PROPERTIES } from './core/data/properties-data';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  {
    path: 'imoveis/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => PROPERTIES.map((p) => ({ slug: p.slug })),
  },
  { path: '**', renderMode: RenderMode.Server },
];
