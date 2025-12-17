# Arcadia AI Inputs

Self-contained JSON specifications for common asset-generation use cases. Each file includes brand constraints, technical requirements, outputs, and checklists — usable as a single prompt/config for an AI agent.

## Files
- `image-generation.json` — Photographic imagery
- `illustration-generation.json` — Brand illustrations
- `animation-generation.json` — Lottie/GIF UI motion
- `icon-generation.json` — UI iconography
- `social-asset-generation.json` — Social-ready posts/stories

## How to Use
1. Load the JSON file into your agent.
2. Use `system_prompt` to set context.
3. Follow `constraints` and `outputs` exactly.
4. Validate with `checklist` before delivery.

## Notes
- All specs embed Arcadia brand details (Electric Azure, radii, typography cues) and accessibility/licensing requirements.
- These are self-contained; no external file references are required to understand constraints.
