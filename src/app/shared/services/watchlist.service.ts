import { Injectable, signal } from '@angular/core';
import { MovieEntity } from '@features/movies/core/entities/movie.entity';
import { TvShowEntity } from '@features/movies/core/entities/tv-show.entity';
import { ContentType } from '@features/movies/core/entities/content.entity';

export interface WatchlistItem {
  id: number;
  contentType: ContentType;
  title: string;
  posterPath: string | null;
  backdropPath: string | null;
  releaseDate: string;
  voteAverage: number;
}

@Injectable({ providedIn: 'root' })
export class WatchlistService {
  private readonly STORAGE_KEY = 'ibraflix_watchlist';
  private watchlistItems = signal<WatchlistItem[]>(this.loadFromStorage());

  constructor() {
    this.watchlistItems.set(this.loadFromStorage());
  }

  getWatchlist() {
    return this.watchlistItems.asReadonly();
  }

  getWatchlistSignal() {
    return this.watchlistItems.asReadonly();
  }

  addToWatchlist(item: MovieEntity | TvShowEntity, contentType: ContentType): void {
    const watchlistItem: WatchlistItem = {
      id: item.id,
      contentType,
      title: 'title' in item ? item.title : item.name,
      posterPath: item.posterPath,
      backdropPath: item.backdropPath,
      releaseDate: 'releaseDate' in item ? item.releaseDate : item.firstAirDate,
      voteAverage: item.voteAverage,
    };

    const current = this.watchlistItems();
    if (!current.find((i) => i.id === item.id && i.contentType === contentType)) {
      const updated = [...current, watchlistItem];
      this.watchlistItems.set(updated);
      this.saveToStorage(updated);
    }
  }

  removeFromWatchlist(id: number, contentType: ContentType): void {
    const current = this.watchlistItems();
    const updated = current.filter((item) => !(item.id === id && item.contentType === contentType));
    this.watchlistItems.set(updated);
    this.saveToStorage(updated);
  }

  isInWatchlist(id: number, contentType: ContentType): boolean {
    return this.watchlistItems().some((item) => item.id === id && item.contentType === contentType);
  }

  private loadFromStorage(): WatchlistItem[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(items: WatchlistItem[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error('Failed to save watchlist to storage:', error);
    }
  }
}
