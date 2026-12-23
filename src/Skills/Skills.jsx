import React from "react";
import "./Skills.css";
import htmlLogo from "../assets/html .png";
import cssLogo from "../assets/css.png";
import jsLogo from "../assets/javascript.png";
import reactLogo from "../assets/react.png";
import mongoLogo from "../assets/mongodb..jpg";

export default function Skills() {
  return (
    <>
      <section className="Skills" id="Skills">
        <div className="Title-text">
          <h3>SKILLS</h3>
        </div>
        <div className="Skills-text">
          <h2>Technologies I work with</h2>
          <p>
            Tools I use to turn ideas into fast, responsive and user-friendly
            websites.❤️
          </p>
        </div>
        <div className="Skills-bar">
          <div className="bars">
          <span className="skill-level">Beginner</span>
            <img src={htmlLogo} alt="HTML5" className="skill-logo" />
            <h4>HTML5</h4>
            <div className="progress-bar">
              <div className="HTML">
                <span>90%</span>
              </div>
            </div>
          </div>
          <div className="bars">
          <span className="skill-level">Beginner</span>
            <img src={cssLogo} alt="CSS3" className="skill-logo" />
            <h4>CSS3</h4>
            <div className="progress-bar">
              <div className="CSS">
                <span>85%</span>
              </div>
            </div>
          </div>
          <div className="bars">
          <span className="skill-level">Beginner</span>
            <img src={jsLogo} alt="JavaScript" className="skill-logo" />
            <h4>JAVASCRIPT</h4>
            <div className="progress-bar">
              <div className="JS">
                <span>70%</span>
              </div>
            </div>
          </div>
          <div className="bars">
          <span className="skill-level">Beginner</span>
            <img src={reactLogo} alt="React" className="skill-logo" />
            <h4>REACT</h4>
            <div className="progress-bar">
              <div className="REACT">
                <span>80%</span>
              </div>
            </div>
          </div>
          <div className="bars">
          <span className="skill-level">Beginner</span>
            <img src={mongoLogo} alt="MongoDB" className="skill-logo" />
            <h4>MONGO DB</h4>
            <div className="progress-bar">
              <div className="MONGODB">
                <span>50%</span>
              </div>
            </div>
          </div>
          <div className="bars">
            <p>Currently Learning Badge</p>
            <h3>Going Full Stack</h3>
            <div className="small-titles">
              <div className="learning">Node.js</div>
              <div className="learning">Backend Development</div>
              <div className="learning">Git & GitHub</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
