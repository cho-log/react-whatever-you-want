import { NavLink } from 'react-router';

export default function Navbar() {
  return (
    <header>
      <h1 className="logo">
        Place<span>Now</span>
      </h1>

      <nav className="navbar">
        <NavLink className="nav-link" to="/">
          홈
        </NavLink>
        <NavLink className="nav-link" to="/search">
          예측
        </NavLink>
      </nav>
    </header>
  );
}
