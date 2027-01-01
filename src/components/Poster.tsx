import { getPosterUrl } from "../api/tmdb";

interface PosterProps {
  path: string | null;
  name: string;
}

function Poster({ path, name }: PosterProps) {
  if (!path) {
    return <div className="poster poster-empty">포스터 없음</div>;
  }

  return (
    <img className="poster" src={getPosterUrl(path)} alt={`${name} 포스터`} />
  );
}

export default Poster;
