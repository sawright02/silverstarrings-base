# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Silver Star Ring Co. is a luxury PWA/static website for a Chattanooga-based artisan jeweler that transforms antique sterling silver spoons into heirloom rings. It is built with vanilla HTML5/CSS3/ES6+ JavaScript — no frameworks, no build toolchain, no npm dependencies.

## Running Locally

```bash
npx serve -p 5173 .
```

Open `http://localhost:5173`. There is no build step.

## Architecture

### File Structure

```
index.html        # Single-page app — all content sections in one file
css/styles.css    # All styles (~1,200 lines)
js/app.js         # All JavaScript (~190 lines)
sw.js             # Service Worker (cache-first, offline support)
manifest.json     # PWA manifest
icons/            # SVG PWA icons (192px, 512px)
```

### How the SPA Works

`index.html` contains every section as anchor targets (`#hero`, `#story`, `#collections`, `#craft`, `#materials`, `#testimonials`, `#contact`). Navigation is smooth-scroll via `app.js`. There is no client-side router.

### JavaScript (`app.js`)

Responsibilities (all vanilla JS, no dependencies):
- Mobile hamburger menu toggle
- Smooth-scroll anchor navigation
- `IntersectionObserver`-based reveal animations
- Active nav link highlighting on scroll
- Contact form submission UI (success state only — no backend)
- PWA Service Worker registration
- Reduced-motion preference detection for marquee

### CSS (`styles.css`)

- **Design tokens** defined as CSS custom properties at `:root`
- **Mobile-first** responsive design with breakpoints at 1100px, 900px, 860px, 640px
- **Typography**: Cormorant Garamond (serif, headings) + DM Sans (sans-serif, body) via Google Fonts
- **Animations**: IntersectionObserver-triggered `.reveal` classes, floating hero icon, marquee

### Brand Color Tokens

```css
--cream: #F4EFE4   /* primary background */
--olive: #A4A42E   /* accent / CTA buttons */
--crimson: #8B2020 /* secondary accent */
--bark: #1E1710    /* dark text / primary buttons */
--sand: #C8B99A    /* borders */
--stone: #9E917E   /* muted text */
```

### PWA

`sw.js` uses a cache-first strategy. It precaches the HTML, CSS, JS, manifest, and icons. Google Fonts are also cached. For offline navigation, it falls back to `index.html`.

## Key Limitations to Be Aware Of

- **Contact form has no backend** — it shows a success message but does not send data anywhere. Any backend integration (Formspree, Netlify Forms, a serverless function, etc.) needs to be wired up in `app.js`.
- **No package.json** — `npx serve` is the only Node.js tooling used. Installing npm packages would require creating one first.
- **All ring graphics are inline SVGs** embedded directly in `index.html`. Editing ring designs means editing SVG markup inside the HTML.
