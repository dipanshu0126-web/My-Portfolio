import React from "react";
import "./AboutMe.css";

export default function AboueMe() {
  return (
    <>
      <section className="AboutMe" id="About">
        <div className="About-Container">
          <div className="About-left-div">
            <h3>About Me</h3>
            <p>
              I'm Dipanshu Bhatia, a passionate Full Stack Developer who loves
              crafting clean, efficient and impactfull web experience with a
              strong foundation in web technologies and a probelm-solving
              mindset. I enjoy building solutions hat make a real difference.
            </p>
            <button type="button">
              Know More About Me <i className="bi bi-arrow-right"></i>
            </button>
          </div>
          <div className="About-right-div">
            <div className="about-card">
              <i class="bi bi-briefcase-fill"></i>
              <p>1.5+ Years</p>
              <p>HR Operations Experience</p>
            </div>
            <div className="about-card">
              <i class="bi bi-mortarboard-fill"></i>
              <p>Graduated</p>
              <p>Delhi University SOL (Bachelor's Degree)</p>        
            </div>
            <div className="about-card">
              <i class="bi bi-code-slash"></i>
              <p>Full Stack Developer</p>
              <p>Currentlu Learning & Building</p>
            </div>
            <div className="about-card">
              <i class="bi bi-lightbulb-fill"></i>
              <p>Problem Solving</p>
              <p>Analytical Mindset & Logical Thinker</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
