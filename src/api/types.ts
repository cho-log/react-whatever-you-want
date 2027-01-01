// TMDB 응답 중 화면에서 사용하는 값만 정의한다.
export interface TvShow {
  id: number;
  name: string;
  overview: string;
  poster_path: string | null;
  first_air_date: string;
  vote_average: number;
}

export interface TvListResponse {
  results: TvShow[];
}

export interface Season {
  id: number;
  name: string;
  season_number: number;
}

export interface TvDetail extends TvShow {
  genres: { id: number; name: string }[];
  seasons: Season[];
}

export interface Episode {
  id: number;
  name: string;
  episode_number: number;
  runtime: number | null;
}

export interface SeasonDetail {
  episodes: Episode[];
}
