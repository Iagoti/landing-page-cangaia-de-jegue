import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Listagens de vídeos/fotos são lidas do manifest em tempo de execução, então
  // são renderizadas só no cliente (evita "congelar" a lista no HTML pré-renderizado).
  {
    path: 'videos',
    renderMode: RenderMode.Client
  },
  {
    path: 'fotos',
    renderMode: RenderMode.Client
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
