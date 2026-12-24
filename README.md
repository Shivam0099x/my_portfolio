# Shivam Patel — portfolio

An editorial, responsive portfolio built with React, TypeScript, and Vite. It presents Shivam's work, interests, skills, and supplied portrait with a lightweight CSS illustration system.

## Local setup

```sh
npm install
npm run dev
```

Create a production build with `npm run build`, then preview it with `npm run preview`.

## Content and assets

- Personal links and project descriptions live in `src/data/profile.ts`.
- The supplied portrait is `public/assets/shivam-portrait.png`. Replace that file to update the hero portrait.
- The Resume link points to the Google Drive URL supplied by Shivam.
- Project names and live URLs were supplied by Shivam. Add verified repository URLs, screenshots, and implementation details to the data file when available.

## Deployment

The static Vite output in `dist/` can be deployed to Vercel or another static host. Set the production domain before adding canonical URL and sitemap entries.

## Current limitations

The hero uses the supplied portrait as a static image; it is not a rigged 3D avatar. Project descriptions remain intentionally high level until their repositories or documentation are available. The app does not currently include WebGL, GSAP, Framer Motion, Locomotive Scroll, or automated browser tests.
