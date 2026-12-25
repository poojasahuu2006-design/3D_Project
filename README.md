# PoojaStudio — Interactive 3D Footwear Lab

An interactive 3D web experience built with **React**, **Vite**, **Three.js**, **React Three Fiber**, **Drei**, and **GSAP ScrollTrigger**.

## Features

- **glTF 2.0 & `KHR_materials_variants`:** Swaps three PBR colorways (`Midnight`, `Beach`, `Street`) dynamically from a single shared sneaker model (`public/models/shoe.glb`).
- **Custom GLSL Shaders (`onBeforeCompile`):** Heel-to-toe diagonal wipe transition with a glowing seam edge and an animated Fresnel **Prism** mode.
- **Procedural Studio Lighting:** Lightweight `<Environment>` softboxes (`<Lightformer>`), directional rim lights, ACES Filmic tone mapping, and `<ContactShadows>`.
- **Scroll Choreography & Parallax:** GSAP `ScrollTrigger` animates camera-aligned shoe movement across sections alongside subtle levitation and cursor tilt.
- **Interactive UI:** Colorway swatch pills, hover/click backdrop transitions, custom SVG preloader (`useProgress`), keyboard-accessible menu drawer (`Esc`), and WebGL error boundary.

## Getting Started

```bash
npm install
npm run dev
```

### Lint & Build

```bash
npm run lint
npm run build
npm run preview
```

## Credits & Licensing

- **3D Model (`public/models/shoe.glb`):** *Materials Variants Shoe* — © 2021, Shopify, from [KhronosGroup/glTF-Sample-Assets](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/MaterialsVariantsShoe), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- **Backdrops (`public/images/`):** Original AI-generated architectural and coastal backgrounds (`midnight.jpg`, `beach.jpg`, `street.jpg`), paired with CSS gradients for the Hero and Prism modes.
- **Typography:** Inter and Playfair Display via Google Fonts.
