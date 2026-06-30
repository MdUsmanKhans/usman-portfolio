# Md Usman Khan — Portfolio

A fully animated, responsive portfolio built with **React 18 + Vite + GSAP (ScrollTrigger)**.

## Quick start

```bash
npm install
npm run dev       # local dev server
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Editing content

Everything you'll want to personalize lives in **`src/data.js`**:
- profile info & social links
- nav items
- tech stack icons (uses [skillicons.dev](https://skillicons.dev))
- projects (swap in your real repos/links)
- the "stack" layer cards and about-section stats

GitHub stats cards pull live from `github-readme-stats` using the username
set in `src/components/GithubStats.jsx`.

## Deploying

This is a static Vite build — deploy the `dist/` folder to **Vercel**,
**Netlify**, **GitHub Pages**, or any static host.

```bash
npm run build
```

## Stack

- React 18
- Vite
- GSAP + ScrollTrigger for scroll-based and timeline animations
- Plain CSS (custom properties / design tokens in `src/index.css`)
