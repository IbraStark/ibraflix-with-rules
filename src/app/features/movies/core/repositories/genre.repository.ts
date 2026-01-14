import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { GenreEntity } from '../entities/genre.entity';

@Injectable({ providedIn: 'root' })
export abstract class GenreRepository {
  abstract getMovieGenres(): Observable<GenreEntity[]>;
  
  abstract getTvGenres(): Observable<GenreEntity[]>;
}
