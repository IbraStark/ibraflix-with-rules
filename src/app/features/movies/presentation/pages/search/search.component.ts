import { Component, DestroyRef, inject, OnInit, signal, ChangeDetectionStrategy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';

import { SearchContentUseCase } from '@features/movies/core/use-cases/search-content.use-case';
import { MovieEntity } from '@features/movies/core/entities/movie.entity';
import { TvShowEntity } from '@features/movies/core/entities/tv-show.entity';
import { ContentGridComponent } from '../../components/content-grid/content-grid.component';
import { HeaderComponent } from '@shared/components/layout/header/header.component';
import { SpinnerComponent } from '@shared/components/spinner/spinner.component';
import { EmptyStateComponent } from '@shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-search',
  imports: [ContentGridComponent, HeaderComponent, SpinnerComponent, EmptyStateComponent, FormsModule],
  template: `
    <app-header />
    <div class="pt-16 min-h-screen bg-netflix-black">
      <div class="container mx-auto px-4 py-8">
        <div class="max-w-2xl mx-auto mb-8">
          <input
            type="text"
            [(ngModel)]="searchQuery"
            (ngModelChange)="onSearchChange($event)"
            placeholder="Search for movies and TV shows..."
            class="w-full bg-netflix-gray text-white rounded-lg px-6 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-netflix-red"
          />
        </div>
        @if (isLoading()) {
          <app-spinner />
        } @else if (searchQuery() && content().length === 0) {
          <app-empty-state title="No results found" message="Try a different search term." />
        } @else if (content().length > 0) {
          <app-content-grid [items]="content()" [contentType]="'movie'" />
        } @else {
          <app-empty-state title="Start searching" message="Enter a search term to find movies and TV shows." />
        }
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class SearchComponent implements OnInit {
  private destroyRef = inject(DestroyRef);
  private searchContentUseCase = inject(SearchContentUseCase);
  private searchSubject = new Subject<string>();

  isLoading = signal(false);
  searchQuery = signal('');
  content = signal<(MovieEntity | TvShowEntity)[]>([]);

  ngOnInit(): void {
    this.searchSubject
      .pipe(debounceTime(500), distinctUntilChanged(), takeUntilDestroyed(this.destroyRef))
      .subscribe((query) => {
        if (query.trim()) {
          this.search(query);
        } else {
          this.content.set([]);
        }
      });
  }

  onSearchChange(query: string): void {
    this.searchQuery.set(query);
    this.searchSubject.next(query);
  }

  search(query: string): void {
    this.isLoading.set(true);
    this.searchContentUseCase
      .execute({ query, page: 1 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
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
