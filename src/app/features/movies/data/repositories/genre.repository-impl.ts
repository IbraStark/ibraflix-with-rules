import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

import { GenreRepository } from '@features/movies/core/repositories/genre.repository';
import { GenreEntity } from '@features/movies/core/entities/genre.entity';
import { TmdbContentDataSource } from '../data-sources/tmdb-content.data-source';
import { GenreMapper } from '../mappers/genre.mapper';

@Injectable()
export class GenreRepositoryImpl implements GenreRepository {
  private dataSource = inject(TmdbContentDataSource);

  getMovieGenres(): Observable<GenreEntity[]> {
    return this.dataSource.getMovieGenres().pipe(
      map((response) => GenreMapper.toEntityList(response.genres))
    );
  }

  getTvGenres(): Observable<GenreEntity[]> {
    return this.dataSource.getTvGenres().pipe(
      map((response) => GenreMapper.toEntityList(response.genres))
    );
  }
}
