import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { PROJECTS } from "../data.js";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".sec-head *, .proj-note", {
        scrollTrigger: { trigger: root.current, start: "top 80%" },
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.1,
      });

      gsap.to(".proj-card", {
        scrollTrigger: { trigger: ".proj-grid", start: "top 80%" },
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section" id="work" ref={root}>
      <div className="wrap">
        <div className="sec-head">
          <p className="sec-tag">selected-work</p>
          <h2 className="sec-title">Things I've built</h2>
        </div>

        <div className="proj-grid">
          {PROJECTS.map((p) => (
            <a className="proj-card" key={p.idx} href={p.demo} target="_blank" rel="noreferrer">
              <div className="proj-top">
                <span className="proj-idx">{p.idx}</span>
                <span className="proj-go">live demo →</span>
              </div>
              <h4>{p.name}</h4>
              <p>{p.desc}</p>
              <div className="proj-tags">
                {p.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
