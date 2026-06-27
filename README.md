# Sachin — Portfolio

A premium, animated personal portfolio built with React 19, Vite, Tailwind CSS,
Framer Motion, GSAP, React Three Fiber, and Lenis smooth scroll.

## Quick start

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  components/   Reusable UI pieces (Navbar, Footer, Loader, modal, buttons, neural background)
  sections/     One file per page section (Hero, About, Skills, Projects, Timeline, Achievements, Contact)
  hooks/        useLenis (smooth scroll), useCounter (animated count-up)
  constants/    data.js — ALL editable content lives here (name, skills, projects, timeline, etc.)
  utils/        gsapSetup.js — registers the GSAP ScrollTrigger plugin
  styles/       index.css — Tailwind directives + a few global keyframes
public/         favicon.svg
```

## Customize your content

Almost everything you'd want to change lives in **`src/constants/data.js`**:

- `PROFILE` — name, title, university, location, email, social links, resume URL
- `TYPEWRITER_PHRASES` — the rotating phrases in the hero subtitle
- `SKILLS` — grouped by category, each with a `level` (0–100) that drives the bar fill
- `PROJECTS` — title, description, tags, GitHub/demo links, and the case-study text shown in the modal
- `TIMELINE` — your education/career timeline entries
- `ACHIEVEMENTS` / `ABOUT_STATS` — the animated counter cards

Search for `TODO` comments in that file — they mark every placeholder link
(GitHub, LinkedIn, email, resume) that you should replace with your own.

## Wiring up the contact form (EmailJS)

The contact form in `src/sections/Contact.jsx` is wired to call EmailJS but
needs your own credentials:

1. Create a free account at [emailjs.com](https://www.emailjs.com/).
2. Create an Email Service and an Email Template (the template should expect
   `user_name`, `user_email`, and `message` variables — these match the
   form's `name` attributes already).
3. Copy your Service ID, Template ID, and Public Key into the three constants
   at the top of `Contact.jsx`:

```js
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
```

Until you do this, submitting the form will show the error state — that's
expected and harmless.

## The hero background

`src/components/NeuralBackground.jsx` renders a small live "neural network"
in the hero using React Three Fiber: nodes drift slowly and connect to
nearby nodes (blue) and to your cursor (amber) when close. It's intentionally
lightweight (70 nodes, orthographic camera, no post-processing) to stay fast.

## Performance notes

- Below-the-fold sections (`About` through `Contact`) are loaded with
  `React.lazy` + `Suspense`, so the initial JS payload only includes the
  Hero and its Three.js dependency.
- `vite.config.js` splits `three`/`@react-three/fiber`/`@react-three/drei`,
  `gsap`, and `framer-motion` into separate cacheable chunks.
- Gzip compression is enabled at build time via `vite-plugin-compression`.
- All animations respect `prefers-reduced-motion` (see `src/styles/index.css`
  and `useLenis.js`).
- Run `npm run build` then audit with Lighthouse (Chrome DevTools → Lighthouse)
  to verify scores in your specific deployment environment — exact numbers
  depend on hosting, image weights, and font-loading strategy, which are
  outside what a static template can guarantee on its own.

## Deploying

Any static host works since this builds to plain HTML/CSS/JS:

```bash
npm run build
```

Upload the contents of `dist/` to Vercel, Netlify, GitHub Pages, or any
static host of your choice.
