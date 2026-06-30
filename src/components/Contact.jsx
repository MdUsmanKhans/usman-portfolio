import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { PROFILE } from "../data.js";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const root = useRef(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".sec-head *, .contact-left p, .contact-links a, .form-card", {
        scrollTrigger: { trigger: root.current, start: "top 78%" },
        opacity: 0,
        y: 24,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
      });
    }, root);

    return () => ctx.revert();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const subject = encodeURIComponent("Portfolio inquiry from " + (fd.get("name") || ""));
    const body = encodeURIComponent(fd.get("message") || "");
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section className="section" id="contact" ref={root}>
      <div className="wrap contact-grid">
        <div className="contact-left">
          <p className="sec-tag">get in touch</p>
          <h2 className="sec-title" style={{ marginBottom: 18 }}>
            Let's build something.
          </h2>
          <p>
            Have a project in mind, or just want to say hi? My inbox is open — I
            usually reply within a day.
          </p>
          <div className="contact-links">
            <a href={`mailto:${PROFILE.email}`}>
              Email <span className="arrow">↗</span>
            </a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer">
              GitHub <span className="arrow">↗</span>
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <span className="arrow">↗</span>
            </a>
            <a href={PROFILE.instagram} target="_blank" rel="noreferrer">
              Instagram <span className="arrow">↗</span>
            </a>
            <a href={PROFILE.facebook} target="_blank" rel="noreferrer">
              Facebook <span className="arrow">↗</span>
            </a>
          </div>
        </div>

        <form className="form-card" onSubmit={handleSubmit}>
          <div className="field">
            <label>NAME</label>
            <input name="name" type="text" placeholder="Your name" required />
          </div>
          <div className="field">
            <label>EMAIL</label>
            <input name="email" type="email" placeholder="you@example.com" required />
          </div>
          <div className="field">
            <label>MESSAGE</label>
            <textarea name="message" rows="4" placeholder="Tell me about your project..." required></textarea>
          </div>
          <button type="submit" className="btn btn-primary">
            {sent ? "Opening mail app…" : "Send message →"}
          </button>
        </form>
      </div>
    </section>
  );
}
