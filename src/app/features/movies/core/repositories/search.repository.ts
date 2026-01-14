import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { SearchFiltersEntity, PaginatedResponse } from '../entities/search-filters.entity';
import { MovieEntity } from '../entities/movie.entity';
import { TvShowEntity } from '../entities/tv-show.entity';

@Injectable({ providedIn: 'root' })
export abstract class SearchRepository {
  abstract searchContent(filters: SearchFiltersEntity): Observable<PaginatedResponse<MovieEntity | TvShowEntity>>;
}
