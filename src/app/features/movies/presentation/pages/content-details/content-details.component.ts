import { Component, DestroyRef, inject, OnInit, signal, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { GetContentDetailsUseCase } from '@features/movies/core/use-cases/get-content-details.use-case';
import { GetContentCastUseCase } from '@features/movies/core/use-cases/get-content-cast.use-case';
import { GetContentVideosUseCase } from '@features/movies/core/use-cases/get-content-videos.use-case';
import { GetSimilarContentUseCase } from '@features/movies/core/use-cases/get-similar-content.use-case';
import { MovieEntity } from '@features/movies/core/entities/movie.entity';
import { TvShowEntity } from '@features/movies/core/entities/tv-show.entity';
import { CastEntity } from '@features/movies/core/entities/cast.entity';
import { VideoEntity } from '@features/movies/core/entities/video.entity';
import { PaginatedResponse } from '@features/movies/core/entities/search-filters.entity';
import { getBackdropUrl, getImageUrl } from '@shared/utils/image.utils';
import { formatRating, getRatingColor } from '@shared/utils/rating.utils';
import { formatDate, getYear } from '@shared/utils/date.utils';
import { HeaderComponent } from '@shared/components/layout/header/header.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { SpinnerComponent } from '@shared/components/spinner/spinner.component';
import { ErrorStateComponent } from '@shared/components/error-state/error-state.component';
import { GenreTagsComponent } from '../../components/genre-tags/genre-tags.component';
import { CastListComponent } from '../../components/cast-list/cast-list.component';
import { VideoPlayerComponent } from '../../components/video-player/video-player.component';
import { ContentSliderComponent } from '../../components/content-slider/content-slider.component';
import { WatchlistService } from '@shared/services/watchlist.service';

@Component({
  selector: 'app-content-details',
  imports: [
    HeaderComponent,
    ButtonComponent,
    SpinnerComponent,
    ErrorStateComponent,
    GenreTagsComponent,
    CastListComponent,
    VideoPlayerComponent,
    ContentSliderComponent,
    RouterLink,
  ],
  template: `
    <app-header />
    <div class="pt-16">
      @if (isLoading()) {
        <app-spinner />
      } @else if (error()) {
        <app-error-state (onRetry)="loadContent()" />
      } @else if (content()) {
        <div class="relative">
          <div
            class="absolute inset-0 h-[60vh] bg-cover bg-center"
            [style.background-image]="'url(' + getBackdropUrl(content()!.backdropPath) + ')'"
          >
            <div class="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
          </div>
          <div class="relative z-10 container mx-auto px-4 py-8">
            <div class="flex flex-col md:flex-row gap-8 max-w-6xl">
              <div class="flex-shrink-0">
                <img
                  [src]="getImageUrl(content()!.posterPath)"
                  [alt]="getTitle()"
                  class="w-64 rounded-lg shadow-2xl"
                />
              </div>
              <div class="flex-1">
                <div class="mb-4">
                  <a routerLink="/" class="text-gray-400 hover:text-white mb-4 inline-block">← Back</a>
                </div>
                <h1 class="text-4xl md:text-5xl font-bold mb-4">{{ getTitle() }}</h1>
                <div class="flex items-center gap-4 mb-4 flex-wrap">
                  <span [class]="getRatingColor(content()!.voteAverage)" class="font-semibold">
                    ⭐ {{ formatRating(content()!.voteAverage) }}
                  </span>
                  <span class="text-gray-300">{{ getYear(getReleaseDate()) }}</span>
                  @if (getRuntime()) {
                    <span class="text-gray-300">{{ getRuntime() }}</span>
                  }
                </div>
                @if (content()!.genres && content()!.genres!.length > 0) {
                  <app-genre-tags [genres]="content()!.genres!" class="mb-4" />
                }
                <p class="text-lg text-gray-300 mb-6">{{ content()!.overview }}</p>
                <div class="flex gap-4">
                  <app-button (onClick)="toggleWatchlist()" variant="primary" size="lg">
                    {{ isInWatchlist() ? '❤️ Remove from List' : '🤍 Add to List' }}
                  </app-button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="container mx-auto px-4 py-8">
          @if (cast().length > 0) {
            <app-cast-list [cast]="cast()" />
          }
          @if (trailer()) {
            <app-video-player [video]="trailer()" />
          }
          @if (similarContent().length > 0) {
            <app-content-slider
              title="Similar Content"
              [items]="similarContent()"
              [contentType]="contentType()"
            />
          }
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ContentDetailsComponent implements OnInit {
  private destroyRef = inject(DestroyRef);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private getContentDetailsUseCase = inject(GetContentDetailsUseCase);
  private getContentCastUseCase = inject(GetContentCastUseCase);
  private getContentVideosUseCase = inject(GetContentVideosUseCase);
  private getSimilarContentUseCase = inject(GetSimilarContentUseCase);
  private watchlistService = inject(WatchlistService);

  isLoading = signal(true);
  error = signal(false);
  content = signal<MovieEntity | TvShowEntity | null>(null);
  cast = signal<CastEntity[]>([]);
  trailer = signal<VideoEntity | null>(null);
  similarContent = signal<(MovieEntity | TvShowEntity)[]>([]);
  contentType = signal<'movie' | 'tv'>('movie');

  ngOnInit(): void {
    this.route.params.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const type = this.route.snapshot.url[0]?.path;
      this.contentType.set(type === 'tv' ? 'tv' : 'movie');
      this.loadContent();
    });
  }

  loadContent(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const type = this.contentType();
    if (!id) {
      this.router.navigate(['/']);
      return;
    }

    this.isLoading.set(true);
    this.error.set(false);

    if (type === 'movie') {
      this.getContentDetailsUseCase.executeMovie(id)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (content: MovieEntity) => {
            this.content.set(content);
            this.loadAdditionalData(id, type);
          },
          error: () => {
            this.error.set(true);
            this.isLoading.set(false);
          },
        });
    } else {
      this.getContentDetailsUseCase.executeTvShow(id)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (content: TvShowEntity) => {
            this.content.set(content);
            this.loadAdditionalData(id, type);
          },
          error: () => {
            this.error.set(true);
            this.isLoading.set(false);
          },
        });
    }
  }

  loadAdditionalData(id: number, type: 'movie' | 'tv'): void {
    if (type === 'movie') {
      this.getContentCastUseCase.executeMovie(id)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (response: { cast: CastEntity[] }) => this.cast.set(response.cast.slice(0, 10)),
          error: () => {},
        });

      this.getContentVideosUseCase.executeMovie(id)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (response: { results: VideoEntity[] }) => {
            const trailer = response.results.find((v) => v.type === 'Trailer' && v.site === 'YouTube');
            this.trailer.set(trailer || null);
          },
          error: () => {},
        });

      this.getSimilarContentUseCase.executeMovie(id)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (response: PaginatedResponse<MovieEntity>) => {
            this.similarContent.set(response.results.slice(0, 20));
            this.isLoading.set(false);
          },
          error: () => {
            this.isLoading.set(false);
          },
        });
    } else {
      this.getContentCastUseCase.executeTvShow(id)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (response: { cast: CastEntity[] }) => this.cast.set(response.cast.slice(0, 10)),
          error: () => {},
        });

      this.getContentVideosUseCase.executeTvShow(id)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (response: { results: VideoEntity[] }) => {
            const trailer = response.results.find((v) => v.type === 'Trailer' && v.site === 'YouTube');
            this.trailer.set(trailer || null);
          },
          error: () => {},
        });

      this.getSimilarContentUseCase.executeTvShow(id)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (response: PaginatedResponse<TvShowEntity>) => {
            this.similarContent.set(response.results.slice(0, 20));
            this.isLoading.set(false);
          },
          error: () => {
            this.isLoading.set(false);
          },
        });
    }
  }

  getTitle(): string {
    const item = this.content();
    if (!item) return '';
    return 'title' in item ? item.title : item.name;
  }

  getBackdropUrl(path: string | null): string {
    return getBackdropUrl(path, 'w1280');
  }

  getImageUrl(path: string | null): string {
    return getImageUrl(path, 'w500');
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

  isInWatchlist(): boolean {
    const content = this.content();
    if (!content) return false;
    return this.watchlistService.isInWatchlist(content.id, this.contentType());
  }

  toggleWatchlist(): void {
    const content = this.content();
    if (!content) return;
    const type = this.contentType();
    if (this.isInWatchlist()) {
      this.watchlistService.removeFromWatchlist(content.id, type);
    } else {
      this.watchlistService.addToWatchlist(content, type);
    }
  }
}
