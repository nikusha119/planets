import { NavLink } from "react-router-dom";
import data from "../data/data.json";

export default function Header() {
  return (
    <header className="header">
      <NavLink to="/" className="logo">The Planets</NavLink>
      <nav className="nav">
        {data.map((p) => (
          <NavLink
            key={p.name}
            to={`/${p.name.toLowerCase()}`}
            className="nav-link"
            style={({ isActive }) =>
              isActive ? { borderTopColor: p.color } : undefined
            }
          >
            {p.name}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}