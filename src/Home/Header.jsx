
import React, { useState } from "react";
import "./Header.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#Home" },
    { name: "About", href: "#About" },
    { name: "Skills", href: "#Skills" },
    { name: "Projects", href: "#Projects" },
    { name: "Experience", href: "#Experience" },
    { name: "Contact", href: "#Contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="Home-contaner">
      <div className="logo">
        <a href="#Home" onClick={closeMenu}>
          <img src="/PortfolioLogo.png" alt="Portfolio Logo" />
        </a>
      </div>

      <button
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav className={`nav-bar ${menuOpen ? "nav-open" : ""}`}>
        <ul>
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="nav-link"
                onClick={closeMenu}
              >
                {link.name}

                <span className="nav-particles" aria-hidden="true">
                  <i></i>
                  <i></i>
                  <i></i>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <a href="#Contact" className="connect-btn" onClick={closeMenu}>
        Let's Connect <i className="bi bi-arrow-right"></i>
      </a>
    </div>
  );
}
