---
name: design-tokens
description: >-
  Single source of truth for Caritas Healthcare CSS variables, Tailwind v4 @theme mappings,
  colours, radii, spacing, elevation, borders, typography, and motion tokens. Use before editing any CSS or component style.
---

# Design Tokens System

## Purpose
Centralizes every measurable visual decision inside `src/styles/variables.css` and maps those tokens semantically into Tailwind CSS v4 inside `src/styles/globals.css`. No component may invent arbitrary colors, radii, shadows, or durations.

## When to Apply
- Adding or refining any UI component, variant, overlay, button, input, or section band.
- Adjusting brand contrast, dark-surface polarity, elevation depth, or responsive spacing.

## Token Specification

### 1. Colour System
- **Primary Brand (`#00386D`)**: `--color-primary`, `--color-primary-hover` (`#002B54`), `--color-primary-dark` (`#002242`), `--color-primary-deep` (`#001A33`), `--color-primary-soft` (`#E8F0F8`), `--color-primary-muted` (`#CFDFEF`).
- **Secondary Brand (`#FFC72C`)**: `--color-secondary`, `--color-secondary-hover` (`#EAB31E`), `--color-secondary-active` (`#D9A10E`), `--color-secondary-soft` (`#FFF8E1`), `--color-secondary-border` (`#F1D784`).
- **Accent**: `--color-accent` (`#1968AD`), `--color-accent-hover` (`#14538B`), `--color-accent-soft` (`#EBF3FA`).
- **Semantic Status**:
  - Success: `--color-success` (`#146C43`), `--color-success-soft` (`#EBF6F0`), `--color-success-border` (`#B7DEC9`).
  - Warning: `--color-warning` (`#8A5A00`), `--color-warning-soft` (`#FFF6DF`), `--color-warning-border` (`#F1D784`).
  - Error / Destructive: `--color-error` (`#AF272F`), `--color-error-hover` (`#8F1E25`), `--color-error-soft` (`#FDF2F2`), `--color-error-border` (`#EABFC2`).
- **Neutrals**: `--color-background` (`#FFFFFF`), `--color-surface` (`#F1F4F9`), `--color-surface-elevated` (`#F8FAFC`), `--color-surface-subtle` (`#E8EEF5`), `--color-text-primary` (`#0F1D2E`), `--color-text-secondary` (`#475569`), `--color-text-muted` (`#64748B`), `--color-border` (`#DDE4EE`), `--color-border-strong` (`#B8C5D6`).
- **Interactive Rings**: `--color-ring` (`rgba(25, 104, 173, 0.45)`), `--shadow-focus` (`0 0 0 3px var(--color-ring)`).

### 2. Border Radius Scale (Deliberate Geometry)
```css
--radius-xs: 2px;      /* Inline accents, hairline chart bars */
--radius-sm: 4px;      /* Micro tags, status chips, small badges */
--radius-md: 6px;      /* Standard buttons, inputs, selects, dropdown items */
--radius-lg: 8px;      /* Cards, dropdown shells, tooltips, table wrappers */
--radius-xl: 12px;     /* Featured cards, image frames, modal dialogs */
--radius-2xl: 16px;    /* Hero/CTA framed banners, showcase panels */
--radius-3xl: 20px;    /* Reserved strictly for rare large editorial overlays */
--radius-pill: 9999px; /* Pill buttons, pill badges, switches */
--radius-circle: 50%;  /* Circular icon buttons, avatars, map pins */
```

### 3. Spacing Scale & Layout Containers
- Base `4px` unit (`--space-1: 0.25rem` through `--space-28: 7rem`).
- Container widths: `--container-max: 1280px` (`max-w-7xl`), `--container-narrow: 768px` (editorial reading measure).
- Section vertical rhythm: `--section-py-sm: 3.5rem`, `--section-py-md: 5rem`, `--section-py-lg: 6.5rem`.
- Grid gaps: `--gap-compact: 0.75rem`, `--gap-grid: 1.5rem`, `--gap-editorial: 3rem`.

### 4. Shadows & Hairlines
- Prefer `--border-hairline: 1px solid var(--color-border)` on flat canvases.
- `--shadow-xs`: `0 1px 2px rgba(0, 34, 66, 0.04)`
- `--shadow-sm`: `0 2px 6px -1px rgba(0, 34, 66, 0.06), 0 1px 2px rgba(0, 34, 66, 0.04)`
- `--shadow-md`: `0 12px 28px -10px rgba(0, 34, 66, 0.14), 0 2px 6px -2px rgba(0, 34, 66, 0.06)`
- `--shadow-lg`: `0 24px 56px -18px rgba(0, 26, 51, 0.22), 0 4px 12px -4px rgba(0, 26, 51, 0.08)`
- `--shadow-dropdown`: `0 16px 40px -12px rgba(0, 26, 51, 0.2), 0 0 0 1px rgba(0, 56, 109, 0.06)`
- `--shadow-dialog`: `0 32px 72px -20px rgba(0, 26, 51, 0.34)`
- `--shadow-button-primary`: layered inner top highlight + crisp bottom navy grounding (`inset 0 1px 0 rgba(255,255,255,0.16), 0 1px 2px rgba(0,26,51,0.28), 0 6px 14px -8px rgba(0,56,109,0.5)`)

### 5. Motion Tokens
- `--duration-fast: 150ms`, `--duration-base: 240ms`, `--duration-reveal: 420ms`, `--duration-slow: 600ms`.
- `--ease-standard: cubic-bezier(0.2, 0.8, 0.2, 1)`
- `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)`
- `--ease-spring: cubic-bezier(0.34, 1.36, 0.64, 1)`

## Implementation Rules
1. Import `variables.css` at the top of `globals.css` before Tailwind utilities.
2. Map semantic CSS variables to Tailwind v4 `@theme inline` tokens so `bg-brand-navy`, `rounded-card`, `shadow-dropdown`, etc. work seamlessly.
3. Never place white text on `#FFC72C`; always pair `#FFC72C` with `#00386D` (`7.8:1` contrast).

## Anti-Patterns
- Hardcoded hex codes like `#1d4ed8`, `#facc15`, or `#e5e7eb` inside JSX files.
- Arbitrary radii like `rounded-[14px]` or `rounded-[22px]` outside the token scale.
- Heavy drop shadows (`shadow-2xl`) on resting flat grid cards.

## Quality Checklist
- [ ] Every hex color in `src/components/` traces back to `variables.css`.
- [ ] Every radius class matches the `--radius-*` scale.
- [ ] High-contrast WCAG 2.1 AA pairings verified on both white and navy canvases.
