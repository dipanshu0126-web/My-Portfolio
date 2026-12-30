import "./Home.css";

export default function Home() {
  return (
    <>
      <section className="Home" id="Home">
        <main>
          <div className="left-div">
            <p>Hi, I'm</p>

            <h1>Dipanshu Bhatia.</h1>

            <h2>Full Stack Developer</h2>

            <p>
              I build modern, responsive and user-friendly web applications
              using React, JavaScript. I love turning ideas into real products.
            </p>

            <a href="#Projects" className="btn">
              View My Work <i className="bi bi-arrow-right"></i>
            </a>

            <a href="/Dipanshu Bhatia Resume.pdf" download className="btn">
              Download Resume
              <i className="bi bi-download"></i>
            </a>

            <div className="social-links">
              <a
                href="https://github.com/dipanshu0126-web"
                target="_blank"
                rel="noreferrer"
              >
                <i className="bi bi-github"></i>
              </a>

              <a
                href="https://www.linkedin.com/in/dipanshu-bhatia-5bb8293ab/"
                target="_blank"
                rel="noreferrer"
              >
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
