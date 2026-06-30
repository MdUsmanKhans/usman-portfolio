import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { TECH } from "../data.js";

gsap.registerPlugin(ScrollTrigger);

export default function Stack() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".sec-head *", {
        scrollTrigger: { trigger: root.current, start: "top 80%" },
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.1,
      });

      gsap.to(".tech-item", {
        scrollTrigger: { trigger: ".tech-grid", start: "top 85%" },
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        stagger: { each: 0.045, grid: "auto", from: "start" },
        ease: "back.out(1.6)",
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="section"
      id="stack"
      ref={root}
      style={{ background: "linear-gradient(180deg, transparent, rgba(0,191,255,0.025), transparent)" }}
    >
      <div className="wrap">
        <div className="sec-head">
          <p className="sec-tag">toolbox</p>
          <h2 className="sec-title">Tech I build with</h2>
        </div>
        <div className="tech-grid">
          {TECH.map(([icon, label]) => (
            <div className="tech-item" key={icon}>
              <img src={`https://skillicons.dev/icons?i=${icon}`} alt={label} loading="lazy" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
