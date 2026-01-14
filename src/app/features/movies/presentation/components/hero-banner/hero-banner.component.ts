import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MovieEntity } from '@features/movies/core/entities/movie.entity';
import { TvShowEntity } from '@features/movies/core/entities/tv-show.entity';
import { ContentType } from '@features/movies/core/entities/content.entity';
import { getBackdropUrl } from '@shared/utils/image.utils';
import { formatRating, getRatingColor } from '@shared/utils/rating.utils';
import { getYear } from '@shared/utils/date.utils';
import { ButtonComponent } from '@shared/components/button/button.component';

@Component({
  selector: 'app-hero-banner',
  imports: [RouterLink, ButtonComponent],
  template: `
    <div class="relative h-[80vh] min-h-[500px] flex items-end">
      @if (content()) {
        <div
          class="absolute inset-0 bg-cover bg-center"
          [style.background-image]="'url(' + getBackdropUrl(content()!.backdropPath) + ')'"
        >
          <div class="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent"></div>
          <div class="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        </div>
        <div class="relative z-10 container mx-auto px-4 pb-16 max-w-3xl">
          <h1 class="text-5xl md:text-6xl font-bold mb-4">{{ getTitle() }}</h1>
          <div class="flex items-center gap-4 mb-4 flex-wrap">
            <span [class]="getRatingColor(content()!.voteAverage)" class="font-semibold">
              ⭐ {{ formatRating(content()!.voteAverage) }}
            </span>
            <span class="text-gray-300">{{ getYear(getReleaseDate()) }}</span>
            @if (getRuntime()) {
              <span class="text-gray-300">{{ getRuntime() }}</span>
            }
          </div>
          <p class="text-lg text-gray-300 mb-6 line-clamp-3">{{ content()!.overview }}</p>
          <div class="flex gap-4">
            <app-button (onClick)="onPlay.emit()" variant="primary" size="lg">
              ▶ Play
            </app-button>
            <a [routerLink]="getDetailsRoute()">
              <app-button variant="secondary" size="lg">
                ℹ️ More Info
              </app-button>
            </a>
          </div>
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroBannerComponent {
  content = input<MovieEntity | TvShowEntity | null>(null);
  contentType = input<ContentType>('movie');
  onPlay = output<void>();

  getTitle(): string {
    const item = this.content();
    if (!item) return '';
    return 'title' in item ? item.title : item.name;
  }

  getBackdropUrl(path: string | null): string {
    return getBackdropUrl(path, 'w1280');
  }

  formatRating(rating: number): string {
    return formatRating(rating);
  }

  getRatingColor(rating: number): string {
    return getRatingColor(rating);
  }

  getYear(dateString: string): string {
    return getYear(dateString);
  }

  getReleaseDate(): string {
    const item = this.content();
    if (!item) return '';
    return 'releaseDate' in item ? item.releaseDate : item.firstAirDate;
  }

  getRuntime(): string | null {
    const item = this.content();
    if (!item) return null;
    if ('runtime' in item && item.runtime) {
      const hours = Math.floor(item.runtime / 60);
      const mins = item.runtime % 60;
      return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
    }
    return null;
  }

  getDetailsRoute(): string[] {
    const contentType = this.contentType();
    const id = this.content()?.id;
    if (!id) return ['/'];
    return contentType === 'movie' ? ['/movie', id.toString()] : ['/tv', id.toString()];
  }
}
