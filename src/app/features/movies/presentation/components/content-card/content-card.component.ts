import { Component, inject, input, output, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MovieEntity } from '@features/movies/core/entities/movie.entity';
import { TvShowEntity } from '@features/movies/core/entities/tv-show.entity';
import { ContentType } from '@features/movies/core/entities/content.entity';
import { getImageUrl } from '@shared/utils/image.utils';
import { formatRating } from '@shared/utils/rating.utils';
import { WatchlistService } from '@shared/services/watchlist.service';

@Component({
  selector: 'app-content-card',
  imports: [RouterLink],
  template: `
    <div class="group relative cursor-pointer" (click)="onClick.emit()">
      <a [routerLink]="getRoute()" class="block">
        <div class="relative overflow-hidden rounded-lg bg-netflix-gray aspect-[2/3] transition-transform duration-300 group-hover:scale-105">
          @if (content().posterPath) {
            <img
              [src]="getImageUrl(content().posterPath)"
              [alt]="getTitle()"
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
              <h3 class="text-white font-semibold text-sm mb-1 line-clamp-2">{{ getTitle() }}</h3>
              <div class="flex items-center gap-2">
                <span class="text-yellow-400 text-xs">★</span>
                <span class="text-white text-xs">{{ formatRating(content().voteAverage) }}</span>
              </div>
            </div>
          </div>
          @if (showWatchlistButton()) {
            <button
              (click)="toggleWatchlist($event)"
              class="absolute top-2 right-2 p-2 bg-black/60 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
              [attr.aria-label]="isInWatchlist() ? 'Remove from watchlist' : 'Add to watchlist'"
            >
              @if (isInWatchlist()) {
                <span class="text-red-500">❤️</span>
              } @else {
                <span class="text-white">🤍</span>
              }
            </button>
          }
        </div>
      </a>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContentCardComponent {
  content = input.required<MovieEntity | TvShowEntity>();
  contentType = input.required<ContentType>();
  showWatchlistButton = input<boolean>(true);
  onClick = output<void>();

  private watchlistService = inject(WatchlistService);

  getTitle(): string {
    const item = this.content();
    return 'title' in item ? item.title : item.name;
  }

  getImageUrl(path: string | null): string {
    return getImageUrl(path, 'w500');
  }

  formatRating(rating: number): string {
    return formatRating(rating);
  }

  getRoute(): string[] {
    const contentType = this.contentType();
    const id = this.content().id;
    return contentType === 'movie' ? ['/movie', id.toString()] : ['/tv', id.toString()];
  }

  isInWatchlist(): boolean {
    return this.watchlistService.isInWatchlist(this.content().id, this.contentType());
  }

  toggleWatchlist(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    const content = this.content();
    const contentType = this.contentType();
    if (this.isInWatchlist()) {
      this.watchlistService.removeFromWatchlist(content.id, contentType);
    } else {
      this.watchlistService.addToWatchlist(content, contentType);
    }
  }
}
