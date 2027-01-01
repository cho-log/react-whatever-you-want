import { Link } from "react-router";
import type { TvShow } from "../api/types";
import Poster from "./Poster";

interface TvCardProps {
  tv: TvShow;
  to: string;
}

function TvCard({ tv, to }: TvCardProps) {
  return (
    <li>
      <Link className="card" to={to}>
        <Poster path={tv.poster_path} name={tv.name} />
        <strong>{tv.name}</strong>
        <span className="caption">평점 {tv.vote_average.toFixed(1)}</span>
      </Link>
    </li>
  );
}

export default TvCard;
