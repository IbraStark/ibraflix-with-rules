export interface CastDto {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  order: number;
}

export interface CreditsResponseDto {
  cast: CastDto[];
  crew: unknown[];
}
