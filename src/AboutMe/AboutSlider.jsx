import "./AboutSlider.css";
import React, { useState } from "react";

const steps = [
  {
    label: "STEP 1 · MY JOURNEY",
    title: "How and why I started",
    content: (
      <>
        <p>
          I began my career in HR operations, working with employee data and
          documentation every day. I noticed how much smoother the work could
          be with the right software.
        </p>
        <p>
          That curiosity pulled me towards web development, and I decided to
          make it my career.
        </p>
      </>
    ),
  },
  {
    label: "STEP 2 · MY EXPERIENCE",
    title: "HR Operations",
    content: (
      <>
        <p className="meta">
          Impression Services Private Limited · Dec 2024 – Jun 2026
        </p>
        <ul>
          <li>Managed day-to-day HR operations, employee databases and documentation.</li>
          <li>Coordinated with employees and department leads to resolve queries.</li>
          <li>Maintained data integrity and prepared reports using MS Office.</li>
        </ul>
      </>
    ),
  },
  {
    label: "STEP 3 · MY EDUCATION",
    title: "Where I studied",
    content: (
      <>
        <p className="meta">Bachelor's Degree</p>
        <p>Delhi University — School of Open Learning (SOL)</p>
        <span className="pill">Graduation Completed</span>
      </>
    ),
  },
  {
    label: "STEP 4 · MY DEVELOPER JOURNEY",
    title: "How I learned to code",
    content: (
      <ul>
        <li><b>HTML &amp; CSS:</b> structure, Flexbox, Grid, responsive design.</li>
        <li><b>JavaScript:</b> DOM, events and small interactive projects.</li>
        <li><b>React:</b> Daily Quote Moment and FontStylo.</li>
        <li><b>Backend:</b> currently learning MongoDB and server-side concepts.</li>
      </ul>
    ),
  },
  {
    label: "STEP 5 · INTERESTS & GOALS",
    title: "What drives me",
    content: (
      <ul>
        <li>Building creative, user-friendly websites.</li>
        <li>Learning new technologies.</li>
        <li>Becoming a skilled Full Stack Developer.</li>
      </ul>
    ),
  },
];

export default function AboutSlider({ open, onClose }) {
  const [index, setIndex] = useState(0);

  const step = steps[index];
  const last = steps.length - 1;

  const next = () => setIndex(index + 1);
  const prev = () => setIndex(index - 1);

  return (
    <div className={open ? "about-slider open" : "about-slider"}>
      <div className="slider-top">
        <button type="button" className="back-btn" onClick={onClose}>
          ← Home
        </button>
      </div>

      <div className="slider-stage">
        <div className="slide">
          <p className="slide-label">{step.label}</p>
          <h2>{step.title}</h2>
          <div className="slide-body">{step.content}</div>
        </div>
      </div>

      <div className="slider-controls">
        <button type="button" className="arrow" onClick={prev} disabled={index === 0}>
          ←
        </button>

        <span className="count">
          {index + 1} / {steps.length}
        </span>

        <button type="button" className="arrow" onClick={next} disabled={index === last}>
          →
        </button>
      </div>
    </div>
  );
}