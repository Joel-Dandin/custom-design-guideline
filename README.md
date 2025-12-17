# Arcadia Atelier + Automotive Domain

This repository now separates the premium, domain-agnostic design language (Arcadia Atelier) from automotive-specific guidance and examples. Use Atelier when you need a refined, reusable language; use the Automotive package for vehicle-specific content.

## Quick Start

- Browse documentation: see the `docs/` folder for detailed guidelines.
- Preview components: serve the `site/` folder locally to view tokens and components.
- Use tokens: reference `src/styles/core.css` for CSS variables, or import `tokens/*.json` in tooling.

## Contents

- Premium design language: see `arcadia-atelier/`
- Automotive domain package: see `domain/automotive/`
- Shared docs: `docs/` (legacy unified docs)
- Tokens: `tokens/` (shared scales)
- UI integration: `shadcn-arcadia/` (Atelier). Automotive examples in `domain/automotive/examples/`.

## Serving the Demo

Use Python to serve the site:

```bash
cd site
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Machine-readable tokens

Tools can consume tokens JSON files (e.g., `tokens/colors.json`) and the manifest (`design-system.json`) to generate consistent UI across apps. EV/charging colours are available under the automotive domain: `domain/automotive/tokens/ev-colors.json`. All colours follow accessibility guidance; motion respects reduced-motion preferences; components expose variants and required states.

## Navigation

See `docs/index.md` for links to Atelier (premium, domain-agnostic) vs Automotive (domain) documentation.
