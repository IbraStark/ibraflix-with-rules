import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

import { SearchRepository } from '@features/movies/core/repositories/search.repository';
import { SearchFiltersEntity, PaginatedResponse } from '@features/movies/core/entities/search-filters.entity';
import { MovieEntity } from '@features/movies/core/entities/movie.entity';
import { TvShowEntity } from '@features/movies/core/entities/tv-show.entity';
import { TmdbContentDataSource } from '../data-sources/tmdb-content.data-source';
import { MovieMapper } from '../mappers/movie.mapper';
import { TvShowMapper } from '../mappers/tv-show.mapper';
import { TmdbPaginatedResponseDto } from '../models/tmdb-response.dto';

@Injectable()
export class SearchRepositoryImpl implements SearchRepository {
  private dataSource = inject(TmdbContentDataSource);

  searchContent(filters: SearchFiltersEntity): Observable<PaginatedResponse<MovieEntity | TvShowEntity>> {
    return this.dataSource.searchContent(filters).pipe(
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
