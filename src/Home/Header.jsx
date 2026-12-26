import React from "react";
import "./Header.css";

export default function Header() {
  return (
    <div className="Home-contaner">
      <div className="logo">
        <a href="/src/Home">
          <img src="/PortfolioLogo.png" alt="Portfolio Logo" />
        </a>
      </div>
      <nav className="nav-bar">
        <ul>
          <li>
            <a href="#Home">Home</a>
          </li>
          <li>
            <a href="#About">About</a>
          </li>
          <li>
            <a href="#Skills">Skills</a>
          </li>
          <li>
            <a href="#Projects">Projects</a>
          </li>
          <li>
            <a href="#Experience">Experience</a>
          </li>
          <li>
            <a href="#Contact">Contact</a>
          </li>
        </ul>
      </nav>
      <a href="#Contact" className="connect-btn">
        Let's Connect <i className="bi bi-arrow-right"></i>
      </a>
    </div>
  );
}
