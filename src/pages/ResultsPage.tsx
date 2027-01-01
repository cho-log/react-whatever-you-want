import { Link, useSearchParams } from "react-router";
import TvCard from "../components/TvCard";
import { useTvList } from "../hooks/useTvList";
import { readSearchCondition } from "../utils/searchCondition";

function ResultsPage() {
  const [searchParams] = useSearchParams();
  const { time, genre } = readSearchCondition(searchParams);
  const { data, isPending, error } = useTvList(time, genre.id);

  return (
    <>
      <h1>{time}분 운동에 맞는 작품</h1>
      <p>
        장르: {genre.name} · <Link to="/">조건 바꾸기</Link>
      </p>

      {isPending && <p>작품을 불러오는 중입니다.</p>}
      {error && <p>{error.message}</p>}
      {data?.results.length === 0 && <p>조건에 맞는 작품이 없습니다.</p>}
      {data && (
        <ul className="cards">
          {data.results.map((tv) => (
            <TvCard
              key={tv.id}
              tv={tv}
              to={`/tv/${tv.id}?${searchParams}`}
            />
          ))}
        </ul>
      )}
    </>
  );
}

export default ResultsPage;
