import { environment } from '@env/environment';

export function getImageUrl(path: string | null, size: 'w200' | 'w300' | 'w500' | 'w780' | 'w1280' | 'original' = 'w500'): string {
  if (!path) {
    return '/assets/placeholder-poster.jpg';
  }
  return `${environment.tmdbImageBaseUrl}/${size}${path}`;
}

export function getBackdropUrl(path: string | null, size: 'w300' | 'w780' | 'w1280' | 'original' = 'w1280'): string {
  if (!path) {
    return '/assets/placeholder-backdrop.jpg';
  }
  return `${environment.tmdbImageBaseUrl}/${size}${path}`;
}

export function getProfileImageUrl(path: string | null, size: 'w45' | 'w185' | 'h632' | 'original' = 'w185'): string {
  if (!path) {
    return '/assets/placeholder-profile.jpg';
  }
  return `${environment.tmdbImageBaseUrl}/${size}${path}`;
}
