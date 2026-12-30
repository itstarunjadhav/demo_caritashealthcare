# Caritas Healthcare — Project Design System & Engineering Rules

You are working inside the **Caritas Healthcare Pvt. Ltd.** React + Vite website redesign (JavaScript/JSX only — never TypeScript).

## Mandatory Design System Governance

Before creating, modifying, or reviewing ANY visual component, section, page, token, animation, or responsive layout, consult and follow the project-local skills under `.agent/skills/`:

1. **Master Coordinator:** `.agent/skills/caritas-visual-foundation/SKILL.md` — read first for visual direction, brand polarity, and cross-skill coordination.
2. **Tokens:** `.agent/skills/design-tokens/SKILL.md` — single source of truth for colours, radii, spacing, shadows, typography, and motion tokens (`src/styles/variables.css` + `src/styles/globals.css`).
3. **Buttons & Actions:** `.agent/skills/buttons-and-actions/SKILL.md` — Button variants, sizes, states, loading/success transitions, and Fade UI–inspired `ConfettiButton`.
4. **Cards & Bento Grids:** `.agent/skills/cards-and-bento-layouts/SKILL.md` — All card archetypes and asymmetric Bento layouts.
5. **Navigation & Overlays:** `.agent/skills/navigation-and-overlays/SKILL.md` — Header, sticky polarity shift, dropdowns, mobile Sheet drawer, Dialogs, Popovers, Tooltips, Breadcrumbs, Search overlay.
6. **Typography & Content:** `.agent/skills/typography-and-content/SKILL.md` — Editorial pairing, `clamp()` fluid scale, `tabular-nums`, eyebrow/heading patterns.
7. **Imagery & Composition:** `.agent/skills/imagery-and-visual-composition/SKILL.md` — Image blending scrims, aspect ratios, SVG scientific accents, background grids/textures.
8. **Motion & Interactions:** `.agent/skills/motion-and-interactions/SKILL.md` — Framer Motion curves, React Bits selective effects, compositor-only properties, `prefers-reduced-motion`.
9. **Responsive & Accessibility:** `.agent/skills/responsive-and-accessibility/SKILL.md` — Breakpoints (`1440px`, `1280px`, `1024px`, `768px`, `390px`, `360px`), WCAG 2.1 AA, keyboard & focus rules.
10. **Quality Review Gate:** `.agent/skills/component-quality-review/SKILL.md` — Mandatory visual QA & token-consistency audit before declaring work done.

## Non-Negotiable Constraints

- **Preserve Caritas Brand Identity:** Keep the original extracted logos (`src/assets/brand/caritas-logo-white.png` and `src/assets/brand/caritas-logo-dark.png`) and authentic brand colors (`#00386D` navy, `#FFC72C` gold, `#1968AD` accent blue, `#AF272F` crimson). Never place white text on `#FFC72C`.
- **Single Source of Truth:** Never hardcode random hex colors, arbitrary pixel border radii, unscaled shadows, or one-off button styles inside sections. Always consume semantic CSS variables and shared component variants.
- **JavaScript + JSX Only:** Do not introduce `.ts`/`.tsx` files or Next.js-specific APIs.
- **Factuality First:** Never invent certifications, plant licenses, statistics, testimonials, or clinical claims. Preserve `dataNote` audit annotations in `src/data/products.js`.
- **Restraint Over Gimmicks:** Avoid generic AI layouts, ubiquitous glassmorphism, full-bleed flat yellow slabs, random SVG blobs, or unmotivated looping animations.
- **Library-First Primitives:** Always compose UI controls from the installed Radix/shadcn wrappers (`NavigationMenu`, `Select`, `Dialog`, `Sheet`, `Accordion`, `Tabs`, `Popover`, `Tooltip`, `Checkbox`, `Switch`, `Label`, `Separator`, `Card`, `Toaster`) and shared brand variants rather than writing ad-hoc custom dropdowns, selects, modals, or one-off buttons.
