# Arcadia Imagery Requirements

Comprehensive requirements for any photography or imagery used across Arcadia products, marketing, and communications. Aligns with Arcadia brand principles (reduced, clear, human-centric) and complements imagery guidance in ../imagery.md.

## 1. Purpose & Context
- Define objective: what the image should communicate in one sentence.
- Specify usage: web hero, product detail, blog, app UI, social, press.
- Audience and tone: confident, precise, approachable.

## 2. Composition
- Clear subject with strong hierarchy and purposeful negative space.
- Clean lines; avoid visual clutter and distracting backgrounds.
- Use balanced asymmetry and leading lines to guide attention.
- Maintain horizon/perspective integrity; architectural straightening for built environments.

## 3. Subjects
- Vehicles: emphasize line quality, materials, engineering precision; avoid model-specific cues unless required.
- People: authentic situations, natural gestures; avoid staged theatrics or exaggerated poses.
- Environments: real locations with believable light; avoid over-produced fantasy settings.

## 4. Lighting & Color
- Soft directional light; avoid harsh flash, extreme HDR, and color casts.
- True-to-life color; avoid oversaturation and heavy filters.
- Preserve Electric Azure (#007EA7) integrity on UI elements/overlays; ensure AA contrast.

## 5. Authenticity & Integrity
- Avoid gimmicks, obvious composites, or unrealistic reflections/shadows.
- Retouch only for dust, minor cleanup, and perspective corrections.
- Avoid AI-generated imagery that cannot meet realism and usage rights standards.

## 6. Framing for Channels
- Prepare crops for key breakpoints (mobile first) while preserving subject.
- Avoid putting essential details in areas likely covered by UI chrome (e.g., social stories safe zones).
- Provide alternative crops for portrait/landscape formats as needed.

## 7. Accessibility
- Provide meaningful, concise alt text (≤ 125 chars) describing purpose and subject.
- Ensure text overlays meet WCAG 2.1 AA contrast on the image.
- Avoid motion blur and flicker in images used within UI components.

## 8. Legal, Releases & Licensing
- Verify rights for location, talent, and properties (model/property releases on file).
- Specify license scope: territory, duration, media, exclusivity.
- Store license documentation in DAM and link from asset metadata.

## 9. Technical Quality
- Capture: RAW, 14-bit where possible; calibrated workflow in sRGB for digital.
- Resolution targets: masters ≥ 24MP; deliver responsive exports down to 480w.
- Sharpness: on-subject, no excessive noise reduction or sharpening halos.
- Color profile: sRGB IEC61966-2.1 for web/app deliverables.

## 10. File Formats & Delivery
- Photography: JPEG (Q80±), WebP for thumbnails; PNG only when transparency required.
- Provide responsive set: 480w, 768w, 1024w, 1280w, 1600w, 1920w, 2560w, 3840w.
- Include source (RAW/PSD) in source/; exports in exports/ by channel.
- Naming: follow pattern from asset-naming-conventions.md.

## 11. Metadata (DAM/IPTC/XMP)
- Title, description, keywords (include model and location where applicable).
- Creator, copyright, year, license terms, release references.
- Usage notes: recommended crops, safe areas, text-overlay guidance.

## 12. Overlays & UI Integration
- Do not embed critical text into images; prefer live text.
- If overlays are required, use neutral panels and ensure contrast and readability.
- Favor OKLCH-aware gradients for subtle overlays; avoid banding.

## 13. Retouching Boundaries
- Permitted: dust removal, panel alignment, perspective correction, color neutrality.
- Limited: reflection control, minor cleanup that does not mislead.
- Not permitted: structural alterations that misrepresent product or environment.

## 14. Review & Approval
- Visual QA against design comps and brand principles.
- A11y checks (contrast, alt text), legal/license verification.
- Stakeholder approval recorded with version/tag in DAM.

## 15. Do / Don’t (Summary)
- Do: strong subject, authentic scenes, clean light, precise lines, real textures.
- Do: prepare channel-appropriate crops and responsive sizes.
- Don’t: heavy filters, unrealistic composites, oversaturation, cluttered frames.
- Don’t: rely on text baked into images for essential information.

---

## Implementation References
- Style and examples: ../imagery.md
- Production workflow: photography-production-playbook.md
- Exports and formats: file-formats-and-exports.md
- Color workflow: color-management.md
- Accessibility: accessibility-in-media.md
- Naming: asset-naming-conventions.md
- Licensing/metadata: dam-metadata-and-licensing.md

Note: This document is informed by premium automotive imagery standards and public best practices. It is original Arcadia guidance tailored to our brand principles.
