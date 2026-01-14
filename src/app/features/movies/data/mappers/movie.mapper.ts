import { MovieEntity } from '@features/movies/core/entities/movie.entity';
import { MovieDto } from '../models/movie.dto';
import { GenreMapper } from './genre.mapper';

export class MovieMapper {
  static toEntity(dto: MovieDto): MovieEntity {
    return {
      id: dto.id,
      title: dto.title,
      overview: dto.overview,
      releaseDate: dto.release_date,
      posterPath: dto.poster_path,
      backdropPath: dto.backdrop_path,
      voteAverage: dto.vote_average,
      voteCount: dto.vote_count,
      popularity: dto.popularity,
      adult: dto.adult,
      originalLanguage: dto.original_language,
      originalTitle: dto.original_title,
      genreIds: dto.genre_ids || [],
      genres: dto.genres ? GenreMapper.toEntityList(dto.genres) : undefined,
      runtime: dto.runtime,
      tagline: dto.tagline,
      status: dto.status,
    };
  }

  static toEntityList(dtos: MovieDto[]): MovieEntity[] {
    return dtos.map((dto) => this.toEntity(dto));
  }
}
