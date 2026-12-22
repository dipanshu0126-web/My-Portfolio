import React from "react";
import "./Skills.css";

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
            <i className="bi bi-filetype-html"></i>
            <h4>HTML5</h4>
            <div className="progress-bar">
              <div className="HTML">
                <span>90%</span>
              </div>
            </div>
          </div>
          <div className="bars">
            <i className="bi bi-filetype-css"></i>
            <h4>CSS3</h4>
            <div className="progress-bar">
              <div className="CSS">
                <span>85%</span>
              </div>
            </div>
          </div>
          <div className="bars">
            <i className="bi bi-filetype-js"></i>
            <h4>JAVASCRIPT</h4>
            <div className="progress-bar">
              <div className="JS">
                <span>70%</span>
              </div>
            </div>
          </div>
          <div className="bars">
            <i className="bi bi-filetype-jsx"></i>
            <h4>REACT</h4>
            <div className="progress-bar">
              <div className="REACT">
                <span>80%</span>
              </div>
            </div>
          </div>
          <div className="bars">
            <i className="bi bi-database"></i>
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
