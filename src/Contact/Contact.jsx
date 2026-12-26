import React from "react";
import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./Contact.css";

export default function Contact() {
    const formRef = useRef();

const [loading, setLoading] = useState(false);
const [status, setStatus] = useState("");

const sendEmail = (e) => {
  e.preventDefault();

  setLoading(true);
  setStatus("");

emailjs.sendForm(
  import.meta.env.VITE_EMAIL_SERVICE_ID,
  import.meta.env.VITE_EMAIL_TEMPLATE_ID,
  formRef.current,
  import.meta.env.VITE_EMAIL_PUBLIC_KEY
)
    .then(() => {
      setStatus("Message sent successfully! ❤️");
      formRef.current.reset();
    })
    .catch((error) => {
      console.error(error);
      setStatus("Message failed! Please try again.");
    })
    .finally(() => {
      setLoading(false);
    });
    const sendEmail = async (e) => {
  e.preventDefault();

  setLoading(true);
  setStatus("");

  try {
    await emailjs.sendForm(
      import.meta.env.VITE_EMAIL_SERVICE_ID,
      import.meta.env.VITE_EMAIL_TEMPLATE_ID,
      formRef.current,
      import.meta.env.VITE_EMAIL_PUBLIC_KEY
    );

    setStatus("Message sent successfully! ❤️");
    formRef.current.reset();

  } catch (error) {
    console.error("EmailJS Error:", error);
    setStatus("Message failed! Please try again.");

  } finally {
    setLoading(false);
  }
};
};

  return (
    <section className="Contact" id="Contact">
      <div className="Title-text">
        <h3>CONTACT</h3>
      </div>
      <div className="Contact-text">
        <h2>Let's build something amazing together!</h2>
        <p id="para-1">
          I'm open to new opportunities and exiciting projects. Send me a
          message and I'll get back to you.❤️
        </p>
      </div>
      <div className="main-content">
        <div className="contact-left">
          <span className="links">
            <i className="bi bi-envelope-fill" id="contact-icons"></i>
            <h5>EMAIL</h5>
            <a href="mailto:dipanshu.bhatia8586@gmail.com" id="link-tag">
              dipanshu.bhatia8586@gmail.com
            </a>
          </span>
          <span className="links">
            <i className="bi bi-linkedin" id="contact-icons"></i>
            <h5>LINKEDIN</h5>
            <a
              href="https://www.linkedin.com/in/dipanshu-bhatia-5bb8293ab/"
              id="link-tag"
            >
              linkedIn.com/in/dipanshu-bhatia
            </a>
          </span>
          <span className="links">
            <i className="bi bi-github" id="contact-icons"></i>
            <h5>GITHUB</h5>
            <a href="https://github.com/dipanshu0126-web" id="link-tag">
              github.com/dipanshu0126-web
            </a>
          </span>
          <span className="links">
            <i className="bi bi-file-earmark-pdf-fill" id="contact-icons"></i>
            <h5>RESUME</h5>
            <a href="/Dipanshu Bhatia Resume.pdf" download id="link-tag">
              Dipanshu My Resume (PDF)
            </a>
          </span>
        </div>
        <div className="contact-right">
          <form ref={formRef} onSubmit={sendEmail}>
            <h3>Send me a message</h3>
            <p>Fill the form and I'll reply as soon as I can.</p>
            <div className="user-input">
              <p>YOUR NAME</p>
              <input
  type="text"
  name="user_name"
  placeholder="Enter your name"
  required
/>
              <p>YOUR EMAIL</p>
              <input
  type="email"
  name="user_email"
  placeholder="Enter your email"
  required
/>
            </div>
            <p id="subject">SUBJECT</p>
<input
  type="text"
  name="subject"
  placeholder="What is this about?"
  required
  id="user-subject"
/>
            <p id="message">MESSAGE</p>
<textarea
  name="message"
  placeholder="Write your message here..."
  required
  id="user-message"
/>
            <button type="submit" disabled={loading}>
  {loading ? "Sending..." : "Send Message"}
</button>

{status && <p>{status}</p>}
          </form>
        </div>
      </div>
      <footer>
        <hr></hr>
        <div className="footer">
          <p>
            {" "}
            <i className="bi bi-c-circle"></i>2026 Dipanshu Bhatia. All rights
            reserved.
          </p>
          <p>Build with React ❤️</p>
        </div>
      </footer>
    </section>
  );
}
