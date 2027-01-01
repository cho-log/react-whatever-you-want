import { useQuery } from "@tanstack/react-query";
import { getTvList } from "../api/tmdb";

export function useTvList(time: number, genreId: string) {
  return useQuery({
    // 시간이나 장르가 바뀌면 key가 달라져서 새로 조회한다
    queryKey: ["tvList", time, genreId],
    queryFn: () => getTvList(time, genreId),
  });
}
