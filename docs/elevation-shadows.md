# Elevation & Shadows

Arcadia uses restrained elevation to support clarity and focus.

## Scale

- Level 0: none (base surfaces)
- Level 1: 0 1px 2px rgba(0,0,0,0.06) (cards, buttons hover)
- Level 2: 0 2px 6px rgba(0,0,0,0.10) (active containers)
- Level 3: 0 4px 12px rgba(0,0,0,0.12) (flyouts)
- Level 4: 0 8px 24px rgba(0,0,0,0.16) (modals)

## Usage

- Prefer Level 0–2 for most content; reserve higher levels for overlays.
- Avoid stacking multiple shadows; use single-source shadow.
- Respect dark mode by balancing shadow opacity with background.
