// All editable content lives here — update this file to personalize the site.

export const PROFILE = {
  name: "Md Usman Khan",
  role: "Full Stack MERN Developer",
  location: "Pakistan",
  email: "usmankhan125w@gmail.com",
  github: "https://github.com/MdUsmanKhans",
  linkedin: "https://www.linkedin.com/in/md-usman-khan-0b64a02b3/",
  instagram: "https://instagram.com/usman.____.khan",
  facebook: "https://facebook.com/usman.khan",
};

export const NAV = [
  { n: "01", label: "about", href: "#about" },
  { n: "02", label: "stack", href: "#stack" },
  { n: "03", label: "work", href: "#work" },
  { n: "04", label: "contact", href: "#contact" },
];

export const TECH = [
  ["html", "HTML5"], ["css", "CSS3"], ["js", "JavaScript"], ["ts", "TypeScript"],
  ["react", "React"], ["nextjs", "Next.js"], ["redux", "Redux"], ["nodejs", "Node.js"],
  ["express", "Express"], ["mongodb", "MongoDB"], ["firebase", "Firebase"], ["tailwind", "Tailwind"],
  ["bootstrap", "Bootstrap"], ["python", "Python"], ["git", "Git"], ["github", "GitHub"],
  ["vscode", "VS Code"], ["figma", "Figma"],
];

// Real projects — pulled from your live Netlify deployments.
// `code` points to your GitHub profile since individual repo links weren't provided —
// update each to the specific repo URL once you have them.
export const PROJECTS = [
  {
    idx: "P01",
    name: "Dentelo",
    desc: "A dental clinic landing page with service highlights, doctor profiles, appointment booking and a blog section.",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive"],
    image: "https://dentel0.netlify.app/assets/images/hero-banner.png",
    demo: "https://dentel0.netlify.app/",
    code: "https://github.com/MdUsmanKhans",
  },
  {
    idx: "P02",
    name: "Evara Bridal Shop",
    desc: "A fashion e-commerce storefront with category browsing, product cards, hover image swaps and a newsletter signup.",
    tags: ["E-commerce", "HTML5", "CSS3", "JavaScript"],
    image: "https://ali-bridal-shop.netlify.app/assets/img/home-img.png",
    demo: "https://ali-bridal-shop.netlify.app/",
    code: "https://github.com/MdUsmanKhans",
  },
  {
    idx: "P03",
    name: "Pulse — Internal Dashboard",
    desc: "A React-powered internal analytics dashboard concept, built and deployed as a single-page application.",
    tags: ["React", "Dashboard", "SPA"],
    image: null,
    demo: "https://whimsical-quokka-a39103.netlify.app/",
    code: "https://github.com/MdUsmanKhans",
  },
  {
    idx: "P04",
    name: "E-Commerce Web",
    desc: "A multi-page clothing store with featured products, new arrivals, promotions and a full cart flow.",
    tags: ["E-commerce", "HTML5", "CSS3", "JavaScript"],
    image: "https://e-commerce-web-01.netlify.app/img/products/f1.jpg",
    demo: "https://e-commerce-web-01.netlify.app/",
    code: "https://github.com/MdUsmanKhans",
  },
  {
    idx: "P05",
    name: "Gamepad — Brand Site",
    desc: "A single-page product branding site for a video-game controller, with a hero slider, catalog and testimonials.",
    tags: ["Single Page", "HTML5", "CSS3"],
    image: "https://single-page-branding-website.netlify.app/images/img-1.png",
    demo: "https://single-page-branding-website.netlify.app/",
    code: "https://github.com/MdUsmanKhans",
  },
  {
    idx: "P06",
    name: "Eva Fashion",
    desc: "A clothing & accessories storefront with category highlights, new-arrival grids and an about/services section.",
    tags: ["E-commerce", "HTML5", "CSS3", "JavaScript"],
    image: "https://eva-fashion.netlify.app/assets/img/gallery/popular1.png",
    demo: "https://eva-fashion.netlify.app/",
    code: "https://github.com/MdUsmanKhans",
  },
  {
    idx: "P07",
    name: "Anon — eCommerce",
    desc: "A full-featured multi-category storefront: mega-menu navigation, deal timers, best sellers, and a blog section.",
    tags: ["E-commerce", "HTML5", "CSS3", "JavaScript"],
    image: "https://anon-sunglasses.netlify.app/assets/images/banner-2.jpg",
    demo: "https://anon-sunglasses.netlify.app/",
    code: "https://github.com/MdUsmanKhans",
  },
  {
    idx: "P08",
    name: "3D Solar System Simulation",
    desc: "An interactive Three.js simulation of the solar system with realistic and scaled views, and live planet data on hover.",
    tags: ["Three.js", "JavaScript", "WebGL"],
    image: null,
    demo: "https://nasa-project-demo.netlify.app/",
    code: "https://github.com/MdUsmanKhans",
  },
  {
    idx: "P09",
    name: "Elara Voss — Photography",
    desc: "An animated, anti-gravity-themed photography portfolio built to showcase imagery through scroll-driven motion.",
    tags: ["Animation", "Portfolio", "GSAP"],
    image: null,
    demo: "https://elaravoss-portfolio.netlify.app/",
    code: "https://github.com/MdUsmanKhans",
  },
];

export const STACK_LAYERS = [
  { name: "MongoDB", role: "Database layer · documents & schemas", tag: "DB" },
  { name: "Express.js", role: "Application layer · routing & middleware", tag: "API" },
  { name: "React.js", role: "Presentation layer · components & state", tag: "UI" },
  { name: "Node.js", role: "Runtime layer · server & services", tag: "RT" },
];

export const STATS = [
  { count: 15, suffix: "+", label: "PROJECTS BUILT" },
  { count: 4, suffix: "", label: "CORE STACK LAYERS" },
  { count: 100, suffix: "%", label: "RESPONSIVE BY DEFAULT" },
];
