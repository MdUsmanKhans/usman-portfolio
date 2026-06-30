import { useEffect, useRef } from "react";
import gsap from "gsap";
import { PROFILE } from "../data.js";

export default function Hero() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.to(".eyebrow", { opacity: 1, duration: 0.6 })
        .to(".hero h1 .line span", { y: "0%", duration: 0.9, stagger: 0.12 }, "-=0.3")
        .to(".hero-sub", { opacity: 1, duration: 0.7 }, "-=0.4")
        .to(".hero-actions", { opacity: 1, duration: 0.6 }, "-=0.5")
        .to(".hero-socials", { opacity: 1, duration: 0.6 }, "-=0.5")
        .to(
          ".portrait-frame",
          { opacity: 1, y: 0, duration: 1.1, ease: "power4.out" },
          "-=1.2"
        )
        .to(
          ".terminal-float",
          { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: "back.out(1.5)" },
          "-=0.6"
        );

      gsap.utils.toArray(".term-line").forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0 },
          { opacity: 1, duration: 0.05, delay: 1.3 + i * 0.18 }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="top" ref={root}>
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow">FULL STACK MERN DEVELOPER · BASED IN {PROFILE.location.toUpperCase()}</p>
          <h1>
            <span className="line">
              <span>Building products</span>
            </span>
            <span className="line">
              <span>
                at the <span className="accent">intersection</span>
              </span>
            </span>
            <span className="line">
              <span>of design &amp; code.</span>
            </span>
          </h1>
          <p className="hero-sub">
            I'm <span className="hl">{PROFILE.name}</span> — I design and ship responsive,
            scalable web applications with React, Node.js and MongoDB, end to end,
            from schema to ship.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#work">
              View work →
            </a>
            <a className="btn btn-ghost" href="#contact">
              Let's talk
            </a>
          </div>
          <div className="hero-socials">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" title="GitHub">GH</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" title="LinkedIn">in</a>
            <a href={`mailto:${PROFILE.email}`} title="Email">@</a>
            <a href={PROFILE.instagram} target="_blank" rel="noreferrer" title="Instagram">IG</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait-frame">
            <span className="portrait-tag">{"Usman Khan"}</span>
            <img src="/usman.png" alt={PROFILE.name} />
          </div>

          <div className="terminal terminal-float">
            <div className="term-bar">
              <span className="tdot" style={{ background: "#ff5f56" }}></span>
              <span className="tdot" style={{ background: "#ffbd2e" }}></span>
              <span className="tdot" style={{ background: "#27c93f" }}></span>
              <span className="term-title">usman.dev — zsh</span>
            </div>
            <div className="term-body">
              <div className="ln term-line">
                <span className="num">1</span>
                <span className="key">const</span> <span className="prop">developer</span> = {"{"}
              </div>
              <div className="ln term-line">
                <span className="num">2</span>&nbsp;&nbsp;<span className="prop">name</span>:{" "}
                <span className="str">"{PROFILE.name}"</span>,
              </div>
              <div className="ln term-line">
                <span className="num">3</span>&nbsp;&nbsp;<span className="prop">role</span>:{" "}
                <span className="str">"Full Stack Developer"</span>,
              </div>
              <div className="ln term-line">
                <span className="num">4</span>&nbsp;&nbsp;<span className="prop">stack</span>: [
                <span className="str">"Mongo"</span>, <span className="str">"Express"</span>,{" "}
                <span className="str">"React"</span>, <span className="str">"Node"</span>],
              </div>
              <div className="ln term-line">
                <span className="num">5</span>&nbsp;&nbsp;<span className="fn">isHiring</span>:{" "}
                <span className="key">true</span>,
              </div>
              <div className="ln term-line">
                <span className="num">6</span>
                {"}"};
              </div>
              <div className="ln term-line">
                <span className="num">7</span>
                <span className="fn">developer</span>.<span className="fn">buildProducts</span>()
                <span className="cursor-blink"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
