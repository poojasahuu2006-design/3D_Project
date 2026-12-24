# 3D Dog Studio Clone

An interactive 3D web experience built with **React**, **Vite**, **Three.js / React Three Fiber**, **Drei**, and **GSAP (ScrollTrigger)**.

> Note: This is an educational/practice project inspired by Dogstudio. Do not use third-party brand names or assets commercially without permission.

## Features

- Draco-compressed 3D dog model (`public/models/dog.drc.glb`) with idle animation (`Take 001`)
- Custom GLSL `onBeforeCompile` matcap transition shader across 20 matcaps (`public/matcap/`)
- Procedural glossy black-pupil eye matcap separated from body fur normals
- Scroll-driven position & rotation timeline with GSAP `ScrollTrigger`
- Project title hover transitions syncing fullscreen backgrounds and 3D dog matcaps
- Production `netlify.toml` with security headers, CSP, caching, and SPA redirects

## Local Development

```bash
npm install
npm run dev
```

## Lint & Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Deploy to Netlify

1. Push the repository to GitHub.
2. Connect the repo in Netlify (settings are preconfigured via `netlify.toml`):
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
3. Alternatively, run `npm run build` and drag the generated `dist/` folder into Netlify Drop.
