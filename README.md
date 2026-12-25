# PoojaStudio — Interactive 3D Footwear Lab

An interactive 3D web experience built with **React**, **Vite**, **Three.js / React Three Fiber**, **Drei**, and **GSAP (ScrollTrigger)** to explore real-time glTF 2.0 rendering, PBR material variants, custom GLSL shaders, and scroll-driven choreography.

## Features

- **glTF 2.0 & `KHR_materials_variants`:** Dynamically extracts and swaps three PBR finishes (`Midnight`, `Beach`, `Street`) packed into a single shared-geometry sneaker asset (`public/models/shoe.glb`).
- **Custom GLSL Shader (`onBeforeCompile`):** Diagonal heel-to-toe colorway wipe transition with a glowing leading seam edge, preserving full normal-mapped PBR lighting and occlusion.
- **Prism Shader Mode:** Real-time view-space normal Fresnel thin-film iridescence powered by an animated cosine palette shader.
- **Procedural Studio Lighting:** CSP-friendly `<Environment>` with `<Lightformer>` softboxes (zero external HDR network fetches), directional rim lighting, and `<ContactShadows>`.
- **Scroll Choreography & Parallax:** GSAP `ScrollTrigger` transitions the sneaker smoothly across Overview, Editions, and Craft sections alongside continuous floating motion and mouse parallax.
- **Interactive UI:** Hero colorway swatch switcher, edition hover/click backdrop crossfades, animated navigation drawer (`Esc` to close), custom geometric sneaker preloader, and WebGL error boundary.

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

## Credits & Licensing

- **3D Model (`public/models/shoe.glb`):** *Materials Variants Shoe* — © 2021, Shopify, from the official [KhronosGroup/glTF-Sample-Assets](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/MaterialsVariantsShoe) repository. Licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). Used here with attribution and modified dynamically at runtime via custom GLSL shaders.
- **Editorial Backdrops (`public/images/`):** Original AI-generated architectural and coastal background imagery (`midnight.jpg`, `beach.jpg`, `street.jpg`) paired with procedural CSS gradients for the Hero and Prism modes.
- **Typography:** Inter and Playfair Display via Google Fonts.
- **Note on Git History:** If you cloned or forked this project from an earlier educational prototype before the footwear redesign, create a fresh git history before publishing publicly to GitHub so no older assets remain in commit history.

## Deploy to Netlify

1. Push the repository to GitHub.
2. Connect the repo in Netlify (settings are preconfigured via `netlify.toml`):
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
3. Alternatively, run `npm run build` and drag the generated `dist/` folder into Netlify Drop.
