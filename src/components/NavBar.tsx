import { NavLink } from "react-router";

function NavBar() {
  return (
    <header className="header">
      <span className="logo">런닝타임</span>
      <nav className="nav">
        <NavLink to="/" end>
          홈
        </NavLink>
        <NavLink to="/results">추천 목록</NavLink>
      </nav>
    </header>
  );
}

export default NavBar;
