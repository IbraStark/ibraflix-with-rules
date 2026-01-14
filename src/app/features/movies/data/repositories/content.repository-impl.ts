import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

import { ContentRepository } from '@features/movies/core/repositories/content.repository';
import { MovieEntity } from '@features/movies/core/entities/movie.entity';
import { TvShowEntity } from '@features/movies/core/entities/tv-show.entity';
import { ContentFiltersEntity } from '@features/movies/core/entities/content-filters.entity';
import { PaginatedResponse } from '@features/movies/core/entities/search-filters.entity';
import { TmdbContentDataSource } from '../data-sources/tmdb-content.data-source';
import { MovieMapper } from '../mappers/movie.mapper';
import { TvShowMapper } from '../mappers/tv-show.mapper';
import { CastMapper } from '../mappers/cast.mapper';
import { VideoMapper } from '../mappers/video.mapper';
import { TmdbPaginatedResponseDto } from '../models/tmdb-response.dto';

@Injectable()
export class ContentRepositoryImpl implements ContentRepository {
  private dataSource = inject(TmdbContentDataSource);

  getTrending(mediaType: 'movie' | 'tv' | 'all', timeWindow: 'day' | 'week'): Observable<PaginatedResponse<MovieEntity | TvShowEntity>> {
    return this.dataSource.getTrending(mediaType, timeWindow).pipe(
      map((response: TmdbPaginatedResponseDto<any>) => ({
        page: response.page,
        results: response.results.map((item: any) => {
          if ('title' in item) {
            return MovieMapper.toEntity(item);
          } else {
            return TvShowMapper.toEntity(item);
          }
        }),
        totalPages: response.total_pages,
        totalResults: response.total_results,
      }))
    );
  }

  getPopularMovies(page: number = 1): Observable<PaginatedResponse<MovieEntity>> {
    return this.dataSource.getPopularMovies(page).pipe(
      map((response) => ({
        page: response.page,
        results: MovieMapper.toEntityList(response.results),
        totalPages: response.total_pages,
        totalResults: response.total_results,
      }))
    );
  }

  getTopRatedMovies(page: number = 1): Observable<PaginatedResponse<MovieEntity>> {
    return this.dataSource.getTopRatedMovies(page).pipe(
      map((response) => ({
        page: response.page,
        results: MovieMapper.toEntityList(response.results),
        totalPages: response.total_pages,
        totalResults: response.total_results,
      }))
    );
  }

  getUpcomingMovies(page: number = 1): Observable<PaginatedResponse<MovieEntity>> {
    return this.dataSource.getUpcomingMovies(page).pipe(
      map((response) => ({
        page: response.page,
        results: MovieMapper.toEntityList(response.results),
        totalPages: response.total_pages,
        totalResults: response.total_results,
      }))
    );
  }

  getPopularTvShows(page: number = 1): Observable<PaginatedResponse<TvShowEntity>> {
    return this.dataSource.getPopularTvShows(page).pipe(
      map((response) => ({
        page: response.page,
        results: TvShowMapper.toEntityList(response.results),
        totalPages: response.total_pages,
        totalResults: response.total_results,
      }))
    );
  }

  getMovieDetails(id: number): Observable<MovieEntity> {
    return this.dataSource.getMovieDetails(id).pipe(map((dto) => MovieMapper.toEntity(dto)));
  }

  getTvShowDetails(id: number): Observable<TvShowEntity> {
    return this.dataSource.getTvShowDetails(id).pipe(map((dto) => TvShowMapper.toEntity(dto)));
  }

  getMovieCast(id: number): Observable<any> {
    return this.dataSource.getMovieCast(id).pipe(
      map((response) => ({
        cast: CastMapper.toEntityList(response.cast),
      }))
    );
  }

  getTvShowCast(id: number): Observable<any> {
    return this.dataSource.getTvShowCast(id).pipe(
      map((response) => ({
        cast: CastMapper.toEntityList(response.cast),
      }))
    );
  }

  getMovieVideos(id: number): Observable<any> {
    return this.dataSource.getMovieVideos(id).pipe(
      map((response) => ({
        results: VideoMapper.toEntityList(response.results),
      }))
    );
  }

  getTvShowVideos(id: number): Observable<any> {
    return this.dataSource.getTvShowVideos(id).pipe(
      map((response) => ({
        results: VideoMapper.toEntityList(response.results),
      }))
    );
  }

  getSimilarMovies(id: number, page: number = 1): Observable<PaginatedResponse<MovieEntity>> {
    return this.dataSource.getSimilarMovies(id, page).pipe(
      map((response) => ({
        page: response.page,
        results: MovieMapper.toEntityList(response.results),
        totalPages: response.total_pages,
        totalResults: response.total_results,
      }))
    );
  }

  getSimilarTvShows(id: number, page: number = 1): Observable<PaginatedResponse<TvShowEntity>> {
    return this.dataSource.getSimilarTvShows(id, page).pipe(
      map((response) => ({
        page: response.page,
        results: TvShowMapper.toEntityList(response.results),
        totalPages: response.total_pages,
        totalResults: response.total_results,
      }))
    );
  }

  discoverContent(filters: ContentFiltersEntity): Observable<PaginatedResponse<MovieEntity | TvShowEntity>> {
    return this.dataSource.discoverContent(filters).pipe(
      map((response: TmdbPaginatedResponseDto<any>) => ({
        page: response.page,
        results: response.results.map((item: any) => {
          if ('title' in item) {
            return MovieMapper.toEntity(item);
          } else {
            return TvShowMapper.toEntity(item);
          }
        }),
        totalPages: response.total_pages,
        totalResults: response.total_results,
      }))
    );
  }
}
