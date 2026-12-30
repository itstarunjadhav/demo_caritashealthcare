# Dependency & Licence Report

## Verified Runtime Dependencies (`package.json`)

| Package | Version | Purpose | Licence |
| --- | --- | --- | --- |
| `react` / `react-dom` | `^19.1.0` | UI runtime | MIT |
| `react-router-dom` | `^7.6.1` | Client routing & code splitting | MIT |
| `framer-motion` | `^12.16.0` | Compositor motion, `AnimatePresence`, `MotionConfig` | MIT |
| `lucide-react` | `^0.511.0` | Unified UI iconography | ISC |
| `class-variance-authority` | `^0.7.1` | Shared variant APIs (`Button`, `Badge`) | Apache-2.0 |
| `clsx` / `tailwind-merge` | `^2.1.1` / `^3.3.0` | Safe class merging (`cn()`) | MIT |
| `@radix-ui/react-accordion` | installed | Accessible accordions | MIT |
| `@radix-ui/react-checkbox` | installed | Accessible checkboxes | MIT |
| `@radix-ui/react-dialog` | installed | Modals, Search overlay & Sheet drawer | MIT |
| `@radix-ui/react-dropdown-menu` | installed | Accessible dropdown/action menus | MIT |
| `@radix-ui/react-label` | installed | Accessible form field labels | MIT |
| `@radix-ui/react-navigation-menu` | installed | Keyboard-accessible desktop mega-dropdowns | MIT |
| `@radix-ui/react-popover` | installed | Popovers | MIT |
| `@radix-ui/react-select` | installed | Accessible dropdown selects (`Products`, `Contact`) | MIT |
| `@radix-ui/react-separator` | installed | Semantic separators | MIT |
| `@radix-ui/react-slot` | installed | Polymorphic `asChild` pattern | MIT |
| `@radix-ui/react-switch` | installed | Toggle switches | MIT |
| `@radix-ui/react-tabs` | installed | Accessible tab groups (`ProductShowcase`) | MIT |
| `@radix-ui/react-tooltip` | installed | Accessible tooltips (`Header` search) | MIT |
| `sonner` | installed | Branded toast notifications (`Products`, `Contact`) | MIT |
| `d3-geo` / `topojson-client` / `world-atlas` | `^3.1.0` / `^3.1.0` / `^2.0.2` | Real Natural Earth world map geometry | ISC |

## UI Reference Library Verification

- **shadcn/ui (`https://ui.shadcn.com/`):** Free, MIT-licensed architecture. Implemented directly in JavaScript/JSX (`.jsx`) wrapping installed Radix primitives and customized strictly via Caritas CSS tokens (`src/styles/variables.css`).
- **Fade UI (`https://fadeui.com/`):** Hybrid catalog (`48 Free / 205 Pro`, inspected directly).
  - **Confetti Button (`https://fadeui.com/components/confetti-button`)** is confirmed **Free (`$0`)** with public copy-paste source. We studied its exact craftsmanship (dimensions, vertical gradient, layered inset/outer shadows, cursor sheen, dual arrow swap, rolling steps, shimmer sweep, spring check, surge pulse, dual-wave burst) and created a clean **zero-dependency React JSX adaptation** in `src/components/fade-ui/confetti-button.jsx` (removing TypeScript, Next.js assumptions, `canvas-confetti`, and sound helper dependencies).
  - No paid/Pro Fade UI code or license-key items were used.
- **React Bits (`https://www.reactbits.dev/`):** Distributed under **MIT + Commons Clause** (free for personal/commercial apps; cannot redistribute components as a standalone UI kit). Inspired selective JS+Tailwind primitives (`CountUp`, `SpotlightCard`, `BlurText`, `AnimatedContent`) implemented cleanly with existing `framer-motion` (zero extra `gsap` or WebGL dependencies).
