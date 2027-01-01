import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router";
import {
  DEFAULT_WORKOUT_TIME,
  GENRES,
  WORKOUT_TIMES,
} from "../constants/options";

function HomePage() {
  const navigate = useNavigate();
  const [time, setTime] = useState(DEFAULT_WORKOUT_TIME);
  const [genreId, setGenreId] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams({ time: String(time) });
    if (genreId) {
      params.set("genre", genreId);
    }
    navigate(`/results?${params}`);
  };

  return (
    <>
      <h1>오늘 유산소, 몇 분 하세요?</h1>
      <p>운동 시간 안에 볼 수 있는 드라마와 예능을 추천해드려요.</p>

      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>운동 시간</legend>
          <div className="options">
            {WORKOUT_TIMES.map((option) => (
              <label key={option} className="option">
                <input
                  type="radio"
                  name="time"
                  value={option}
                  checked={time === option}
                  onChange={() => setTime(option)}
                />
                {option}분
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>장르</legend>
          <div className="options">
            {GENRES.map(({ id, name }) => (
              <label key={id} className="option">
                <input
                  type="radio"
                  name="genre"
                  value={id}
                  checked={genreId === id}
                  onChange={() => setGenreId(id)}
                />
                {name}
              </label>
            ))}
          </div>
        </fieldset>

        <button className="submit" type="submit">
          추천받기
        </button>
      </form>
    </>
  );
}

export default HomePage;
