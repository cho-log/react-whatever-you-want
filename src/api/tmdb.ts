import { RUNTIME_MARGIN } from "../constants/options";
import type { SeasonDetail, TvDetail, TvListResponse } from "./types";

const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w342";

// 모든 TMDB 요청에 공통으로 필요한 토큰과 오류 처리를 담당한다.
const requestTmdb = async (path: string) => {
  const token = import.meta.env.VITE_TMDB_TOKEN;
  if (!token) {
    throw new Error("TMDB 토큰이 없습니다. .env 파일을 확인해주세요.");
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) {
    throw new Error(`정보를 불러오지 못했습니다. (${response.status})`);
  }
  return response.json();
};

// 운동 시간과 장르에 맞는 작품 목록 가져오기
export const getTvList = async (
  time: number,
  genreId: string,
): Promise<TvListResponse> => {
  const params = new URLSearchParams({
    language: "ko-KR",
    sort_by: "popularity.desc",
    "with_runtime.gte": String(time - RUNTIME_MARGIN),
    "with_runtime.lte": String(time),
  });
  if (genreId) {
    params.set("with_genres", genreId);
  }

  return requestTmdb(`/discover/tv?${params}`);
};

// 작품 상세 정보 가져오기
export const getTvDetail = async (tvId: string): Promise<TvDetail> => {
  return requestTmdb(`/tv/${tvId}?language=ko-KR`);
};

// 한 시즌의 에피소드 목록 가져오기
export const getSeason = async (
  tvId: string,
  seasonNumber: number,
): Promise<SeasonDetail> => {
  return requestTmdb(`/tv/${tvId}/season/${seasonNumber}?language=ko-KR`);
};

export const getPosterUrl = (posterPath: string) => {
  return `${IMAGE_BASE_URL}${posterPath}`;
};
