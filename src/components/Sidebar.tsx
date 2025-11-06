import { Compass, Headphones, Home, Music, Radio } from "lucide-react";
import { NavLink } from "react-router-dom";

export function Sidebar() {
  return (
    <aside className="sidebar-nav">
      <div className="sidebar-top">
        <NavLink to="/" className="sidebar-brand">
          <Headphones size={42} />
        </NavLink>

        <nav className="nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            <Home size={18} />
            Home
          </NavLink>

          <NavLink
            to="/discover"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            <Compass size={18} />
            Discover
          </NavLink>

          <NavLink
            to="/radio"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            <Radio size={18} />
            Radio
          </NavLink>

          <NavLink
            to="/library"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            <Music size={18} />
            Library
          </NavLink>
        </nav>
      </div>

      <div className="sidebar-bottom">
        <a href="#">Open in Music ↗</a>
        <a href="#">Try Beta ↗</a>
      </div>
    </aside>
  );
}
