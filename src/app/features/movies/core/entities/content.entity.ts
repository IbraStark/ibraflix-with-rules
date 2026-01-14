import { MovieEntity } from './movie.entity';
import { TvShowEntity } from './tv-show.entity';

export type ContentEntity = MovieEntity | TvShowEntity;

export type ContentType = 'movie' | 'tv';

export interface ContentListItem {
  id: number;
  contentType: ContentType;
  title: string;
  overview: string;
  releaseDate: string;
  posterPath: string | null;
  backdropPath: string | null;
  voteAverage: number;
  voteCount: number;
  popularity: number;
}
