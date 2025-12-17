# Responsive Images and Art Direction

Serve the right image per device and context.

## Breakpoints
- 480, 768, 1024, 1280, 1600px

## Srcset Sizes
- 480w, 768w, 1024w, 1280w, 1600w, 1920w, 2560w, 3840w

## Art Direction
- Crop for mobile focus; maintain subject priority
- Avoid small text in images; use HTML where possible

## Example
```html
<img 
  src="/img/hero-1280.jpg" 
  srcset="/img/hero-480.jpg 480w, /img/hero-768.jpg 768w, /img/hero-1280.jpg 1280w, /img/hero-1920.jpg 1920w" 
  sizes="(max-width: 768px) 100vw, 80vw" 
  alt="Arcadia Model S in Electric Azure on a coastal road"/>
```
