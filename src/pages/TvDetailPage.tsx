import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import EpisodeList from "../components/EpisodeList";
import Poster from "../components/Poster";
import { useTvDetail } from "../hooks/useTvDetail";
import { readSearchCondition } from "../utils/searchCondition";

function TvDetailPage() {
  const { id = "" } = useParams();
  const [searchParams] = useSearchParams();
  const { time } = readSearchCondition(searchParams);
  const [selectedSeason, setSelectedSeason] = useState<number | null>(null);
  const { data: tv, isPending, error } = useTvDetail(id);

  if (isPending) return <p>작품 정보를 불러오는 중입니다.</p>;
  if (error) return <p>{error.message}</p>;

  // 0번 시즌은 예고편 같은 스페셜 영상이라 제외한다.
  const seasons = tv.seasons.filter(({ season_number }) => season_number > 0);
  const seasonNumber = selectedSeason ?? seasons[0]?.season_number;

  return (
    <>
      <Link to={`/results?${searchParams}`}>← 추천 목록으로</Link>

      <article className="detail">
        <Poster path={tv.poster_path} name={tv.name} />
        <div>
          <h1>{tv.name}</h1>
          <p className="caption">
            {tv.genres.map(({ name }) => name).join(", ")} · 평점{" "}
            {tv.vote_average.toFixed(1)}
          </p>
          <p>{tv.overview || "등록된 줄거리가 없습니다."}</p>
        </div>
      </article>

      <section>
        <h2>{time}분 안에 볼 수 있는 에피소드</h2>
        {seasonNumber === undefined ? (
          <p>등록된 시즌 정보가 없습니다.</p>
        ) : (
          <>
            <label>
              시즌 선택{" "}
              <select
                value={seasonNumber}
                onChange={(event) =>
                  setSelectedSeason(Number(event.target.value))
                }
              >
                {seasons.map((season) => (
                  <option key={season.id} value={season.season_number}>
                    {season.name}
                  </option>
                ))}
              </select>
            </label>
            <EpisodeList tvId={id} seasonNumber={seasonNumber} time={time} />
          </>
        )}
      </section>
    </>
  );
}

export default TvDetailPage;
