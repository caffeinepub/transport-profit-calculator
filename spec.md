# Specification

## Summary
**Goal:** Fix the PWA web manifest so all icon references point to real PNG files served with the correct `image/png` content-type, resolving PWA validator errors.

**Planned changes:**
- Add PNG icon files (48x48, 72x72, 96x96, 128x128, 192x192, 512x512, and a 512x512 maskable variant) to `frontend/public/`
- Update `frontend/public/manifest.json` to reference the new PNG files with correct `src`, `sizes`, `type: "image/png"`, and `purpose: "maskable"` fields; remove all SVG icon entries
- Update icon `<link>` tags in `frontend/index.html` (apple-touch-icon, favicon, etc.) to reference PNG files instead of SVG sources

**User-visible outcome:** The FleetProfit PWA passes icon validation in Lighthouse and PWA Builder with no icon fetch errors, and all app icons display correctly across browsers and home screen installs.
