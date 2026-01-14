import { GenreEntity } from '@features/movies/core/entities/genre.entity';
import { GenreDto } from '../models/genre.dto';

export class GenreMapper {
  static toEntity(dto: GenreDto): GenreEntity {
    return {
      id: dto.id,
      name: dto.name,
    };
  }

  static toEntityList(dtos: GenreDto[]): GenreEntity[] {
    return dtos.map((dto) => this.toEntity(dto));
  }
}
