export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-inner">
        <p>© {new Date().getFullYear()} Md Usman Khan — built with React &amp; GSAP.</p>
        <a className="back-top" href="#top">
          back to top ↑
        </a>
      </div>
    </footer>
  );
}
