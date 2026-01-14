import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ContentRepository } from '../repositories/content.repository';
import { MovieEntity } from '../entities/movie.entity';
import { TvShowEntity } from '../entities/tv-show.entity';

@Injectable({ providedIn: 'root' })
export class GetContentDetailsUseCase {
  private repo = inject(ContentRepository);

  executeMovie(id: number): Observable<MovieEntity> {
    return this.repo.getMovieDetails(id);
  }

  executeTvShow(id: number): Observable<TvShowEntity> {
    return this.repo.getTvShowDetails(id);
  }
}
