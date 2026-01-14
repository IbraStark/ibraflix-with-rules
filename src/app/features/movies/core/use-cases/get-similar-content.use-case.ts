import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ContentRepository } from '../repositories/content.repository';
import { PaginatedResponse } from '../entities/search-filters.entity';
import { MovieEntity } from '../entities/movie.entity';
import { TvShowEntity } from '../entities/tv-show.entity';

@Injectable({ providedIn: 'root' })
export class GetSimilarContentUseCase {
  private repo = inject(ContentRepository);

  executeMovie(id: number, page: number = 1): Observable<PaginatedResponse<MovieEntity>> {
    return this.repo.getSimilarMovies(id, page);
  }

  executeTvShow(id: number, page: number = 1): Observable<PaginatedResponse<TvShowEntity>> {
    return this.repo.getSimilarTvShows(id, page);
  }
}
