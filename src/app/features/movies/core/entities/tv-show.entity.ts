import { GenreEntity } from './genre.entity';

export interface TvShowEntity {
  id: number;
  name: string;
  overview: string;
  firstAirDate: string;
  posterPath: string | null;
  backdropPath: string | null;
  voteAverage: number;
  voteCount: number;
  popularity: number;
  adult: boolean;
  originalLanguage: string;
  originalName: string;
  genreIds: number[];
  genres?: GenreEntity[];
  episodeRunTime?: number[];
  numberOfSeasons?: number;
  numberOfEpisodes?: number;
  status?: string;
  tagline?: string;
}
