import { useState } from "react";
import { NAV, PROFILE } from "../data.js";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="site-nav">
      <div className="nav-inner">
        <a className="logo" href="#top">
          <span className="dot"></span>usman.dev
        </a>

        <div className={"nav-links" + (open ? " open" : "")}>
          {NAV.map((item) => (
            <a key={item.n} href={item.href} onClick={() => setOpen(false)}>
              <span className="num">{item.n}</span>
              {item.label}
            </a>
          ))}
        </div>

        <a className="nav-cta" href={`mailto:${PROFILE.email}`}>
          say_hello()
        </a>

        <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
