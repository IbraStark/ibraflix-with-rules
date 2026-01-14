import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/movies/presentation/pages/dashboard/dashboard.component'),
  },
  {
    path: 'browse',
    loadComponent: () => import('./features/movies/presentation/pages/browse/browse.component'),
  },
  {
    path: 'search',
    loadComponent: () => import('./features/movies/presentation/pages/search/search.component'),
  },
  {
    path: 'watchlist',
    loadComponent: () => import('./features/movies/presentation/pages/watchlist/watchlist.component'),
  },
  {
    path: 'profile',
    loadComponent: () => import('./features/movies/presentation/pages/profile/profile.component'),
  },
  {
    path: 'movie/:id',
    loadComponent: () => import('./features/movies/presentation/pages/content-details/content-details.component'),
  },
  {
    path: 'tv/:id',
    loadComponent: () => import('./features/movies/presentation/pages/content-details/content-details.component'),
  },
];
