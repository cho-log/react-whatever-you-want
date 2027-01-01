import { NavLink } from 'react-router';

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink className="nav-link" to="/">
        홈
      </NavLink>
      <NavLink className="nav-link" to="/search">
        예측
      </NavLink>
    </nav>
  );
}
