import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ContentRepository } from '../repositories/content.repository';
import { VideoEntity } from '../entities/video.entity';

@Injectable({ providedIn: 'root' })
export class GetContentVideosUseCase {
  private repo = inject(ContentRepository);

  executeMovie(id: number): Observable<{ results: VideoEntity[] }> {
    return this.repo.getMovieVideos(id);
  }

  executeTvShow(id: number): Observable<{ results: VideoEntity[] }> {
    return this.repo.getTvShowVideos(id);
  }
}
