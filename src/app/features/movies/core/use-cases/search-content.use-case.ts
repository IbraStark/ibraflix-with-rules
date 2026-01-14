import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { SearchRepository } from '../repositories/search.repository';
import { SearchFiltersEntity, PaginatedResponse } from '../entities/search-filters.entity';
import { MovieEntity } from '../entities/movie.entity';
import { TvShowEntity } from '../entities/tv-show.entity';

@Injectable({ providedIn: 'root' })
export class SearchContentUseCase {
  private repo = inject(SearchRepository);

  execute(filters: SearchFiltersEntity): Observable<PaginatedResponse<MovieEntity | TvShowEntity>> {
    return this.repo.searchContent(filters);
  }
}
