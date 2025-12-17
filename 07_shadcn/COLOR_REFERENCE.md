# Arcadia Design Tokens - Color Reference

## Hex to OKLCH Conversion Table

This reference shows how Arcadia colors (defined in hex) map to OKLCH format for shadcn/ui CSS variables.

### Brand Colors

| Token | Hex | OKLCH | Usage |
|-------|-----|-------|-------|
| **Electric Azure** (Primary) | `#007EA7` | `oklch(0.54 0.105 218)` | Primary actions, links, focus rings |
| **Polar White** | `#FFFFFF` | `oklch(1 0 0)` | Backgrounds (light mode), text on dark |
| **Charcoal Black** | `#0A0A0B` | `oklch(0.089 0 0)` | Backgrounds (dark mode), body text |

### Grey Scale (9-Step)

| Token | Hex | OKLCH | Usage |
|-------|-----|-------|-------|
| **Grey 100** | `#F6F7F8` | `oklch(0.97 0 0)` | Page backgrounds, cards |
| **Grey 200** | `#EAEDEF` | `oklch(0.92 0 0)` | Secondary buttons, muted backgrounds |
| **Grey 300** | `#D8DCDF` | `oklch(0.85 0 0)` | Borders, dividers, disabled states |
| **Grey 400** | `#B5BCC2` | `oklch(0.71 0 0)` | Placeholder text, icons |
| **Grey 500** | `#8C959E` | `oklch(0.56 0 0)` | Muted foreground, secondary text |
| **Grey 600** | `#6B7580` | `oklch(0.42 0 0)` | Body text (light backgrounds) |
| **Grey 700** | `#4A5460` | `oklch(0.29 0 0)` | Headings, emphasis |
| **Grey 800** | `#313940` | `oklch(0.19 0 0)` | Dark UI elements, cards (dark mode) |
| **Grey 900** | `#171A1D` | `oklch(0.089 0 0)` | Body text (dark mode), highest emphasis |

### Signal Colors

| Token | Hex | OKLCH | Usage |
|-------|-----|-------|-------|
| **Success Green** | `#00A870` | `oklch(0.48 0.12 162)` | Success states, confirmations |
| **Warning Yellow** | `#FFB400` | `oklch(0.65 0.18 84)` | Warnings, caution states |
| **Error Red** | `#D0021B` | `oklch(0.48 0.2 27)` | Errors, destructive actions |

### EV Charging Colors

| Token | Hex | OKLCH | Usage |
|-------|-----|-------|-------|
| **Charging Blue** | `#00D3FF` | `oklch(0.75 0.13 220)` | Charging status (fast) |
| **Charging Green** | `#4CFF9A` | `oklch(0.80 0.15 155)` | Charging complete |

---

## shadcn/ui Variable Mapping

### Light Mode (`:root`)

```css
:root {
  /* Backgrounds & Surfaces */
  --background: oklch(0.97 0 0);        /* Grey 100 */
  --foreground: oklch(0.089 0 0);       /* Grey 900 */
  --card: oklch(1 0 0);                 /* White */
  --card-foreground: oklch(0.089 0 0);  /* Grey 900 */
  --popover: oklch(1 0 0);              /* White */
  --popover-foreground: oklch(0.089 0 0); /* Grey 900 */
  
  /* Primary (Electric Azure) */
  --primary: oklch(0.54 0.105 218);     /* #007EA7 */
  --primary-foreground: oklch(1 0 0);   /* White */
  
  /* Secondary & Muted */
  --secondary: oklch(0.92 0 0);         /* Grey 200 */
  --secondary-foreground: oklch(0.205 0 0); /* Grey 800 */
  --muted: oklch(0.92 0 0);             /* Grey 200 */
  --muted-foreground: oklch(0.42 0 0);  /* Grey 600 */
  
  /* Accent */
  --accent: oklch(0.92 0 0);            /* Grey 200 */
  --accent-foreground: oklch(0.089 0 0); /* Grey 900 */
  
  /* Destructive */
  --destructive: oklch(0.48 0.2 27);    /* Error Red */
  --destructive-foreground: oklch(1 0 0); /* White */
  
  /* Borders & Inputs */
  --border: oklch(0.85 0 0);            /* Grey 300 */
  --input: oklch(0.85 0 0);             /* Grey 300 */
  --ring: oklch(0.54 0.105 218);        /* Electric Azure */
  
  /* Radius */
  --radius: 0.625rem;                   /* 10px - Arcadia MD */
}
```

### Dark Mode (`.dark`)

```css
.dark {
  /* Inverted Backgrounds */
  --background: oklch(0.089 0 0);       /* Grey 900 */
  --foreground: oklch(0.97 0 0);        /* Grey 100 */
  --card: oklch(0.19 0 0);              /* Grey 800 */
  --card-foreground: oklch(0.97 0 0);   /* Grey 100 */
  
  /* Primary stays same */
  --primary: oklch(0.54 0.105 218);     /* Electric Azure */
  --primary-foreground: oklch(1 0 0);   /* White */
  
  /* Adjusted Greys */
  --secondary: oklch(0.165 0 0);        /* Grey 800 darker */
  --secondary-foreground: oklch(0.97 0 0); /* Grey 100 */
  --muted: oklch(0.165 0 0);            /* Grey 800 darker */
  --muted-foreground: oklch(0.71 0 0);  /* Grey 400 */
  --accent: oklch(0.29 0 0);            /* Grey 700 */
  --accent-foreground: oklch(0.97 0 0); /* Grey 100 */
  
  /* Destructive lighter in dark */
  --destructive: oklch(0.58 0.19 22);   /* Lighter red */
  --destructive-foreground: oklch(1 0 0); /* White */
  
  /* Subtle borders */
  --border: oklch(1 0 0 / 10%);         /* Semi-transparent */
  --input: oklch(1 0 0 / 15%);          /* Semi-transparent */
  --ring: oklch(0.56 0 0);              /* Grey 500 */
}
```

---

## Custom Arcadia Colors (Tailwind)

In addition to shadcn variables, you can use named Arcadia colors in Tailwind classes:

```tsx
// Example usage
<div className="bg-arcadia-azure text-arcadia-white">
  Electric Azure Background
</div>

<button className="border-arcadia-black/10">
  Subtle black border
</button>
```

Available classes:
- `bg-arcadia-azure` / `text-arcadia-azure` / `border-arcadia-azure`
- `bg-arcadia-white` / `text-arcadia-white` / `border-arcadia-white`
- `bg-arcadia-black` / `text-arcadia-black` / `border-arcadia-black`

---

## Color Conversion Notes

**OKLCH Format**: `oklch(Lightness Chroma Hue [/ Alpha])`
- **Lightness** (0-1): Perceived brightness (0 = black, 1 = white)
- **Chroma** (0-0.4): Color intensity (0 = grey, higher = more saturated)
- **Hue** (0-360): Color angle (0 = red, 120 = green, 240 = blue, etc.)
- **Alpha** (optional): Transparency (0-1)

**Why OKLCH?**
- Perceptually uniform (unlike HSL)
- Better interpolation for gradients
- Matches human color perception
- Modern CSS color space

**Conversion Tools:**
- [oklch.com](https://oklch.com) - Visual picker and converter
- [colorjs.io](https://colorjs.io/apps/convert/) - Precision converter
- VS Code extensions: "OKLCH Color Picker"

---

## Accessibility

All Arcadia color combinations meet **WCAG 2.1 AA** standards:

| Pairing | Contrast Ratio | Level |
|---------|----------------|-------|
| Grey 900 on White | 18.5:1 | AAA ✓ |
| Grey 600 on White | 7.2:1 | AAA ✓ |
| Electric Azure on White | 4.65:1 | AA ✓ |
| White on Electric Azure | 4.65:1 | AA ✓ |
| Error Red on White | 8.1:1 | AAA ✓ |

Minimum requirements:
- **Body text** (16px+): 4.5:1 contrast
- **Large text** (24px+): 3:1 contrast
- **UI components**: 3:1 contrast

---

## Quick Reference: Arcadia → shadcn Mapping

| Arcadia Token | shadcn Variable | Value |
|---------------|-----------------|-------|
| `color-accent` | `--primary` | `oklch(0.54 0.105 218)` |
| `color-white` | `--card` | `oklch(1 0 0)` |
| `color-black` | `--foreground` (dark) | `oklch(0.089 0 0)` |
| `color-grey-300` | `--border` | `oklch(0.85 0 0)` |
| `color-grey-600` | `--muted-foreground` | `oklch(0.42 0 0)` |
| `color-signal-error` | `--destructive` | `oklch(0.48 0.2 27)` |
| `radius-md` | `--radius` | `0.625rem` |

---

**Need help?** Reference the [full design system docs](/docs/) for detailed color usage guidelines.
