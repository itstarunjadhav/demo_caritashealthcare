---
name: cards-and-bento-layouts
description: >-
  Reusable card archetypes and asymmetric Bento grid system for Caritas Healthcare.
  Use when designing statistics, therapeutic areas, products, plants, certifications, news, or editorial splits.
---

# Cards & Bento Layouts System

## Purpose
Replaces repetitive generic rounded icon cards with a disciplined family of purpose-built card archetypes (`src/components/cards/CardFamily.jsx`) and responsive Bento grid patterns (`src/components/cards/BentoGrid.jsx`).

## When to Apply
- Composing homepage sections, directory listings, manufacturing hubs, newsrooms, or the `/design-system` showcase.

## Card Archetypes & Specifications
All cards consume `var(--radius-lg)` (`8px`) for standard modules, `var(--radius-xl)` (`12px`) for featured/image-led modules, and `1px solid var(--color-border)` hairlines instead of heavy default shadows.

| Archetype | Radius | Padding | Surface / Polarity | Purpose |
| --- | --- | --- | --- | --- |
| `InfoCard` | `--radius-lg` | `p-6` | White / Elevated | Core copy & structured pillar blocks |
| `ImageCard` | `--radius-xl` | `p-0` + `p-5` body | White | Controlled aspect (`4/3`, `16/10`) with hover scale (`1.03`) |
| `ImageOverlayCard` | `--radius-xl` | `p-6` | Navy scrim over photo | Visual storytelling with guaranteed ≥ `7:1` white text legibility |
| `FeatureCard` | `--radius-lg` | `p-6 sm:p-7` | White / Soft | Icon container + title + concise summary + aligned CTA |
| `StatCard` | `--radius-lg` | `p-6 sm:p-7` | Navy / Gold / White | Large `tabular-nums` metric (`CountUp`) + uppercase label + context |
| `TherapeuticCard` | `--radius-lg` | `p-6` | White + Hover Navy border | Icon, SKU count badge, category eyebrow, segment link |
| `ProductCard` | `--radius-lg` | `p-5` | White | Segment badge, dosage badge, generic name, class, strength |
| `ManufacturingCard` | `--radius-lg` | `p-6` | Elevated | Plant index, city/state, focus, subtle corner hairline |
| `CertificationCard` | `--radius-lg` | `p-6` | Elevated | Standard code badge, jurisdiction, scope, gold bottom accent bar |
| `GlobalPresenceCard` | `--radius-lg` | `p-6` | Dark glass / Elevated | Entity, warehouse flag, verified address, safe `tel:`/`mailto:` |
| `NewsCard` | `--radius-lg` | `p-6` | Elevated / Navy (featured) | Date, category tag, headline, location, source action |
| `HorizontalEditorialCard` | `--radius-xl` | `grid sm:grid-cols-12` | White | Image-left / content-right split news or case-study card |
| `FeaturedCard` | `--radius-xl` | `p-8 lg:p-10` | Caritas Navy | High-emphasis editorial lead (e.g., Featured News) |
| `InteractiveHoverCard` | `--radius-lg` | `p-6` | Spotlight wash | React Bits–inspired `SpotlightCard` with restrained cursor wash |
| `BentoItem` | `--radius-lg` | `p-6 sm:p-7` | Varied polarity | Span-aware cell (`col-span-1`, `col-span-2`, `row-span-2`) |

## Bento Grid Rules
1. **Never Uniformly Square:** Pair one wide anchor cell (`lg:col-span-2`) with compact supporting cells (`lg:col-span-1`) so visual weight reflects data importance.
2. **Maximum 3 Surface Tones Per Grid:** Mix `white`, `navy`, and a single `gold` focal tile—never rainbow tints.
3. **Content Determines Shape:** Use Bento for **statistics, capabilities, manufacturing highlights, and global presence**, NOT for dense tabular product lists.
4. **Hairline Ledger Alternative:** For homogeneous indexes (e.g., 15 therapeutic tiles or 8 regulatory frameworks), prefer `gap-px bg-[var(--color-border)]` collapsed hairline grids for authentic Swiss-precision craft.

## Accessibility & Responsiveness
- Make clickable cards real `<Link>` or `<button>` elements with visible `:focus-visible` outlines—never clickable `<div>` tags.
- Ensure card grids collapse gracefully: `4-col → 2-col (tablet) → 1-col (mobile)` with zero horizontal overflow.

## Anti-Patterns
- Six identical floating white cards with centered circular pastel icons.
- Nested cards-inside-cards with double drop shadows.
- Equal-height stretching that strands CTAs awkwardly far from text without `flex-col justify-between`.

## Quality Checklist
- [ ] Every card imports shared styling from `src/components/cards/` or `src/components/ui/`.
- [ ] Aspect ratios prevent layout shift (`aspect-[4/3]`, `aspect-[16/10]`, `aspect-[16/9]`).
- [ ] Interactive cards have crisp border/elevation hover transitions (`var(--duration-base)`).
