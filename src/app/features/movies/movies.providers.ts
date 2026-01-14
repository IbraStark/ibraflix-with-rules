import { ContentRepository } from './core/repositories/content.repository';
import { ContentRepositoryImpl } from './data/repositories/content.repository-impl';
import { GenreRepository } from './core/repositories/genre.repository';
import { GenreRepositoryImpl } from './data/repositories/genre.repository-impl';
import { SearchRepository } from './core/repositories/search.repository';
import { SearchRepositoryImpl } from './data/repositories/search.repository-impl';

export const moviesProviders = [
  {
    provide: ContentRepository,
    useClass: ContentRepositoryImpl,
  },
  {
    provide: GenreRepository,
    useClass: GenreRepositoryImpl,
  },
  {
    provide: SearchRepository,
    useClass: SearchRepositoryImpl,
  },
];
