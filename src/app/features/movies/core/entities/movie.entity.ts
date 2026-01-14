import { GenreEntity } from './genre.entity';

export interface MovieEntity {
  id: number;
  title: string;
  overview: string;
  releaseDate: string;
  posterPath: string | null;
  backdropPath: string | null;
  voteAverage: number;
  voteCount: number;
  popularity: number;
  adult: boolean;
  originalLanguage: string;
  originalTitle: string;
  genreIds: number[];
  genres?: GenreEntity[];
  runtime?: number;
  tagline?: string;
  status?: string;
}
