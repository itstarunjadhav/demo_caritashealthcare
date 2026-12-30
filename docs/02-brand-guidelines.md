# 02 — Caritas Healthcare Brand Guidelines & Design System

This design system preserves the authentic **Caritas Healthcare Pvt. Ltd.** brand identity extracted directly from [https://caritashealthcare.in/](https://caritashealthcare.in/) (`assets/css/sohel.css` and verified rendered pixel sampling), elevated with refined neutrals, Swiss-grid spacing, and WCAG 2.1 AA contrast compliance.

---

## 1. Core Brand Palette (Preserved from Official Website)

| Role | Token | Hex | Official Source | Contrast Guidance |
| --- | --- | --- | --- | --- |
| **Primary Brand** | `--color-primary` | `#00386D` | `--theme_blue` (verified `#00386D` header RGB `0,56,109`) | AAA contrast (`11.7:1`) with `#FFFFFF`; strong (`7.8:1`) on `#FFC72C`. |
| **Primary Hover / Deep** | `--color-primary-dark` | `#00274D` | Darker tint of `#00386D` for hover/footer depth | Used sparingly for depth without altering brand hue. |
| **Secondary Brand** | `--color-secondary` | `#FFC72C` | `--theme_yellow` (verified RGB `255,199,44`) | **Never place white text on `#FFC72C`.** Always pair with `#00386D` (`7.8:1`) or `#0F172A`. |
| **Secondary Hover** | `--color-secondary-hover` | `#EAB31E` | Darkened gold interaction state | Preserves warmth while meeting hover feedback clarity. |
| **Accent Blue** | `--color-accent-blue` | `#1968AD` | `--bluesky` | Links, active focus accents, map highlights, and chart series (`5.7:1` on white). |
| **Accent Crimson** | `--color-accent-red` | `#AF272F` | `--theme_red` | Error states, pharmacovigilance alerts, subtle regulatory emphasis (`6.2:1` on white). |

### Refined Neutral Palette

| Role | Token | Hex | Usage |
| --- | --- | --- | --- |
| Background | `--color-background` | `#FFFFFF` | Primary editorial canvas |
| Soft Surface | `--color-surface` | `#F1F4F9` | Preserved `--light_graytheme` for alternating bands & panels |
| Elevated Surface | `--color-surface-elevated` | `#F8FAFC` | Subtle card headers, table rows, input surfaces |
| Border Subtle | `--color-border` | `#DDE4EE` | Hairline Swiss-grid rules, card dividers, table borders |
| Border Strong | `--color-border-strong` | `#B8C5D6` | Active inputs, hover borders |
| Text Primary | `--color-text-primary` | `#0F1D2E` | Primary body copy and dark UI labels (`16.5:1` on white) |
| Text Secondary | `--color-text-secondary` | `#475569` | Secondary copy, metadata, captions (`7.5:1` on white) |
| Text Muted | `--color-text-muted` | `#64748B` | Subtle labels, footers on light bg (`4.7:1` on white) |

---

## 2. CSS Variable System (`src/styles/variables.css`)

```css
:root {
  /* Authentic Caritas Healthcare Brand Tokens */
  --color-primary: #00386d;
  --color-primary-dark: #00274d;
  --color-primary-soft: #e8f0f8;
  --color-secondary: #ffc72c;
  --color-secondary-hover: #eab31e;
  --color-secondary-soft: #fff8e1;
  --color-accent: #1968ad;
  --color-accent-red: #af272f;

  /* Neutrals */
  --color-background: #ffffff;
  --color-surface: #f1f4f9;
  --color-surface-elevated: #f8fafc;
  --color-text-primary: #0f1d2e;
  --color-text-secondary: #475569;
  --color-text-muted: #64748b;
  --color-border: #dde4ee;
  --color-border-strong: #b8c5d6;

  /* Typography */
  --font-display: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
  --font-sans: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif;

  /* Border Radius — restrained corporate precision */
  --radius-xs: 2px;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-pill: 9999px;

  /* Elevation — subtle architectural depth */
  --shadow-sm: 0 1px 2px rgba(0, 56, 109, 0.05);
  --shadow-md: 0 8px 24px -8px rgba(0, 56, 109, 0.12);
  --shadow-lg: 0 20px 48px -16px rgba(0, 56, 109, 0.18);

  /* Motion */
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --transition-fast: 160ms cubic-bezier(0.16, 1, 0.3, 1);
  --transition-base: 260ms cubic-bezier(0.16, 1, 0.3, 1);
}
```

---

## 3. Logo Usage Rules

- **Source Asset:** Official `CARITAS — ENHANCING LIVES` wordmark featuring the white geometric sans lettering, crossbar-free `A` glyph, and `#FFC72C` curved swoosh spanning under `C–A`.
- **On Dark / Navy Surfaces (`#00386D`, hero overlays, footer):** Use `src/assets/brand/caritas-logo-white.png` (authentic extracted PNG, transparent background, natural ratio `218:56` ≈ `3.89:1`).
- **On Light / White Surfaces (scrolled sticky header):** Use `src/assets/brand/caritas-logo-dark.png` (exact same wordmark proportions and authentic `#FFC72C` swoosh, with white letters mapped cleanly to `#00386D` navy so the logo maintains crisp `11.7:1` contrast without a boxed navy rectangle).
- **Strict Prohibitions:**
  - Do NOT redesign, re-typeset, or replace the logo with plain HTML text.
  - Do NOT stretch, compress, rotate, or alter the aspect ratio.
  - Do NOT add drop shadows, outer glows, bevels, or gradients to the logo.
  - Maintain clear space around the mark equal to at least the cap-height of the letter `C`.

---

## 4. Typography System

The original site attempted to load self-hosted `GoogleSans.woff2`/`.woff` files which fail (`net::ERR_ABORTED`) on every load. To deliver crisp, Swiss-grade multinational pharmaceutical readability with zero network failures:

- **Display / Headings:** `Plus Jakarta Sans` (weights `500`, `600`, `700`, `800`) — tight negative tracking (`-0.03em` on hero display, `-0.02em` on section headings), echoing the geometric precision of the Caritas wordmark.
- **Body / UI:** `Inter` (weights `400`, `500`, `600`) — optical clarity at small sizes, high legibility for pharmaceutical tables, dosage strengths, and pharmacological classes.
- **Numeric Data:** `font-variant-numeric: tabular-nums` applied to all global metrics, capacities, dates, and strength listings.
- **Type Scale (Fluid `clamp()`):**
  - Hero Display (`h1`): `clamp(2.5rem, 5vw, 4.25rem)`, leading `1.04`
  - Page Title (`h1` internal): `clamp(2rem, 3.6vw, 3.15rem)`, leading `1.1`
  - Section Heading (`h2`): `clamp(1.75rem, 2.8vw, 2.5rem)`, leading `1.15`
  - Card / Subsection Heading (`h3`): `clamp(1.125rem, 1.5vw, 1.375rem)`, leading `1.3`
  - Body Large: `1.125rem`, leading `1.65`
  - Body Regular: `0.95rem–1rem`, leading `1.65`
  - Eyebrow / Label: `0.75rem`, uppercase, tracking `0.12em`, weight `600`

---

## 5. Buttons, Borders & Radius Conventions

- **Precision-Driven Radii:** Avoid pill-heavy consumer app styling and bloated `20px–80px` curved boxes from the legacy site. Use disciplined architectural radii: `4px–8px` for buttons, inputs, and cards; `12px` for hero/featured containers; `9999px` only for small status tags or icon buttons.
- **Primary Button (on light bg):** `#00386D` fill, `#FFFFFF` text, `6px` radius, crisp arrow reveal on hover, min height `44px`.
- **Secondary / Gold CTA (on navy bg):** `#FFC72C` fill, `#00386D` text (`font-semibold`), `6px` radius, min height `44px`.
- **Outline Button:** `1px solid` border (`#00386D` on light / `rgba(255,255,255,0.35)` on dark), transparent fill, subtle surface tint on hover.
- **Borders:** Prefer single `1px solid var(--color-border)` Swiss hairlines over heavy drop shadows to separate rows, stats, and cards.

---

## 6. Iconography & Photography Rules

- **Iconography:** `lucide-react` exclusively (`1.5px–1.75px` stroke width) for clinical consistency across navigation, therapeutic categories, UI actions, and regulatory markers. Never mix Font Awesome + SVG packs + emojis.
- **Image Treatment:** Editorial, photorealistic pharmaceutical photography (cleanroom manufacturing, sterile vials, oral solid blister packaging, analytical QA labs, formulation scientists). Cool daylight tones with subtle `#00386D` navy shadows. Dark hero imagery uses disciplined linear gradient scrims (`rgba(0, 39, 77, 0.88)` → `rgba(0, 56, 109, 0.35)`) for guaranteed text legibility. Avoid cheesy glowing DNA strands, floating holograms, or cartoon doctors.

---

## 7. Spacing System

- Base unit: `4px` (`0.25rem`).
- Max content container: `1280px` (`max-w-7xl`) with responsive horizontal padding (`px-5 sm:px-8 lg:px-10`).
- Vertical section rhythm: `py-16 md:py-24 lg:py-28` (`64px → 96px → 112px`) to ensure executive whitespace and visual calm.
- Grid gaps: `gap-6` (`24px`) for dense data cards, `gap-10 lg:gap-16` (`40px–64px`) for editorial split layouts.

---

## 8. Motion Principles

- **Compositor-Only:** Animate exclusively `transform` and `opacity` (via Framer Motion and CSS transitions).
- **Purposeful & Restrained:** Corporate healthcare demands composure, not theatrics. Fast easing (`cubic-bezier(0.16, 1, 0.3, 1)`), subtle vertical entry offsets (`16px–20px`), smooth dropdown fades, and crisp border/arrow micro-interactions.
- **Reduced Motion:** Wrap the application in `<MotionConfig reducedMotion="user">` and ensure all hero/counter/content elements remain legible in their final state without motion.
- **Zero Persistent Distraction:** No looping floating objects, no parallax dizziness, and no clipping marquee tickers.
