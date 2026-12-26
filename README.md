# Shivam Patel — portfolio

An editorial, responsive portfolio built with React, TypeScript, Vite, Three.js, and React Three Fiber. It presents Shivam's work, interests, resume skills, and a generated 3D-styled avatar with interactive WebGL scenes.

## Local setup

```sh
npm install
npm run dev
```

Create a production build with `npm run build`, then preview it with `npm run preview`.

## Content and assets

- Personal links, phone, project details, and skill groups live in `src/data/profile.ts`.
- The generated avatar is `public/assets/shivam-avatar-3d.png`; the original portrait reference is `public/assets/shivam-portrait.png`.
- `src/AvatarScene.tsx` renders the avatar artwork in a pointer-reactive Three.js scene. `src/SkillScene.tsx` renders a 3D node network when the skills section enters view.
- Scroll reveals, skill-chip motion, responsive layouts, and reduced-motion handling are defined in `src/App.tsx` and `src/styles.css`.
- The Resume link points to the Google Drive URL supplied by Shivam.
- Project names and live URLs were supplied by Shivam. Add verified repository URLs, screenshots, and implementation details to the data file when available.

## Deployment

The static Vite output in `dist/` can be deployed to Vercel or another static host. Set the production domain before adding canonical URL and sitemap entries.

## Current limitations

The avatar is a generated 3D-styled character render displayed in an interactive WebGL scene; it is not a rigged GLB model. DevOps and AI skill topics are grouped as areas being developed further. Project descriptions use resume-backed details where available and otherwise stay high level. GSAP, Framer Motion, Locomotive Scroll, and automated browser tests are not currently configured.
