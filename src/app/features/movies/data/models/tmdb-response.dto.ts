export interface TmdbPaginatedResponseDto<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface TmdbResponseDto<T> {
  results?: T[];
  cast?: T[];
  [key: string]: unknown;
}
