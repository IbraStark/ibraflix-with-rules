import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ContentRepository } from '../repositories/content.repository';
import { CastEntity } from '../entities/cast.entity';

@Injectable({ providedIn: 'root' })
export class GetContentCastUseCase {
  private repo = inject(ContentRepository);

  executeMovie(id: number): Observable<{ cast: CastEntity[] }> {
    return this.repo.getMovieCast(id);
  }

  executeTvShow(id: number): Observable<{ cast: CastEntity[] }> {
    return this.repo.getTvShowCast(id);
  }
}
