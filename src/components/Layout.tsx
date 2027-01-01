import { Outlet } from "react-router";
import tmdbLogo from "../assets/tmdb_logo.svg";
import NavBar from "./NavBar";

function Layout() {
  return (
    <>
      <NavBar />
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">
        <p>
          데이터 및 이미지 출처:{" "}
          <a href="https://www.themoviedb.org">
            <img className="tmdb-logo" src={tmdbLogo} alt="TMDB" />
          </a>
        </p>
        <p>
          This product uses the TMDB API but is not endorsed or certified by
          TMDB.
        </p>
      </footer>
    </>
  );
}

export default Layout;
