import React from "react";
import "./Header.css";

export default function Header() {
  const navLinks = [
    { name: "Home", href: "#Home" },
    { name: "About", href: "#About" },
    { name: "Skills", href: "#Skills" },
    { name: "Projects", href: "#Projects" },
    { name: "Experience", href: "#Experience" },
    { name: "Contact", href: "#Contact" },
  ];

  return (
    <div className="Home-contaner">
      <div className="logo">
        <a href="/src/Home">
          <img src="/PortfolioLogo.png" alt="Portfolio Logo" />
        </a>
      </div>

      <nav className="nav-bar">
        <ul>
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.href} className="nav-link">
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

      <a href="#Contact" className="connect-btn">
        Let's Connect <i className="bi bi-arrow-right"></i>
      </a>
    </div>
  );
}
