import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { GenreRepository } from '../repositories/genre.repository';
import { GenreEntity } from '../entities/genre.entity';

@Injectable({ providedIn: 'root' })
export class GetGenresUseCase {
  private repo = inject(GenreRepository);

  executeMovies(): Observable<GenreEntity[]> {
    return this.repo.getMovieGenres();
  }

  executeTv(): Observable<GenreEntity[]> {
    return this.repo.getTvGenres();
  }
}
