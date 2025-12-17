# Arcadia Atelier - shadcn/ui Integration

Complete integration package for transforming shadcn/ui to follow Arcadia Atelier (premium design language) with Electric Azure accents, precise typography, and refined motion. Automotive-specific examples are available separately under /domain/automotive.

## 🚀 Quick Start

### Option 1: New Project with Arcadia Presets

When creating a new shadcn/ui project, use these settings:

```bash
npx shadcn@latest init
```

**Recommended Presets for Arcadia:**
- **Style**: `new-york` (clean, refined aesthetic)
- **Base Color**: `neutral` (matches Arcadia's restrained palette)
- **CSS Variables**: `true` (required for Arcadia theme)
- **Radius**: `0.625rem` (10px, matches Arcadia's md radius)

Then apply Arcadia customizations:

```bash
# Copy Arcadia theme CSS
cp shadcn-arcadia/arcadia-theme.css app/globals.css

# Copy Arcadia Tailwind config
cp shadcn-arcadia/arcadia-tailwind.config.ts tailwind.config.ts

# Or use the preset components.json
cp shadcn-arcadia/components.json components.json
```

### Option 2: Import Arcadia Theme into Existing Project

1. **Add Arcadia CSS Variables**: Copy contents of `arcadia-theme.css` to your `globals.css`
2. **Extend Tailwind Config**: Merge settings from `arcadia-tailwind.config.ts` into your `tailwind.config.ts`
   - Focus on: `spacing`, `borderRadius`, `fontSize`, `colors`, `boxShadow`, `transitionDuration`
3. **Reference Component Examples**: See `components/` folder for Arcadia styling patterns
4. **Update radius**: Set `--radius: 0.625rem` in your CSS variables

## 📁 Files Included

- `arcadia-theme.css` — CSS variables for Arcadia colors, spacing, motion
- `arcadia-tailwind.config.js` — Tailwind configuration (colors, spacing, radii, shadows)
- `components.json` — shadcn config preset
- `components/` — Component style overrides for button, card, input
- `tokens/` — Design tokens compatible with shadcn structure

## Arcadia Design Principles Applied

- **Reduced**: calm composition, minimal visual noise
- **Clear**: confident hierarchy, legible type
- **Human-Centric**: intuitive interactions, inclusive access

## Integration Details

### Colors
- Accent: Electric Azure (#007EA7)
- Neutrals: Polar White, Charcoal Black, functional greys
- Signals: success, warning, error

### Typography
- Primary: Inter (system font stack fallback)
- Scale: modular with precise tracking

### Motion
- Durations: 120ms (micro) to 480ms (view)
- Easing: cubic-bezier(0.1, 0, 0, 1) for entrances

### Radii
- sm: 6px, md: 10px, lg: 14px

## Usage

After setup, shadcn components will automatically use Arcadia tokens. For custom components:

```tsx
<div className="bg-background text-foreground rounded-md">
  <button className="bg-primary text-primary-foreground">
    Primary Action
  </button>
</div>
```

## Documentation

See `../docs/` for full Arcadia design guidelines.
