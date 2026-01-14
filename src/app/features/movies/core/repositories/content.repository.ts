import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { MovieEntity } from '../entities/movie.entity';
import { TvShowEntity } from '../entities/tv-show.entity';
import { ContentFiltersEntity } from '../entities/content-filters.entity';
import { PaginatedResponse } from '../entities/search-filters.entity';

@Injectable({ providedIn: 'root' })
export abstract class ContentRepository {
  abstract getTrending(mediaType: 'movie' | 'tv' | 'all', timeWindow: 'day' | 'week'): Observable<PaginatedResponse<MovieEntity | TvShowEntity>>;
  
  abstract getPopularMovies(page?: number): Observable<PaginatedResponse<MovieEntity>>;
  
  abstract getTopRatedMovies(page?: number): Observable<PaginatedResponse<MovieEntity>>;
  
  abstract getUpcomingMovies(page?: number): Observable<PaginatedResponse<MovieEntity>>;
  
  abstract getPopularTvShows(page?: number): Observable<PaginatedResponse<TvShowEntity>>;
  
  abstract getMovieDetails(id: number): Observable<MovieEntity>;
  
  abstract getTvShowDetails(id: number): Observable<TvShowEntity>;
  
  abstract getMovieCast(id: number): Observable<any>;
  
  abstract getTvShowCast(id: number): Observable<any>;
  
  abstract getMovieVideos(id: number): Observable<any>;
  
  abstract getTvShowVideos(id: number): Observable<any>;
  
  abstract getSimilarMovies(id: number, page?: number): Observable<PaginatedResponse<MovieEntity>>;
  
  abstract getSimilarTvShows(id: number, page?: number): Observable<PaginatedResponse<TvShowEntity>>;
  
  abstract discoverContent(filters: ContentFiltersEntity): Observable<PaginatedResponse<MovieEntity | TvShowEntity>>;
}
