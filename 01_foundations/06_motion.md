# Animation

Arcadia’s animation is purposeful, restrained, and responsive. It supports orientation, guides processes, and provides feedback.

## Timing & Easing

- Durations (ms): 120 (micro), 180 (small), 240 (medium), 320 (large), 480 (view transitions).
- Easing: standard cubic-bezier(0.2, 0, 0, 1) for exits, cubic-bezier(0.1, 0, 0, 1) for entrances.
- Stagger: 40–60ms for sequential elements.

## Principles

- Animate state changes and spatial transitions; avoid decorative animation.
- Keep motion consistent across components and views.
- Respect performance constraints; avoid jank.

## Accessibility

- Respect `prefers-reduced-motion`; substitute with instant state changes.
- Avoid parallax and large-scale motion that induces discomfort.

## Usage Examples

- Loading: subtle progress indicator; avoid infinite loops without context.
- Expand/Collapse: height/opacity transitions with spring-like ease-out.
- Navigation Transitions: crossfade + slide along axis; duration ≤ 480ms.

# Motion Branding

Motion expresses Arcadia’s brand through clarity and restraint. Logo and brand moments use simple, confident movements.

## Logo Reveal

- Movement: linear fade-in paired with subtle scale from 0.98 → 1.0.
- Duration: 240ms entrance; 120ms settle.
- Easing: entrance cubic-bezier(0.1, 0, 0, 1).

## Transitions

- Scene: crossfade primary content; slide minimal overlays.
- Content: staggered element entrances for readability.

## Sound & Haptics

- Haptics: brief, light feedback for critical actions.
- Sound: minimal UI sounds; use sparingly and optional.

## Don'ts

- No flashy trails, elastic overshoot, or bouncing.
- No complex logo choreography.
