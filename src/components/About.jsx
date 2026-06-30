import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { STACK_LAYERS, STATS } from "../data.js";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-text p, .about-text .sec-head *", {
        scrollTrigger: { trigger: root.current, start: "top 75%" },
        opacity: 0,
        y: 24,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.from(".stat", {
        scrollTrigger: { trigger: ".stat-row", start: "top 85%" },
        opacity: 0,
        y: 24,
        duration: 0.6,
        stagger: 0.1,
      });

      document.querySelectorAll(".stat .num").forEach((el) => {
        const target = parseInt(el.dataset.count, 10);
        gsap.fromTo(
          el,
          { innerText: 0 },
          {
            innerText: target,
            duration: 1.6,
            ease: "power2.out",
            snap: { innerText: 1 },
            scrollTrigger: { trigger: el, start: "top 90%" },
            onUpdate: function () {
              el.innerText = Math.floor(el.innerText) + (el.dataset.suffix || "");
            },
          }
        );
      });

      gsap.to(".stack-layer", {
        scrollTrigger: { trigger: ".stack-vis", start: "top 75%" },
        opacity: 1,
        x: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section" id="about" ref={root}>
      <div className="wrap about-grid">
        <div className="about-text">
          <p className="sec-tag">who am i</p>
          <h2 className="sec-title" style={{ marginBottom: 24 }}>
            About me
          </h2>
          <p>
            I'm a <strong>Full Stack MERN Developer</strong> from Pakistan, focused on
            building responsive, scalable web applications that feel as good to use
            as they are reliable to run.
          </p>
          <p>
            I work across the stack — <strong>React &amp; Next.js</strong> on the front
            end, <strong>Node.js &amp; Express</strong> on the server, and{" "}
            <strong>MongoDB</strong> for data — and I'm currently deepening my skills in{" "}
            <strong>AI integration</strong>.
          </p>
          <p>
            Long term, the goal is to build products with real impact and eventually
            launch my own software house.
          </p>

          <div className="stat-row">
            {STATS.map((s) => (
              <div className="stat" key={s.label}>
                <div className="num" data-count={s.count} data-suffix={s.suffix}>
                  0
                </div>
                <div className="label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="stack-vis">
          {STACK_LAYERS.map((l) => (
            <div className="stack-layer" key={l.name}>
              <div className="ic">{l.tag}</div>
              <div className="meta">
                <b>{l.name}</b>
                <span>{l.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
