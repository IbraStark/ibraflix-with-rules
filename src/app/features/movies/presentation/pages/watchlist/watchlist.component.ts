import { Component, inject, ChangeDetectionStrategy } from '@angular/core';

import { WatchlistService } from '@shared/services/watchlist.service';
import { HeaderComponent } from '@shared/components/layout/header/header.component';
import { EmptyStateComponent } from '@shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-watchlist',
  imports: [HeaderComponent, EmptyStateComponent],
  template: `
    <app-header />
    <div class="pt-16 min-h-screen bg-netflix-black">
      <div class="container mx-auto px-4 py-8">
        <h1 class="text-3xl font-bold mb-8">My Watchlist</h1>
        @if (watchlistItems().length === 0) {
          <app-empty-state
            title="Your watchlist is empty"
            message="Start adding movies and TV shows to your watchlist to see them here."
          />
        } @else {
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            @for (item of watchlistItems(); track item.id) {
              <div class="group relative cursor-pointer">
                <div class="relative overflow-hidden rounded-lg bg-netflix-gray aspect-[2/3]">
                  @if (item.posterPath) {
                    <img
                      [src]="getImageUrl(item.posterPath)"
                      [alt]="item.title"
                      class="w-full h-full object-cover"
                      loading="lazy"
                    />
                  } @else {
                    <div class="w-full h-full flex items-center justify-center text-gray-500">
                      No Image
                    </div>
                  }
                  <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div class="absolute bottom-0 left-0 right-0 p-4">
                      <h3 class="text-white font-semibold text-sm mb-1 line-clamp-2">{{ item.title }}</h3>
                      <div class="flex items-center gap-2">
                        <span class="text-yellow-400 text-xs">★</span>
                        <span class="text-white text-xs">{{ item.voteAverage.toFixed(1) }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            }
          </div>
        }
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class WatchlistComponent {
  private watchlistService = inject(WatchlistService);

  watchlistItems = this.watchlistService.getWatchlist();

  getImageUrl(path: string | null): string {
    if (!path) return '/assets/placeholder-poster.jpg';
    return `https://image.tmdb.org/t/p/w500${path}`;
  }
}
