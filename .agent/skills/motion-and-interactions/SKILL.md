---
name: motion-and-interactions
description: >-
  Shared motion tokens, easing curves, compositor-only animation rules, React Bits selective effects,
  Fade UI tactile physics, and prefers-reduced-motion compliance for Caritas Healthcare.
---

# Motion & Interactions System

## Purpose
Establishes one composed, pharmaceutical-grade motion language shared across CSS transitions, Framer Motion, React Bits enhancements (`CountUp`, `SpotlightCard`, `BlurText`), and Fade UI–inspired tactile actions (`ConfettiButton`).

## Timing & Easing Tokens
| Token | Value | Use Case |
| --- | --- | --- |
| `--duration-fast` | `150ms` | Icon nudges, tab highlights, dropdown item hovers, press detents |
| `--duration-base` | `240ms` | Button states, card border/shadow lifts, popover/menu fades |
| `--duration-reveal` | `420ms` | Image zoom, modal transitions, accordion height glides |
| `--duration-slow` | `600ms` | Hero staggered copy settle (never starting invisible) |
| `--ease-standard` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | General state changes |
| `--ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entrances, drawers, image zooms, arrow glides |
| `--ease-spring` | `cubic-bezier(0.34, 1.36, 0.64, 1)` | Tactile micro-feedback (checkbox tick, confetti checkmark) |

## Library Selection Rules
- **CSS Transitions:** Hover colors, border tints, arrow translates (`translateX`), subtle image scales.
- **Framer Motion (`<MotionConfig reducedMotion="user">`):** Drawers, shared tab indicators (`layoutId`), subtle section reveals, and `AnimatePresence` transitions.
- **React Bits (Selective JS+TW):**
  - `CountUp`: Numeric hero/bento metrics (always rendering target value immediately on first paint / reduced motion).
  - `SpotlightCard`: Subtle radial cursor wash on high-emphasis dark CTA / showcase cards (`<= 0.14` alpha).
  - `BlurText` / `AnimatedContent`: Used sparingly on display eyebrows or showcase headers—never on dense paragraphs or product tables.
- **Fade UI Craft Principles:** Tactile press travel (`translateY(1px)`), cursor-following surface sheen, layered inset/outer shadows, spring icon swap, rolling status text, and zero-dependency canvas/DOM confetti burst reserved strictly for celebratory confirmation actions (e.g., completed inquiry or design-system demo trigger).

## Performance & Accessibility Rules
1. **Compositor Only:** Animate `transform` (`translate`, `scale`, `rotate`) and `opacity`. Avoid animating `width`, `height`, `top`, `left`, or large CSS `filter: blur()` stacks across dozens of items.
2. **Never Trap Elements at `opacity: 0`:** Hero copy, CTAs, and anchor-linked sections must remain legible immediately even if the user jumps straight down the page.
3. **Reduced Motion:** Under `@media (prefers-reduced-motion: reduce)` and `useReducedMotion()`, disable spatial travel, confetti physics, and animated count-up while keeping instant color/focus feedback.
4. **Cleanup:** Always clear `setTimeout` / `requestAnimationFrame` timers on unmount inside interactive components like `ConfettiButton`.

## Anti-Patterns
- Looping floating cards, glowing breathing blobs, or marquee tickers.
- Continuous WebGL canvas shaders slowing down mobile GPUs.
- Confetti bursts on ordinary navigation links or delete actions.

## Quality Checklist
- [ ] All transitions pull duration/easing from `variables.css`.
- [ ] `<MotionConfig reducedMotion="user">` wraps the root app.
- [ ] No element stuck invisible when jumped to via hash link.
