export interface SearchFiltersEntity {
  query: string;
  page?: number;
  includeAdult?: boolean;
}

export interface PaginatedResponse<T> {
  page: number;
  results: T[];
  totalPages: number;
  totalResults: number;
}
