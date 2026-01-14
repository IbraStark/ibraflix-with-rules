export interface ContentFiltersEntity {
  page: number;
  mediaType?: 'movie' | 'tv';
  genres?: number[];
  rating?: number;
  year?: number;
  sortBy?: string;
}
