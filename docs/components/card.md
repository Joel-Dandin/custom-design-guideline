# Component: Card

Cards contain elements on a single topic and can act as teasers for further content. They flex by format and layout within the grid.

## Anatomy

- Media: image or video (optional; bled to edge)
- Content: title, summary
- Actions: primary button, icon button, or text link

## Variants

- Interactive Block: entire card is clickable; hover/focus applies to container.
- With Interactions: contains internal interactive elements; container hover omitted.
- Background Image: use dark overlay (≤ 30% alpha) to improve content readability.

## Grid

- Combine cards in uniform or mixed formats; use narrow spacing (base unit 0.25rem).

## States

- Hover/Focus: subtle elevation or shadow; underline for text links.
- Disabled: reduced opacity; interactions blocked.

## Accessibility

- Ensure semantic structure: link wrapping block OR internal controls with clear roles.
- Maintain contrast for text over images; use overlays.
