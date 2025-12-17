# Arcadia Atelier Design System

A comprehensive design system delivering progressive, human-centered experiences with serene precision. Arcadia combines reduced visual language, confident clarity, and inclusive design principles to create cohesive digital and physical brand experiences.

## Design Principles

**Reduced** — Calm composition, essential elements, minimal visual noise  
**Clear** — Confident hierarchy, legible typography, unambiguous messaging  
**Human-Centric** — Intuitive interactions, inclusive access, emotionally resonant visuals

## Structure

### [00_principles/](00_principles/)
Core brand values, writing tone, and design philosophy that guide all decisions.

- [Introduction](00_principles/00_introduction.md) — Brand values and agenda
- [Brand Claim](00_principles/01_brand-claim.md) — "Clarity in Motion"
- [Writing & Tone](00_principles/02_writing-tone.md) — Voice guidelines

### [01_foundations/](01_foundations/)
Visual building blocks: colors, typography, layout, motion, and more.

- [Colors](01_foundations/00_colors.md) — Brand palette, greys, signals, EV colors
- [Typography](01_foundations/01_typography.md) — Type scale, hierarchy, accessibility
- [Layout Structure](01_foundations/02_layout-structure.md) — Grid, spacing, breakpoints
- [Iconography](01_foundations/03_iconography.md) — Icon style and specifications
- [Elevation & Shadows](01_foundations/04_elevation-shadows.md) — Depth and layering
- [Corner Radii](01_foundations/05_radii.md) — Border radius scale
- [Motion](01_foundations/06_motion.md) — Animation timing and easing
- [Illustration](01_foundations/07_illustration.md) — Illustration style guidelines
- [Imagery](01_foundations/08_imagery.md) — Photography principles

### [02_assets/](02_assets/)
Production guides for creating, exporting, and delivering media assets.

- [README](02_assets/README.md) — Asset production hub
- Photography, illustration, video, icons, logos
- Naming conventions, export settings, accessibility
- DAM metadata and licensing

### [03_components/](03_components/)
UI component specifications with variants, states, and accessibility requirements.

- [Button](03_components/button.md) — Primary, secondary, tertiary variants
- [Card](03_components/card.md) — Content containers and teasers
- [Input](03_components/input.md) — Text input fields

### [04_domains/](04_domains/)
Domain-specific adaptations and guidelines.

- [Automotive](04_domains/automotive/) — Vehicle imagery, lettering, EV colors
- [Real Estate](04_domains/real_estate/) — Property listings, architectural imagery

### [05_specs_and_tokens/](05_specs_and_tokens/)
Machine-readable design tokens and AI generation specifications.

- **tokens/** — JSON files for colors, typography, spacing, motion, shadows, radii
- **ai-inputs/** — Specifications for AI-assisted asset generation

### [06_accessibility/](06_accessibility/)
Inclusive design standards ensuring WCAG compliance across all touchpoints.

- [Accessibility](06_accessibility/accessibility.md) — Contrast, focus, motion, keyboard

### [07_shadcn/](07_shadcn/)
shadcn/ui integration with Arcadia theme and Tailwind configuration.

- [README](07_shadcn/README.md) — Integration guide
- [Color Reference](07_shadcn/COLOR_REFERENCE.md) — OKLCH conversion table

## Design Tokens

All design tokens are available as JSON files in `05_specs_and_tokens/tokens/`:

- `colors.json` — Brand colors, greys, signals
- `typography.json` — Type scale and families
- `spacing.json` — Base unit and scale
- `motion.json` — Durations and easing
- `breakpoints.json` — Responsive breakpoints
- `radii.json` — Corner radius scale
- `shadows.json` — Elevation levels
- `ev-colors.json` — Electric vehicle charging colors

Import these tokens into your build tools, style systems, or directly reference them in code.

## Getting Started

1. **Browse Documentation** — Start with [00_principles/00_introduction.md](00_principles/00_introduction.md) to understand core values
2. **Explore Foundations** — Review visual building blocks in `01_foundations/`
3. **Use Design Tokens** — Import JSON tokens from `05_specs_and_tokens/tokens/`
4. **Build Components** — Follow specifications in `03_components/`
5. **Integrate with Tools** — Use the shadcn configuration in `07_shadcn/`

## System Manifest

The [design-system.json](design-system.json) file provides a machine-readable manifest of the entire system structure, token paths, component variants, and accessibility requirements.

## Accessibility

All components, colors, and motion follow WCAG 2.1 AA standards. The system respects `prefers-reduced-motion`, provides visible focus indicators, maintains proper contrast ratios, and ensures keyboard operability throughout.

---

**Arcadia Motors** — Clarity in Motion
