import "./Home.css";

export default function Home() {
  return (
    <>
      <section className="Home" id="Home">
        <div className="Home-contaner">
          <div className="logo">
            <a href="/portfolio/src/Home"><img src="/PortfolioLogo.png" alt="My Profile" /></a>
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
          <button type="button">
            Let's Connect <i className="bi bi-arrow-right"></i>
          </button>
        </div>

        <main>
          <div className="left-div">
            <p>Hi, I'm</p>

            <h1>Dipanshu Bhatia.</h1>

            <h2>Full Stack Developer</h2>

            <p>
              I build modern, responsive and user-friendly web applications
              using React, JavaScript. I love turning ideas into real products.
            </p>

            <a href="#projects" className="btn">
              View My Work <i className="bi bi-arrow-right"></i>
            </a>

            <a href="/Dipanshu Bhatia Resume.pdf" download className="btn">
              Download Resume
              <i className="bi bi-download"></i>
            </a>

            <div className="social-links">
              <a href="https://github.com/dipanshu0126-web" target="_blank" rel="noreferrer">
                <i className="bi bi-github"></i>
              </a>

              <a href="https://www.linkedin.com/in/dipanshu-bhatia-5bb8293ab/" target="_blank" rel="noreferrer">
                <i className="bi bi-linkedin"></i>
              </a>

              <a href="mailto:dipanshu.bhatia8586@gmail.com">
                <i className="bi bi-envelope"></i>
              </a>
            </div>
          </div>
          <div className="right-div">
            <img src="/dipanshuphoto.png" alt="Dipanshu Bhatia Photo" />
          </div>
        </main>
      </section>
    </>
  );
}
