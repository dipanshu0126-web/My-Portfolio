import "./Projects.css";
import React, { useState, useEffect } from "react";
import amazonHero from "../assets/Amazon clone hero.png";
import dailyHero from "../assets/daily quote.png";
import fontstyloHero from "../assets/Fontstylo.png";
import netflixHero from "../assets/Netflix clone hero.png";
import "bootstrap-icons/font/bootstrap-icons.css";

import netflix1 from "../assets/netflix-1-landing.jpg";
import netflix2 from "../assets/netflix-2-reasons-trending.jpg";
import netflix3 from "../assets/netflix-3-faq.jpg";
import netflix4 from "../assets/netflix-4-login.jpg";
import amazon1 from "../assets/amazon-1-home.jpg";
import amazon2 from "../assets/amazon-2-categories.jpg";
import amazon3 from "../assets/amazon-3-recommendations.jpg";
import amazon4 from "../assets/amazon-4-signin.jpg";

export default function Projects() {
  const [gallery, setGallery] = useState(null); // kaunsa project khula hai
  const [index, setIndex] = useState(0); // kaunsi image dikh rahi hai

  const openGallery = (title, images) => {
    setGallery({ title, images });
    setIndex(0);
  };
  const closeGallery = () => setGallery(null);
  const next = () => setIndex((i) => (i + 1) % gallery.images.length);
  const prev = () =>
    setIndex((i) => (i - 1 + gallery.images.length) % gallery.images.length);

  // Esc aur arrow keys
  useEffect(() => {
    if (!gallery) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeGallery();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [gallery]);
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
          <div
            className="img-wrap"
            onClick={() =>
              openGallery("Amazon Clone", [amazon1, amazon2, amazon3, amazon4])
            }
          >
            <img
              src={amazonHero}
              alt="Amazon Clone Hero Page"
              className="project-img"
            />
            <span className="view-btn">
              <i className="bi bi-zoom-in"></i> View Screenshots
            </span>
          </div>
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
              href="https://github.com/dipanshu0126-web/Amazon-Clone.git"
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="project-card">
          <div
            className="img-wrap"
            onClick={() =>
              openGallery("Netflix Clone", [
                netflix1,
                netflix2,
                netflix3,
                netflix4,
              ])
            }
          >
            <img
              src={netflixHero}
              alt="Netflix Clone Hero Page"
              className="project-img"
            />
            <span className="view-btn">
              <i className="bi bi-zoom-in"></i> View Screenshots
            </span>
          </div>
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
              href="https://github.com/dipanshu0126-web/Netflix-Clone.git"
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
      {gallery && (
        <div className="lightbox" onClick={closeGallery}>
          <div className="lightbox-box" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-top">
              <h3>{gallery.title}</h3>
              <button type="button" className="lb-close" onClick={closeGallery}>
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

            <img
              src={gallery.images[index]}
              alt={gallery.title}
              className="lightbox-img"
            />

            {gallery.images.length > 1 && (
              <div className="lightbox-nav">
                <button type="button" onClick={prev}>
                  <i className="bi bi-arrow-left"></i>
                </button>
                <span>
                  {index + 1} / {gallery.images.length}
                </span>
                <button type="button" onClick={next}>
                  <i className="bi bi-arrow-right"></i>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
