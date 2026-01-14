import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '@env/environment';
import { MovieDto } from '../models/movie.dto';
import { TvShowDto } from '../models/tv-show.dto';
import { TmdbPaginatedResponseDto } from '../models/tmdb-response.dto';
import { GenreDto, GenresResponseDto } from '../models/genre.dto';
import { CreditsResponseDto } from '../models/cast.dto';
import { VideosResponseDto } from '../models/video.dto';
import { ContentFiltersEntity } from '@features/movies/core/entities/content-filters.entity';
import { SearchFiltersEntity } from '@features/movies/core/entities/search-filters.entity';

@Injectable({ providedIn: 'root' })
export class TmdbContentDataSource {
  private http = inject(HttpClient);
  private baseUrl = environment.tmdbBaseUrl;

  getTrending(mediaType: 'movie' | 'tv' | 'all', timeWindow: 'day' | 'week' = 'day'): Observable<TmdbPaginatedResponseDto<MovieDto | TvShowDto>> {
    const url = `${this.baseUrl}/trending/${mediaType}/${timeWindow}`;
    return this.http.get<TmdbPaginatedResponseDto<MovieDto | TvShowDto>>(url);
  }

  getPopularMovies(page: number = 1): Observable<TmdbPaginatedResponseDto<MovieDto>> {
    const params = new HttpParams().set('page', page.toString());
    return this.http.get<TmdbPaginatedResponseDto<MovieDto>>(`${this.baseUrl}/movie/popular`, { params });
  }

  getTopRatedMovies(page: number = 1): Observable<TmdbPaginatedResponseDto<MovieDto>> {
    const params = new HttpParams().set('page', page.toString());
    return this.http.get<TmdbPaginatedResponseDto<MovieDto>>(`${this.baseUrl}/movie/top_rated`, { params });
  }

  getUpcomingMovies(page: number = 1): Observable<TmdbPaginatedResponseDto<MovieDto>> {
    const params = new HttpParams().set('page', page.toString());
    return this.http.get<TmdbPaginatedResponseDto<MovieDto>>(`${this.baseUrl}/movie/upcoming`, { params });
  }

  getPopularTvShows(page: number = 1): Observable<TmdbPaginatedResponseDto<TvShowDto>> {
    const params = new HttpParams().set('page', page.toString());
    return this.http.get<TmdbPaginatedResponseDto<TvShowDto>>(`${this.baseUrl}/tv/popular`, { params });
  }

  getMovieDetails(id: number): Observable<MovieDto> {
    return this.http.get<MovieDto>(`${this.baseUrl}/movie/${id}`);
  }

  getTvShowDetails(id: number): Observable<TvShowDto> {
    return this.http.get<TvShowDto>(`${this.baseUrl}/tv/${id}`);
  }

  getMovieCast(id: number): Observable<CreditsResponseDto> {
    return this.http.get<CreditsResponseDto>(`${this.baseUrl}/movie/${id}/credits`);
  }

  getTvShowCast(id: number): Observable<CreditsResponseDto> {
    return this.http.get<CreditsResponseDto>(`${this.baseUrl}/tv/${id}/credits`);
  }

  getMovieVideos(id: number): Observable<VideosResponseDto> {
    return this.http.get<VideosResponseDto>(`${this.baseUrl}/movie/${id}/videos`);
  }

  getTvShowVideos(id: number): Observable<VideosResponseDto> {
    return this.http.get<VideosResponseDto>(`${this.baseUrl}/tv/${id}/videos`);
  }

  getSimilarMovies(id: number, page: number = 1): Observable<TmdbPaginatedResponseDto<MovieDto>> {
    const params = new HttpParams().set('page', page.toString());
    return this.http.get<TmdbPaginatedResponseDto<MovieDto>>(`${this.baseUrl}/movie/${id}/similar`, { params });
  }

  getSimilarTvShows(id: number, page: number = 1): Observable<TmdbPaginatedResponseDto<TvShowDto>> {
    const params = new HttpParams().set('page', page.toString());
    return this.http.get<TmdbPaginatedResponseDto<TvShowDto>>(`${this.baseUrl}/tv/${id}/similar`, { params });
  }

  getMovieGenres(): Observable<GenresResponseDto> {
    return this.http.get<GenresResponseDto>(`${this.baseUrl}/genre/movie/list`);
  }

  getTvGenres(): Observable<GenresResponseDto> {
    return this.http.get<GenresResponseDto>(`${this.baseUrl}/genre/tv/list`);
  }

  searchContent(filters: SearchFiltersEntity): Observable<TmdbPaginatedResponseDto<MovieDto | TvShowDto>> {
    let params = new HttpParams().set('query', filters.query);
    if (filters.page) {
      params = params.set('page', filters.page.toString());
    }
    if (filters.includeAdult !== undefined) {
      params = params.set('include_adult', filters.includeAdult.toString());
    }
    return this.http.get<TmdbPaginatedResponseDto<MovieDto | TvShowDto>>(`${this.baseUrl}/search/multi`, { params });
  }

  discoverContent(filters: ContentFiltersEntity): Observable<TmdbPaginatedResponseDto<MovieDto | TvShowDto>> {
    let params = new HttpParams().set('page', filters.page.toString());
    
    if (filters.genres && filters.genres.length > 0) {
      params = params.set('with_genres', filters.genres.join(','));
    }
    
    if (filters.rating) {
      params = params.set('vote_average.gte', filters.rating.toString());
    }
    
    if (filters.year) {
      if (filters.mediaType === 'movie') {
        params = params.set('primary_release_year', filters.year.toString());
      } else {
        params = params.set('first_air_date_year', filters.year.toString());
      }
    }
    
    if (filters.sortBy) {
      params = params.set('sort_by', filters.sortBy);
    }

    const endpoint = filters.mediaType === 'tv' ? 'tv' : 'movie';
    return this.http.get<TmdbPaginatedResponseDto<MovieDto | TvShowDto>>(`${this.baseUrl}/discover/${endpoint}`, { params });
  }
}
