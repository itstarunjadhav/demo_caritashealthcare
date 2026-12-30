---
name: responsive-and-accessibility
description: >-
  Multi-viewport responsive breakpoints (1440px, 1280px, 1024px, 768px, 390px, 360px),
  WCAG 2.1 AA contrast, keyboard navigation, semantic landmarks, and accessible form validation rules.
---

# Responsive Design & Accessibility System

## Target Viewports
Every major page, navigation surface, filter bar, table, card grid, and modal must be verified across:
- **Large Desktop:** `1440px+`
- **Standard Desktop:** `1280px` & `1024px` (`lg:`)
- **Tablet:** `768px` (`md:`)
- **Mobile:** `390px` & `360px` (`< sm:`)

## Breakpoint Transformation Rules
- **Header:** Single-row inline nav at `>= 1024px` (`lg:flex`); compact logo + CTA + `44×44px` menu button at `768px`; logo + `44×44px` menu button at `360–390px` (CTA inside Sheet drawer).
- **Product Portfolio (`/products`):** 6-column table on `>= 1024px` (`lg:block`); **2-column card grid** on `768px` (eliminating clipped right columns); **1-column stacked cards** on `360–390px`.
- **Filter Toolbar:** `lg:grid-cols-12` single row on desktop; `sm:grid-cols-2` unwrapped rows on tablet; stacked full-width `44px` inputs on mobile.
- **Hero Metric Rail:** `lg:grid-cols-4` single row; `grid-cols-2` with aligned left padding (`even:border-l`) on tablet/mobile.
- **Touch Targets:** Minimum `44×44px` hit area for mobile buttons, drawer links, icon toggles, modal close buttons, and form inputs.
- **Overflow Safety:** Enforce `overflow-x: clip` on `html`/`body`, never `overflow: hidden` that breaks `position: sticky`. Verify `scrollWidth <= clientWidth` at every viewport.

## WCAG 2.1 AA Requirements
1. **Landmarks & Skip Link:** Single `<main id="main-content">`, labeled `<nav aria-label="Primary">`, `<footer>`, and visible-on-focus skip link before header.
2. **Contrast Floors:** Normal text `>= 4.5:1`, large text & UI controls `>= 3:1`. `#00386D` on `#FFC72C` = `7.8:1`; `#0F1D2E` on `#FFFFFF` = `16.5:1`; **never white on gold**.
3. **Focus Visibility:** Crisp `2px solid var(--color-accent)` with `2px` offset (`:focus-visible`) on every interactive element; high-contrast gold ring on dark navy panels.
4. **Forms:** Explicit `<label htmlFor="...">` pairings, `:user-invalid` + JS `aria-invalid` error syncing, error text accompanied by `AlertCircle` icon (never color alone), and focus shift to the first invalid field on submit.
5. **Dialogs & Live Regions:** Radix / native modal trapping, `aria-labelledby`, and polite `role="status"` announcements for product filter result counts and form submissions.

## Quality Checklist
- [ ] Zero horizontal overflow across `1440`, `1280`, `1024`, `768`, `390`, `360`.
- [ ] Unwrapped `<select>` default labels at `768px`.
- [ ] Keyboard `Tab`, `Shift+Tab`, `Enter`, `Space`, and `Escape` operate every menu, tab, accordion, dialog, and search overlay.
