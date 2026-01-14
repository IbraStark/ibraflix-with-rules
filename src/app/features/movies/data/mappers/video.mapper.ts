import { VideoEntity } from '@features/movies/core/entities/video.entity';
import { VideoDto } from '../models/video.dto';

export class VideoMapper {
  static toEntity(dto: VideoDto): VideoEntity {
    return {
      id: dto.id,
      key: dto.key,
      name: dto.name,
      site: dto.site,
      type: dto.type,
      official: dto.official,
    };
  }

  static toEntityList(dtos: VideoDto[]): VideoEntity[] {
    return dtos.map((dto) => this.toEntity(dto));
  }
}
