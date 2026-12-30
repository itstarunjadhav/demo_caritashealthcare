---
name: component-quality-review
description: >-
  Mandatory visual, token-consistency, accessibility, responsive, and browser QA review gate
  to run after building or modifying any Caritas Healthcare component or page.
---

# Component Quality Review Gate

## Purpose
Ensures code reviews are never treated as sufficient on their own. Every design-system component and page must pass live rendered verification against Caritas Healthcare tokens before completion.

## Audit Workflow
1. **Build Check:** Run `npm run build` and verify zero errors or missing imports.
2. **Token Hygiene Check:** Confirm no stray arbitrary hex values, inconsistent border radii, mixed icon packs, or TypeScript files (`*.ts`/`*.tsx`) were introduced.
3. **Live Browser Inspection:** Open key routes (`/`, `/products`, `/contact`, `/about`, `/global-solutions`, `/manufacturing`, `/regulatory`, `/insights`, `/therapeutic-segments`) at `1440px`, `1280px`, `1024px`, `768px`, `390px`, and `360px`.
4. **Fix-Then-Reverify:** Fix every discovered alignment, contrast, wrapping, overlap, or console defect immediately rather than leaving it as a footnote.

## Visual & Interactive Sign-Off Checklist
- [ ] **Brand Integrity:** Original Caritas logo crisp on both navy and light headers; zero text substitution or logo gradients.
- [ ] **Button Harmony:** Consistent heights (`xs`/`sm`/`md`/`lg`/`icon`), radii, font weights, icon gaps, hover/active/focus/loading/success states.
- [ ] **ConfettiButton Check:** Tactile sheen, layered shadows, loading spinner, rolling text, success checkmark, clean confetti burst, reduced-motion fallback, and timer cleanup verified.
- [ ] **Card & Bento Consistency:** All cards match `--radius-lg`/`--radius-xl`, hairline borders, aligned bottoms, and deliberate asymmetric spans.
- [ ] **Navigation & Overlays:** Single-row desktop header (`>=1024px`), clean mobile Sheet drawer, Radix Dropdown/Popover/Tooltip/Dialog/Accordion/Command overlay keyboard tested.
- [ ] **Forms & Filters:** Uniform input heights (`44px`), focus rings, `:user-invalid` validation, live filter count updates, zero-overflow tablet/mobile product cards.
- [ ] **Imagery & SVGs:** Unique alt text, clean aspect ratios, legible scrim contrast (`>= 7:1`), subtle geometric backgrounds behind content.
- [ ] **Zero Defects:** `naturalWidth > 0` on all visible images, zero console errors/warnings, `scrollWidth <= clientWidth` across all 6 tested widths.
