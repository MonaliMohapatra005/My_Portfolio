import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "../styles/navbar.css";
import Portfolio from "../pages/Portfolio";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Skills", to: "/skills" },
  { label: "Projects", to: "/projects" },
  { label: "Education", to: "/education" },
  { label: "Experience", to: "/experience" },
  { label: "Contact", to: "/contact" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  function linkClass({ isActive }) {
    return isActive ? "navLink navLinkActive" : "navLink";
  }

  return (
    <header className="navbar">
      <div className="navbarInner">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
          Portfolio
        </NavLink>
    

        <div className="navLinks" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={linkClass}
              end={item.to === "/"}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <button
          className="hamburger"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          ☰
        </button>
      </div>

      {open && (
        <div className="mobilePanel">
          <div className="mobileLinks">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}


