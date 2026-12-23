import React from "react";
import "./Projects.css";
import amazonHero from "../assets/Amazon clone hero.png";
import dailyHero from "../assets/daily quote.png";
import fontstyloHero from "../assets/Fontstylo.png";
import netflixHero from "../assets/Netflix clone hero.png";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Projects() {
  return (
    <section className="Projects" id="Projects">
      <div className="Title-text">
        <h3>Featured Projects</h3>
      </div>
      <div className="Projects-text">
        <h2>Things I've built so far</h2>
        <p>Real projects where I practised UI building, APIs and teamwork.❤️</p>
      </div>
      <div className="Project-container">
        <div className="project-card">
          <img
            src={dailyHero}
            alt="Daily Quote Moment homepage"
            className="project-img"
          />
          <span className="kind">INDIVIDUAL</span>
          <h3>Daily Quote Moment</h3>

          <div className="tags">
            <span className="tag">React</span>
            <span className="tag">JavaScript</span>
            <span className="tag">REST API</span>
            <span className="tag">CSS3</span>
          </div>

          <ul className="points">
            <li>Fetches quotes from an external API.</li>
            <li>Generate, Previous and one-click Copy.</li>
            <li>Clean, responsive interface.</li>
          </ul>

          <div className="actions">
            <a
              href="https://daily-quote-moment.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              Live Demo <i className="bi bi-arrow-up-right"></i>
            </a>
            <a
              href="https://github.com/dipanshu0126-web/Random-Quote-Generator"
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="project-card">
          <img
            src={fontstyloHero}
            alt="FontStylo Hero Page"
            className="project-img"
          />
          <span className="kind-group">GROUP PROJECT</span>
          <h3>Font Stylo</h3>

          <div className="tags">
            <span className="tag">React</span>
            <span className="tag">HTML5</span>
            <span className="tag">CSS3</span>
            <span className="tag">JavaScript</span>
          </div>

          <ul className="points">
            <li>Live font discovery and preview app.</li>
            <li>My part: About Us, Sign Up and Review with star ratings.</li>
            <li>Integrated components into the main flow.</li>
          </ul>

          <div className="actions">
            <a
              href="https://fontstylo.netlify.app/"
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              Live Demo <i className="bi bi-arrow-up-right"></i>
            </a>
          </div>
        </div>

        <div className="project-card">
          <img
            src={amazonHero}
            alt="Amazon Clone Hero Page"
            className="project-img"
          />
          <span className="kind">INDIVIDUAL</span>
          <h3>Amazon Clone</h3>

          <div className="tags">
            <span className="tag">HTML5</span>
            <span className="tag">CSS3</span>
          </div>

          <ul className="points">
            <li>Static e-commerce layout with semantic HTML5.</li>
            <li>Product grids, nav menus and search bar UI.</li>
            <li>Promo banners and a sign-in page.</li>
          </ul>

          <div className="actions">
            <a
              href="https://github.com/dipanshu0126-web/Amazon-Clone"
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="project-card">
          <img
            src={netflixHero}
            alt="Netflix Clone Hero Page"
            className="project-img"
          />
          <span className="kind">INDIVIDUAL</span>
          <h3>Netflix Clone</h3>

          <div className="tags">
            <span className="tag">HTML5</span>
            <span className="tag">CSS3</span>
            <span className="tag">JavaScript</span>
          </div>

          <ul className="points">
            <li>Landing and browse UI using Flexbox and CSS Grid.</li>
            <li>Hero banner, media grids and sign-in forms.</li>
            <li>JS form validation for email and phone.</li>
          </ul>

          <div className="actions">
            <a
              href="https://github.com/dipanshu0126-web/Netflix-Clone"
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
