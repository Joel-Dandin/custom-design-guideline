# File Formats and Export Settings

Recommended formats and export settings for quality + performance.

## Raster Images
- Web hero/photos: JPEG (quality 78–85), color profile sRGB IEC61966-2.1
- Transparent UI: PNG-24 or WebP lossless
- Thumbnails: WebP lossy (quality 70–80)
- App raster: PNG for UI, WebP where supported

## Vector
- Icons: SVG, optimized (remove metadata, inline fills, no width/height if responsive)
- Logos: SVG primary; PDF/EPS for print

## Animation
- UI animation: Lottie (JSON) preferred, or APNG for simple cases
- Marketing loops: MP4 (H.264) or WebM (VP9), 24–30fps
- GIF: only when absolutely necessary; convert video → GIF with dithering

## Video
- Codec: H.264 (Baseline/Main), or VP9/AV1 where supported
- Bitrate: 4–8 Mbps 1080p; 12–20 Mbps 4K
- Audio: AAC 128–192 kbps, 48 kHz
- Color: sRGB/Rec. 709

## Export Presets (Suggested)
- Photoshop: JPEG quality 80, sRGB, progressive, metadata none
- Figma: PNG/SVG/WebP exports by target, suffix size (e.g., 2x)
- After Effects → Lottie: bodymovin default + trim paths/outlines
- After Effects → MP4: VBR 2-pass, target 8 Mbps (1080p)

