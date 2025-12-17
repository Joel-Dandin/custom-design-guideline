# Arcadia Motors Design System

A comprehensive, brand-first design system and styleguide for the fictional automotive company Arcadia Motors. Inspired by leading automotive guidelines, this system defines brand identity, design tokens, UI components, motion principles, and usage rules across digital and physical touchpoints.

## Quick Start

- Browse documentation: see the `docs/` folder for detailed guidelines.
- Preview components: serve the `site/` folder locally to view tokens and components.
- Use tokens: reference `src/styles/core.css` for CSS variables, or import `tokens/*.json` in tooling.

## Contents

- Basics: brand claim, colours, typography, layout structure, imagery, illustration, animation, motion branding, vehicle lettering.
- UI: components (cards, buttons), states and accessibility, functional animation.
- Tokens: colours, typography, spacing, motion, breakpoints, radii, shadows.
- Machine-readable manifest: see `design-system.json` for locations and component metadata.

## Serving the Demo

Use Python to serve the site:

```bash
cd site
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Machine-readable tokens

Tools can consume tokens JSON files (e.g., `tokens/colors.json`) and the manifest (`design-system.json`) to generate consistent UI across apps. All colours follow accessibility guidance; motion respects reduced-motion preferences; components expose variants and required states.
