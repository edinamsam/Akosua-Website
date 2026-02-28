import { NavLink } from "react-router-dom";

function Header() {
  return (
    <div className="header">
      <div className="header-signage">Queen Akosua</div>
      <div className="navlinks header">
        <NavLink to="/" class="header-link">
          Home
        </NavLink>
        <NavLink to="about" class="header-link">
          About
        </NavLink>
        <NavLink to="/projects" class="header-link">
          Projects
        </NavLink>
        <NavLink to="/contact" class="header-link">
          Contact
        </NavLink>
      </div>
    </div>
  );
  z;
}

export default Header;
