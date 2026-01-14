import { Component, DestroyRef, inject, OnInit, signal, ChangeDetectionStrategy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';

import { BrowseContentUseCase } from '@features/movies/core/use-cases/browse-content.use-case';
import { GetGenresUseCase } from '@features/movies/core/use-cases/get-genres.use-case';
import { ContentFiltersEntity } from '@features/movies/core/entities/content-filters.entity';
import { GenreEntity } from '@features/movies/core/entities/genre.entity';
import { MovieEntity } from '@features/movies/core/entities/movie.entity';
import { TvShowEntity } from '@features/movies/core/entities/tv-show.entity';
import { ContentGridComponent } from '../../components/content-grid/content-grid.component';
import { HeaderComponent } from '@shared/components/layout/header/header.component';
import { SpinnerComponent } from '@shared/components/spinner/spinner.component';
import { EmptyStateComponent } from '@shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-browse',
  imports: [ContentGridComponent, HeaderComponent, SpinnerComponent, EmptyStateComponent, FormsModule],
  template: `
    <app-header />
    <div class="pt-16 min-h-screen bg-netflix-black">
      <div class="container mx-auto px-4 py-8">
        <div class="flex flex-col md:flex-row gap-8">
          <aside class="w-full md:w-64 flex-shrink-0">
            <div class="bg-netflix-dark p-6 rounded-lg sticky top-20">
              <h2 class="text-xl font-bold mb-4">Filters</h2>
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium mb-2">Type</label>
                  <select [(ngModel)]="filters.mediaType" (change)="applyFilters()" class="w-full bg-netflix-gray text-white rounded px-3 py-2">
                    <option [value]="undefined">All</option>
                    <option value="movie">Movies</option>
                    <option value="tv">TV Shows</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium mb-2">Genres</label>
                  <div class="space-y-2 max-h-48 overflow-y-auto">
                    @for (genre of availableGenres(); track genre.id) {
                      <label class="flex items-center">
                        <input
                          type="checkbox"
                          [value]="genre.id"
                          [checked]="filters.genres?.includes(genre.id)"
                          (change)="toggleGenre(genre.id)"
                          class="mr-2"
                        />
                        <span class="text-sm">{{ genre.name }}</span>
                      </label>
                    }
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-medium mb-2">Rating: {{ filters.rating || 0 }}</label>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    step="0.5"
                    [(ngModel)]="filters.rating"
                    (change)="applyFilters()"
                    class="w-full"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium mb-2">Year</label>
                  <input
                    type="number"
                    [(ngModel)]="filters.year"
                    (change)="applyFilters()"
                    placeholder="e.g. 2020"
                    class="w-full bg-netflix-gray text-white rounded px-3 py-2"
                  />
                </div>
              </div>
            </div>
          </aside>
          <main class="flex-1">
            @if (isLoading()) {
              <app-spinner />
            } @else if (content().length === 0) {
              <app-empty-state title="No content found" message="Try adjusting your filters." />
            } @else {
              <app-content-grid [items]="content()" [contentType]="filters.mediaType || 'movie'" />
            }
          </main>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class BrowseComponent implements OnInit {
  private destroyRef = inject(DestroyRef);
  private browseContentUseCase = inject(BrowseContentUseCase);
  private getGenresUseCase = inject(GetGenresUseCase);

  isLoading = signal(false);
  content = signal<(MovieEntity | TvShowEntity)[]>([]);
  availableGenres = signal<GenreEntity[]>([]);
  filters: ContentFiltersEntity = {
    page: 1,
    mediaType: undefined,
    genres: [],
    rating: undefined,
    year: undefined,
  };

  ngOnInit(): void {
    this.loadGenres();
    this.applyFilters();
  }

  loadGenres(): void {
    this.getGenresUseCase.executeMovies().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (genres) => {
        this.availableGenres.set(genres);
      },
    });
  }

  toggleGenre(genreId: number): void {
    if (!this.filters.genres) {
      this.filters.genres = [];
    }
    const index = this.filters.genres.indexOf(genreId);
    if (index > -1) {
      this.filters.genres.splice(index, 1);
    } else {
      this.filters.genres.push(genreId);
    }
    this.applyFilters();
  }

  applyFilters(): void {
    this.isLoading.set(true);
    this.browseContentUseCase.execute(this.filters).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (response) => {
        this.content.set(response.results);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      },
    });
  }
}
