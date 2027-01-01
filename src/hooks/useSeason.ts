import { useQuery } from "@tanstack/react-query";
import { getSeason } from "../api/tmdb";

export function useSeason(tvId: string, seasonNumber: number) {
  return useQuery({
    queryKey: ["season", tvId, seasonNumber],
    queryFn: () => getSeason(tvId, seasonNumber),
  });
}
