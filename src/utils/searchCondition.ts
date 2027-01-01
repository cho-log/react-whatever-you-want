import { DEFAULT_WORKOUT_TIME, GENRES, WORKOUT_TIMES } from "../constants/options";

// 주소의 ?time=30&genre=35 값을 읽는다. 없거나 잘못된 값이면 기본값을 쓴다.
export function readSearchCondition(searchParams: URLSearchParams) {
  const timeParam = Number(searchParams.get("time"));
  const genreParam = searchParams.get("genre");

  const time = WORKOUT_TIMES.includes(timeParam)
    ? timeParam
    : DEFAULT_WORKOUT_TIME;
  const genre = GENRES.find(({ id }) => id === genreParam) ?? GENRES[0];

  return { time, genre };
}
