import { NavLink } from 'react-router';

export default function Navbar() {
  return (
    <nav>
      <NavLink to="/">홈</NavLink>
      <NavLink to="/search">예측</NavLink>
    </nav>
  );
}
