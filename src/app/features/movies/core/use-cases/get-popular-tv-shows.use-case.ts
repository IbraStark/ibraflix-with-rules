import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ContentRepository } from '../repositories/content.repository';
import { PaginatedResponse } from '../entities/search-filters.entity';
import { TvShowEntity } from '../entities/tv-show.entity';

@Injectable({ providedIn: 'root' })
export class GetPopularTvShowsUseCase {
  private repo = inject(ContentRepository);

  execute(page: number = 1): Observable<PaginatedResponse<TvShowEntity>> {
    return this.repo.getPopularTvShows(page);
  }
}
