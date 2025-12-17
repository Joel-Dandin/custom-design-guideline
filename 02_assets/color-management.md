# Color Management

Ensure consistent color across devices and pipelines.

## Profiles
- Web/App: sRGB IEC61966-2.1
- Print: CMYK (FOGRA39 or per vendor)

## Workflow
- Author in sRGB for digital
- Convert only at export for print deliverables
- Calibrated displays; 6500K white point

## Checks
- Avoid pure blacks on large areas (prefer #0A0A0B)
- Maintain Electric Azure (#007EA7) integrity; check contrast AA
- Verify gradients in OKLCH for perceptual uniformity
