import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-container">

        <div className="logo">
          <img
            src="/images/logo/logo.png"
            alt="GreenLeaf Academic Press"
          />
        </div>

        <nav className="nav-menu
        ">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/books">Books</NavLink>
          <NavLink to="/publish">Publish with Us</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;