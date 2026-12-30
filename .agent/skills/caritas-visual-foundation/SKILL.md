---
name: caritas-visual-foundation
description: >-
  Master visual design coordinator for the Caritas Healthcare React + Vite website.
  Use first whenever designing, refactoring, or adding any page, section, layout, or UI component.
---

# Caritas Visual Foundation (Master Design Skill)

## Purpose
Establishes and coordinates the **Precision Swiss Pharmaceutical** design language for Caritas Healthcare Pvt. Ltd. (`caritashealthcare.in`). Unifies authentic Caritas brand equity (`#00386D` navy + `#FFC72C` gold) with the calm, data-rigorous editorial authority of global life-science leaders (Roche, Novartis, Sanofi, Merck).

## When to Apply
- Starting any new page, homepage band, or reusable UI primitive.
- Auditing visual consistency across the application.
- Resolving conflicts between library defaults (shadcn/ui, React Bits, Fade UI adaptations) and Caritas brand rules.

## Coordinated Skill Map

| Domain | Skill Path | Governs |
| --- | --- | --- |
| Tokens | `.agent/skills/design-tokens/SKILL.md` | Colours, radii, spacing, shadows, borders, typography & motion variables |
| Actions | `.agent/skills/buttons-and-actions/SKILL.md` | Shared `Button` family (`src/components/ui/button.jsx`) & `ConfettiButton` |
| Containers | `.agent/skills/cards-and-bento-layouts/SKILL.md` | 15+ card archetypes & responsive Bento grid formulas |
| Chrome | `.agent/skills/navigation-and-overlays/SKILL.md` | Header, dropdowns, mobile Sheet, Dialog, Popover, Tooltip, Search overlay |
| Type | `.agent/skills/typography-and-content/SKILL.md` | `Plus Jakarta Sans` + `Inter`, fluid scale, `tabular-nums`, editorial rhythm |
| Visuals | `.agent/skills/imagery-and-visual-composition/SKILL.md` | Scrims, masking, aspect ratios, SVG network/molecular motifs |
| Motion | `.agent/skills/motion-and-interactions/SKILL.md` | Shared curves, scroll reveals, React Bits selective enhancements |
| A11y & RWD | `.agent/skills/responsive-and-accessibility/SKILL.md` | 6 target viewports (`1440`–`360px`), WCAG 2.1 AA, keyboard/ARIA rules |
| QA Gate | `.agent/skills/component-quality-review/SKILL.md` | Final cross-viewport visual inspection & defect gate |

## Core Design Principles
1. **Navy Commands, Gold Punctuates:** Maintain ~60% clean white/slate surfaces (`#FFFFFF`, `#F1F4F9`), ~30% authoritative Caritas Navy (`#00386D` / `#001C38`), and ~10% surgical Caritas Gold (`#FFC72C`). Never flood whole vertical sections in saturated yellow.
2. **Swiss Grid Over Card Soup:** Alternate structural rhythms on every adjacent band (Full-bleed Hero → 5/7 Editorial Split → Bento Metrics → 8/4 Interactive Index → Interactive `d3-geo` Map → Tabbed Table → 7/5 Facility Split + Ledger → 4×2 Compliance Ledger → 6/6 Newsroom → Framed CTA).
3. **One Library Voice:** Customize every Radix/shadcn primitive, Fade UI interaction, and React Bits effect exclusively through `src/styles/variables.css`. Visitors must never sense mixed UI kits.
4. **Authentic Brand Assets Only:** Use `caritas-logo-white.png` on dark/navy surfaces and `caritas-logo-dark.png` on light surfaces. Never recreate the wordmark in plain text or apply gradients/shadows to it.
5. **Scientific Restraint:** Every visual detail—from a `1px` hairline divider to a subtle cursor sheen—must communicate GMP precision and institutional trust.

## Anti-Patterns
- Generic 3-card identical rounded icon grids repeated across sections.
- Floating frosted-glass cards layered everywhere over noisy gradients.
- Oversized `24px–80px` blob corners on enterprise tables and inputs.
- Mixing Font Awesome, emoji UI icons, and Lucide in the same screen.
- Decorative non-functional buttons or dead `href="#"` links.
- Invented statistics, GMP certificates, or medical claims.

## Coordination Checklist
- [ ] Read `design-tokens` before writing styles.
- [ ] Verify the right polarity (`light` vs `dark` navy) for every control inside the section.
- [ ] Use shared components from `src/components/ui/`, `src/components/buttons/`, `src/components/cards/`, and `src/components/fade-ui/`.
- [ ] Run `component-quality-review` across desktop, tablet, and mobile viewports after edits.
