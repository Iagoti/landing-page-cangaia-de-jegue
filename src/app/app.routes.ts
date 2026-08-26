import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home-page/home-page').then((m) => m.HomePage),
    title: 'Cavalgada Cangaia de Jegue',
  },
  {
    path: 'videos',
    loadComponent: () => import('./pages/videos-page/videos-page').then((m) => m.VideosPage),
    title: 'Vídeos — Cavalgada Cangaia de Jegue',
  },
  {
    path: 'fotos',
    loadComponent: () => import('./pages/fotos-page/fotos-page').then((m) => m.FotosPage),
    title: 'Fotos — Cavalgada Cangaia de Jegue',
  },
];
