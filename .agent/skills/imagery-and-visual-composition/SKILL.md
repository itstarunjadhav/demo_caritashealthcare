---
name: imagery-and-visual-composition
description: >-
  Art direction, image blending scrims, aspect ratios, SVG scientific graphics, and background
  texture system for Caritas Healthcare. Use when adding photos, overlays, backgrounds, or SVGs.
---

# Imagery & Visual Composition

## Purpose
Ensures photography, overlays, SVG motifs, and background treatments feel art-directed, cohesive, and pharmaceutical-grade—never plain dropped-in stock rectangles or random decorative blobs.

## Photography Palette & Roles
All photographs share cool architectural daylight, crisp glass/stainless steel surfaces, and deep Caritas Navy (`#00386D`) shadow accents:
- `hero-campus.jpg` (`16:9`): Blue-hour pharmaceutical research campus with dark navy left negative space.
- `about-scientists.jpg` (`4:3`): Diverse QA scientists inspecting sterile vials in a sunlit cleanroom.
- `manufacturing-cleanroom.jpg` (`16:9` / `16:10`): Automated sterile injectable isolator filling line.
- `injectables-studio.jpg` (`4:3`): Unlabeled sterile vials & ampoules in a Swiss-grid stone still life.

## Image Blending & Treatment Rules
1. **Directional Scrims Over Text:** Pair photography with layered navy scrims (`linear-gradient(90deg, rgba(0,26,51,0.95) 0%, rgba(0,50,98,0.80) 52%, rgba(0,39,77,0.32) 100%)`) so foreground white text always achieves `>= 7:1` contrast.
2. **Edge Fading & Masks:** Use subtle bottom edge gradients (`from-[#001C38]/90 to-transparent`) to anchor proof rails or captions directly into image bases.
3. **Controlled Aspect Ratios:** Always wrap `<img>` inside explicit `aspect-[16/9]`, `aspect-[16/10]`, `aspect-[4/3]`, or `aspect-[3/2]` frames with `object-cover` and deliberate `object-position` (`object-top` for portraits, `object-center` for architecture) to prevent CLS and awkward cropping.
4. **Hover Scale Discipline:** Limit hover zoom on interactive image cards to `scale(1.035)` over `420ms var(--ease-out-expo)`.
5. **Logo Protection:** Never apply filters, shadows, blend modes, or overlays onto Caritas logos.

## Background & SVG Graphics
- **Subtle Swiss Grid (`swiss-grid-dark` / `swiss-grid-light`)**: `64px × 64px` architectural hairlines at `4%–5%` opacity.
- **Fine Surface Noise**: Ultra-subtle radial light falloff (`radial-gradient`) or faint `2%` grain only on hero/CTA framing panels—never dirty or distracting.
- **SVG Scientific Accents**: Original minimal geometric SVG motifs (`src/components/visuals/MolecularPattern.jsx`) rendered at `aria-hidden="true"` and low opacity (`<= 0.14`) strictly behind content—never obscuring text or mimicking fake charts/certificates.
- **Geographic Visuals**: Always render real map geometry (`d3-geo` + `topojson-client` + `world-atlas`) rather than hand-drawn blob continents.

## Anti-Patterns
- Unmasked bright photos behind white text.
- Cheesy glowing blue DNA spirals, neon floating pills, or AI-generated doctor cutouts.
- Random pastel corner blobs/circles used to fill empty space.
- Fabricated GMP/USFDA certificate images or fake product box mockups.

## Quality Checklist
- [ ] Every visible `<img>` has descriptive, unique `alt` text (`alt=""` only if purely decorative).
- [ ] Explicit width/height or aspect-ratio container prevents layout shift (CLS = 0).
- [ ] Background SVG/grid layers carry `pointer-events-none` and `aria-hidden="true"`.
