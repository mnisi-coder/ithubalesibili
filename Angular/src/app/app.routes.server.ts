import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'subject/:subjectName',
    renderMode: RenderMode.Server
  },
  {
    path: 'papers/:subjectName/:year',
    renderMode: RenderMode.Server
  },
  {
    path: 'centre/:slug',
    renderMode: RenderMode.Server
  },
  {
    path: 'tutors',
    renderMode: RenderMode.Server
  },
  {
    path: 'tutors/:slug',
    renderMode: RenderMode.Server
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
