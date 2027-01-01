import { useQuery } from "@tanstack/react-query";
import { getTvDetail } from "../api/tmdb";

export function useTvDetail(tvId: string) {
  return useQuery({
    queryKey: ["tvDetail", tvId],
    queryFn: () => getTvDetail(tvId),
  });
}
