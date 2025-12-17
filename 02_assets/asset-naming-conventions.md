# Asset Naming Conventions

Clear, consistent naming improves search, reuse, and automation.

## Pattern
```
<team>-<project>-<subject>-<variant>-<size>-<state>-<version>.<ext>
```

## Examples
- web-arcadia-hero-model-s-dark-1920w-default-v1.jpg
- app-arcadia-icon-charging-filled-24px@2x-v3.png
- mkt-arcadia-social-launch-1080x1080-en-v2.mp4

## Rules
- lowercase kebab-case only
- size as width or WxH (e.g., 1920w or 1200x628)
- language codes (en, de) where relevant
- include `@2x/@3x` for raster UI assets
- increment versions: v1, v2, v3

## Folder Structure
```
assets/
  source/
  working/
  exports/
    web/
    app/
    social/
```
