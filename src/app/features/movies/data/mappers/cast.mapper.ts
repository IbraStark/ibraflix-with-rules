import { CastEntity } from '@features/movies/core/entities/cast.entity';
import { CastDto } from '../models/cast.dto';

export class CastMapper {
  static toEntity(dto: CastDto): CastEntity {
    return {
      id: dto.id,
      name: dto.name,
      character: dto.character,
      profilePath: dto.profile_path,
      order: dto.order,
    };
  }

  static toEntityList(dtos: CastDto[]): CastEntity[] {
    return dtos.map((dto) => this.toEntity(dto));
  }
}
