# Icon Production Spec

Consistent, crisp icons for UI at all sizes.

## Grid & Geometry
- 24px base grid; 2px stroke; 1px optical adjustments allowed
- Align to pixel grid; use even coordinates
- Corner joins: miter; cap: square

## Style
- No fills unless specified; stroke-only default
- Colors: currentColor; inherit from context

## Export
- SVG: remove metadata, inline stroke, no width/height
- Provide 16/20/24 variants only if necessary

## Accessibility
- Provide `<title>` inside SVG for semantics
- Ensure sufficient contrast at target usage sizes
