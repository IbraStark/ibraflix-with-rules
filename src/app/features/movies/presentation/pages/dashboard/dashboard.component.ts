import { Component, DestroyRef, inject, OnInit, signal, ChangeDetectionStrategy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';

import { GetTrendingUseCase } from '@features/movies/core/use-cases/get-trending.use-case';
import { GetPopularMoviesUseCase } from '@features/movies/core/use-cases/get-popular-movies.use-case';
import { GetTopRatedUseCase } from '@features/movies/core/use-cases/get-top-rated.use-case';
import { GetUpcomingUseCase } from '@features/movies/core/use-cases/get-upcoming.use-case';
import { GetPopularTvShowsUseCase } from '@features/movies/core/use-cases/get-popular-tv-shows.use-case';
import { MovieEntity } from '@features/movies/core/entities/movie.entity';
import { TvShowEntity } from '@features/movies/core/entities/tv-show.entity';
import { HeroBannerComponent } from '../../components/hero-banner/hero-banner.component';
import { ContentSliderComponent } from '../../components/content-slider/content-slider.component';
import { SpinnerComponent } from '@shared/components/spinner/spinner.component';
import { HeaderComponent } from '@shared/components/layout/header/header.component';

@Component({
  selector: 'app-dashboard',
  imports: [HeroBannerComponent, ContentSliderComponent, SpinnerComponent, HeaderComponent],
  template: `
    <app-header />
    <div class="pt-16">
      @if (isLoading()) {
        <app-spinner />
      } @else {
        @if (featuredContent()) {
          <app-hero-banner
            [content]="featuredContent()!"
            [contentType]="getContentType(featuredContent()!)"
            (onPlay)="onPlay()"
          />
        }
        <div class="container mx-auto py-8">
          @if (trending().length > 0) {
            <app-content-slider title="Trending Now" [items]="trending()" [contentType]="'movie'" />
          }
          @if (popularMovies().length > 0) {
            <app-content-slider title="Popular Movies" [items]="popularMovies()" [contentType]="'movie'" />
          }
          @if (topRated().length > 0) {
            <app-content-slider title="Top Rated" [items]="topRated()" [contentType]="'movie'" />
          }
          @if (upcoming().length > 0) {
            <app-content-slider title="Upcoming" [items]="upcoming()" [contentType]="'movie'" />
          }
          @if (popularTvShows().length > 0) {
            <app-content-slider title="Popular TV Shows" [items]="popularTvShows()" [contentType]="'tv'" />
          }
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class DashboardComponent implements OnInit {
  private destroyRef = inject(DestroyRef);
  private router = inject(Router);
  private getTrendingUseCase = inject(GetTrendingUseCase);
  private getPopularMoviesUseCase = inject(GetPopularMoviesUseCase);
  private getTopRatedUseCase = inject(GetTopRatedUseCase);
  private getUpcomingUseCase = inject(GetUpcomingUseCase);
  private getPopularTvShowsUseCase = inject(GetPopularTvShowsUseCase);

  isLoading = signal(true);
  featuredContent = signal<MovieEntity | TvShowEntity | null>(null);
  trending = signal<(MovieEntity | TvShowEntity)[]>([]);
  popularMovies = signal<MovieEntity[]>([]);
  topRated = signal<MovieEntity[]>([]);
  upcoming = signal<MovieEntity[]>([]);
  popularTvShows = signal<TvShowEntity[]>([]);

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.isLoading.set(true);
    let loaded = 0;
    const total = 5;

    const checkComplete = () => {
      loaded++;
      if (loaded === total) {
        this.isLoading.set(false);
        this.setFeaturedContent();
      }
    };

    this.getTrendingUseCase.execute('all', 'day').pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (response) => {
        this.trending.set(response.results.slice(0, 20));
        checkComplete();
      },
      error: () => checkComplete(),
    });

    this.getPopularMoviesUseCase.execute().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (response) => {
        this.popularMovies.set(response.results.slice(0, 20));
        checkComplete();
      },
      error: () => checkComplete(),
    });

    this.getTopRatedUseCase.execute().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (response) => {
        this.topRated.set(response.results.slice(0, 20));
        checkComplete();
      },
      error: () => checkComplete(),
    });

    this.getUpcomingUseCase.execute().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (response) => {
        this.upcoming.set(response.results.slice(0, 20));
        checkComplete();
      },
      error: () => checkComplete(),
    });

    this.getPopularTvShowsUseCase.execute().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (response) => {
        this.popularTvShows.set(response.results.slice(0, 20));
        checkComplete();
      },
      error: () => checkComplete(),
    });
  }

  setFeaturedContent(): void {
    const allContent = [
      ...this.trending(),
      ...this.popularMovies(),
      ...this.topRated(),
    ];
    if (allContent.length > 0) {
      const randomIndex = Math.floor(Math.random() * allContent.length);
      this.featuredContent.set(allContent[randomIndex]);
    }
  }

  getContentType(content: MovieEntity | TvShowEntity): 'movie' | 'tv' {
    return 'title' in content ? 'movie' : 'tv';
  }

  onPlay(): void {
    const content = this.featuredContent();
    if (content) {
      const contentType = this.getContentType(content);
      this.router.navigate([contentType === 'movie' ? '/movie' : '/tv', content.id]);
    }
  }
}
