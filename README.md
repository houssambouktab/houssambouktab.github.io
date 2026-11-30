# Houssam Bouktab — Software Engineer Portfolio

A premium, editorial single-page portfolio built with React + Vite. The design uses a restrained dark palette with a green accent, expressive typography, asymmetric layouts and purposeful motion.

All content is based on the professional information supplied by Houssam Bouktab. No invented projects, metrics, testimonials, credentials, private URLs or secrets are included.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Sections

1. **Hero** — animated headline, magnetic actions, clickable portrait and case-analysis sequence.
2. **About** — professional summary, working principles and verified facts.
3. **Experience** — interactive four-role timeline covering freelance, startup, company and internship environments.
4. **Selected work** — an intentionally empty archive with a clear place to add verified case studies later.
5. **Technical skills** — technologies grouped by engineering discipline, with no invented proficiency scores.
6. **Education & foundations** — completed degrees, languages and certification.
7. **Contact** — functional email, LinkedIn and GitHub actions.
8. **Footer** — identity, section navigation and social links.

## Motion and interaction

- Masked line reveal on the hero headline and staggered entrance for supporting copy.
- Magnetic buttons that respond subtly to pointer movement and reset on leave or blur.
- Clickable hero portrait with pointer-driven 3D tilt, scroll parallax, a hover scan sweep and a realistic signal glitch on hover/focus: RGB channel split, slice displacement, tracking band and micro-shake. The `real world.` headline emphasis also carries a subtle periodic glitch.
- Case-analysis overlay on portrait click: iris burst from the photo, shutter-style panel unfold, drawn HUD brackets, full-panel scan beam, glitching title, blur-to-focus dossier reveal, progress bar, verified stamp and contact channels after completion.
- Animated section rules, scroll reveals, an ambient progress bar, grain and a stack marquee.
- HUD layer: fine-pointer cursor reticle, vertical scroll scan rail, hero framing marks, archive radar and skill hover scan lines.
- All motion respects `prefers-reduced-motion`; the analysis overlay supports Escape, backdrop click, focus placement and focus return.

## Adding projects later

`src/data/projects.js` is intentionally empty. Add verified project entries there when ready, with truthful copy and only approved visuals. Do not publish private URLs, credentials, database dumps or operational data.

Public assets currently contain only the portrait and `robots.txt`. Add approved project images to `public/` when the case studies are ready.

## Structure

```text
src/
  App.jsx                  Section composition
  components/              Self-contained UI modules
  data/
    profile.js             Verified identity, experience, education, skills, languages
    projects.js            Empty project list for future verified case studies
  hooks/useSmoothScroll.js Lenis smooth scrolling with reduced-motion support
  styles/
    tokens.css             Design tokens
    base.css               Reset and shared primitives
    portfolio.css          Layout, sections, motion and responsive rules
public/
  108460824.png            Portrait
  robots.txt               Basic crawl policy
index.html                 SEO metadata, Open Graph, JSON-LD and noscript fallback
```

## SEO and accessibility

- Semantic `h1`–`h4` structure, skip link, labelled navigation, accessible accordions and a labelled analysis dialog.
- `prefers-reduced-motion` is respected in CSS and Framer Motion.
- SEO title, description, Open Graph metadata, Twitter card, `Person` JSON-LD and a noscript fallback are included.
- No canonical URL is set because no deployment domain has been supplied. Add one in `index.html` when the final domain is known.
- `robots.txt` allows crawling. A sitemap is intentionally omitted until a real domain exists.

## Before publishing

1. Add a canonical URL and sitemap once the deployment domain is known.
2. Add verified case studies and approved visuals to `src/data/projects.js` and `public/` when available.

## Verification

`npm run build` passes. Browser checks should cover desktop, laptop, tablet and mobile widths, all navigation links, the experience accordion, the case-analysis sequence, reduced motion, console errors and image loading.
