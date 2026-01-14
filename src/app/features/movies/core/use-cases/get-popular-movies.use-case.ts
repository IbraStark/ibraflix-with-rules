import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ContentRepository } from '../repositories/content.repository';
import { PaginatedResponse } from '../entities/search-filters.entity';
import { MovieEntity } from '../entities/movie.entity';

@Injectable({ providedIn: 'root' })
export class GetPopularMoviesUseCase {
  private repo = inject(ContentRepository);

  execute(page: number = 1): Observable<PaginatedResponse<MovieEntity>> {
    return this.repo.getPopularMovies(page);
  }
}
