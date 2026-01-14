import { TvShowEntity } from '@features/movies/core/entities/tv-show.entity';
import { TvShowDto } from '../models/tv-show.dto';
import { GenreMapper } from './genre.mapper';

export class TvShowMapper {
  static toEntity(dto: TvShowDto): TvShowEntity {
    return {
      id: dto.id,
      name: dto.name,
      overview: dto.overview,
      firstAirDate: dto.first_air_date,
      posterPath: dto.poster_path,
      backdropPath: dto.backdrop_path,
      voteAverage: dto.vote_average,
      voteCount: dto.vote_count,
      popularity: dto.popularity,
      adult: dto.adult,
      originalLanguage: dto.original_language,
      originalName: dto.original_name,
      genreIds: dto.genre_ids || [],
      genres: dto.genres ? GenreMapper.toEntityList(dto.genres) : undefined,
      episodeRunTime: dto.episode_run_time,
      numberOfSeasons: dto.number_of_seasons,
      numberOfEpisodes: dto.number_of_episodes,
      status: dto.status,
      tagline: dto.tagline,
    };
  }

  static toEntityList(dtos: TvShowDto[]): TvShowEntity[] {
    return dtos.map((dto) => this.toEntity(dto));
  }
}
