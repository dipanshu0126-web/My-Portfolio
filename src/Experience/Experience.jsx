import React from "react";
import "./Experience.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Experience() {
  return (
    <section className="Experience" id="Experience">
      <div className="Title-text">
        <h3>EXPERIENCE</h3>
      </div>
      <div className="Experience-text">
        <h2>Where I've worked</h2>
        <p id="para-1">
          Hand-on experience that sharpened my attention to details, teamwork
          and process thinking.❤️
        </p>
      </div>
      <div className="main-contant">
        <div className="experience-left-div">
          <i className="bi bi-briefcase-fill"></i>
          <span className="date-of-exit">DEC 2024 - JUN 2026 | 1.5+ YEARS</span>
          <h1>HR Operations</h1>
          <p id="company-name">Impressions Services Private Limited</p>
          <p id="text">
            Handled daily HR data workflows and operations, which showed me how
            much smoother work could be with the right software and sparked my
            move into Full Stack Development.
          </p>
          <div className="responsibilities">
            <h5>RESPONSIBILITIES</h5>
            <ul>
              <li>
                Managed day-to-day HR Operations, employee databases and
                documentation.
              </li>
              <li>
                Coordinated with employee and department leads to resolve
                queries.
              </li>
              <li>
                Maintained data integrity and prepared periodic reports using MS
                Offlice.
              </li>
              <li>Handled repettive data workflows and manual tasks.</li>
            </ul>
          </div>
          <div className="skill-tags">
            <span className="tags">Logic building</span>
            <span className="tags">Structured problem-solving</span>
            <span className="tags">Analytical data handling</span>
            <span className="tags">Team collabration</span>
            <span className="tags">MS Office</span>
          </div>
        </div>
        <div className="experience-right-div">
          {/* Education Card */}
          <div className="education-card">
              <i className="bi bi-mortarboard-fill"></i>
              <span className="date-of-exit">GRADUATED</span>

              <h1>Bachelor's Degree</h1>

              <p className="college-name">Delhi University — SOL</p>

              <p className="education-description">
                Completed graduation from School of Open Learning, Delhi
                University.
              </p>
          </div>

          {/* Why It Matters Card */}
          <div className="why-it-matters">
            <p className="why-title">WHY IT MATTERS</p>

            <p className="why-description">
              Daily data workflows showed me how much software can simplify
              work. That spark moved me into Full Stack Development, and I now
              bring the same structured thinking to my code.
            </p>

            <div className="all-tags">
              <div className="tags-2">
                <h2>1.5+</h2>
                <p>Years</p>
              </div>

              <div className="tags-2">
                <h2>MS</h2>
                <p>Office</p>
              </div>

              <div className="tags-2">
                <h2>4</h2>
                <p>Projects</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
