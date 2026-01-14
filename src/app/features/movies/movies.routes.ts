import { Routes } from '@angular/router';

export default [
  {
    path: 'movie/:id',
    loadComponent: () => import('./presentation/pages/content-details/content-details.component'),
  },
  {
    path: 'tv/:id',
    loadComponent: () => import('./presentation/pages/content-details/content-details.component'),
  },
] as Routes;
