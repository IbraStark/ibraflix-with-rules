import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ContentRepository } from '../repositories/content.repository';
import { ContentFiltersEntity } from '../entities/content-filters.entity';
import { PaginatedResponse } from '../entities/search-filters.entity';
import { MovieEntity } from '../entities/movie.entity';
import { TvShowEntity } from '../entities/tv-show.entity';

@Injectable({ providedIn: 'root' })
export class BrowseContentUseCase {
  private repo = inject(ContentRepository);

  execute(filters: ContentFiltersEntity): Observable<PaginatedResponse<MovieEntity | TvShowEntity>> {
    return this.repo.discoverContent(filters);
  }
}
