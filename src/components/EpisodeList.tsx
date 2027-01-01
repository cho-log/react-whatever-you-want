import { useSeason } from "../hooks/useSeason";

interface EpisodeListProps {
  tvId: string;
  seasonNumber: number;
  time: number;
}

function EpisodeList({ tvId, seasonNumber, time }: EpisodeListProps) {
  const { data: season, isPending, error } = useSeason(tvId, seasonNumber);

  if (isPending) return <p>에피소드를 불러오는 중입니다.</p>;
  if (error) return <p>{error.message}</p>;

  // 재생 시간을 모르는 에피소드는 추천하지 않는다.
  const episodes = season.episodes.filter(
    ({ runtime }) => runtime && runtime <= time,
  );

  if (episodes.length === 0) {
    return <p>이 시즌에는 {time}분 안에 볼 수 있는 에피소드가 없습니다.</p>;
  }

  return (
    <ul className="episodes">
      {episodes.map((episode) => (
        <li key={episode.id}>
          <span>
            {episode.episode_number}화. {episode.name}
          </span>
          <span className="caption">{episode.runtime}분</span>
        </li>
      ))}
    </ul>
  );
}

export default EpisodeList;
