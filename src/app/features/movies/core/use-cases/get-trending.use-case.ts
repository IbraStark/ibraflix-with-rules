import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ContentRepository } from '../repositories/content.repository';
import { PaginatedResponse } from '../entities/search-filters.entity';
import { MovieEntity } from '../entities/movie.entity';
import { TvShowEntity } from '../entities/tv-show.entity';

@Injectable({ providedIn: 'root' })
export class GetTrendingUseCase {
  private repo = inject(ContentRepository);

  execute(mediaType: 'movie' | 'tv' | 'all' = 'all', timeWindow: 'day' | 'week' = 'day'): Observable<PaginatedResponse<MovieEntity | TvShowEntity>> {
    return this.repo.getTrending(mediaType, timeWindow);
  }
}
