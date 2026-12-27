# Public Assets Guide

Drop your real assets here before Phase 5 (no code changes needed beyond setting `image` paths in `src/data/projects.js`):

## Resume
- `public/resume.pdf` (served at `/resume.pdf`)

## Project Screenshots (`public/screenshots/`)
Recommended: WebP format, 16:10 or 16:9 aspect ratio, ~1200px wide for Featured projects and ~800px wide for smaller cards.

Expected filenames (referenced in `src/data/projects.js` comments):
- `neo-watch.webp`
- `social-media-app.webp`
- `old-phone-price-predictor.webp`
- `student-performance-predictor.webp`
- `jscii-web.webp`
- `digital-wallet.webp` (optional, since project is in progress)

Until these files exist, `image` is set to `null` in `src/data/projects.js` so cards render clean placeholders with no broken images.
