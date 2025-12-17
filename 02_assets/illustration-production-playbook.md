# Illustration Production Playbook

Create illustrations consistent with Arcadia’s angular, reduced style.

## Brief
- Purpose: explain feature, guide flow, marketing hero
- Constraints: b/w/grey palette, angular cuts, abstraction level
- Context: light/dark usage, sizes, motion potential

## Design System
- Grid: 24px base, keylines 2px
- Stroke: 2px default, square caps; join miter
- Palette: black/white/greys; Electric Azure only as accent sparingly
- Shapes: hard edges, rectilinear, minimal curves

## Export
- SVG preferred; ungroup, flatten transforms
- Remove fills where not needed; rely on stroke
- Responsive: no embedded dimensions; viewBox set

## Motion (optional)
- Lottie-friendly layers; avoid raster effects
- Duration 240–480ms; ease arcadia-enter/exit

## Deliverables
- Source (Figma/AI) + SVG
- Usage notes: min size, do/don’t examples
