---
name: buttons-and-actions
description: >-
  Complete button family specification (14 variants, sizes, states, loading/success feedback)
  and Fade UI–inspired ConfettiButton adaptation rules for Caritas Healthcare.
---

# Buttons & Actions System

## Purpose
Enforces a single shared button family (`src/components/ui/button.jsx`) and celebratory tactile action (`src/components/fade-ui/confetti-button.jsx`) governed exclusively by Caritas tokens. Eliminates arbitrary one-off section buttons.

## When to Apply
- Adding or refactoring any CTA, toolbar action, icon button, circular button, form submit trigger, or confirmation button.

## Required Variant Inventory (`src/components/ui/button.jsx`)
| Variant | Surface | Radius | Use Case |
| --- | --- | --- | --- |
| `primary` | Caritas Navy `#00386D` + layered inset highlight | `--radius-md` (`6px`) | Main light-canvas actions |
| `secondary` | Slate `#F1F4F9` + hairline border | `--radius-md` | Supporting actions beside Primary |
| `gold` | Caritas Gold `#FFC72C` + `#00386D` text (`7.8:1`) | `--radius-md` | High-priority CTA on dark navy surfaces |
| `outline` | Transparent + `#00386D` border | `--radius-md` | Secondary bordered light-canvas actions |
| `outlineLight` | Transparent + `white/35` border + subtle tint | `--radius-md` | Secondary CTA over dark hero / navy bands |
| `ghost` | Transparent + surface hover | `--radius-md` | Quiet toolbar & nav actions |
| `link` | Inline underlined text (`min-h-0`) | `0` | Editorial cross-links inside prose |
| `destructive` | Caritas Crimson `#AF272F` | `--radius-md` | Irreversible delete/reset confirmations |
| `pill` | Caritas Navy `#00386D` | `--radius-pill` | Filter chips & capsule actions |
| `gradient` | Multi-stop navy gradient + cursor sheen (`--btn-x`/`--btn-y`) | `--radius-md` | Premium featured action |
| `arrow` | Primary navy + animated `ArrowRight` glide | `--radius-md` | Navigation & exploration CTAs |
| `success` | Emerald `#146C43` + `Check` icon | `--radius-md` | Completed state feedback |
| `iconOnly` | White + hairline border (`44×44px`) | `--radius-md` | Square icon controls |
| `circular` | White + hairline border (`44×44px`) | `--radius-circle` | Circular arrow/utility actions |

## Size Scale
- `xs`: `min-h-[32px] px-3 py-1 text-xs`
- `sm`: `min-h-[38px] px-4 py-2 text-xs`
- `md` / `default`: `min-h-[44px] px-5 py-2.5 text-sm` (WCAG touch floor)
- `lg`: `min-h-[48px] px-7 py-3 text-sm`
- `icon`: `h-11 w-11 p-0`
- `iconSm`: `h-9 w-9 p-0`
- `circle`: `h-11 w-11 p-0 rounded-full`

## Reference: Fade UI ConfettiButton (`https://fadeui.com/components/confetti-button`)
Free public component (`$0`, copy-paste ownership) adapted faithfully into **pure JavaScript/JSX** (`src/components/fade-ui/confetti-button.jsx`) with Caritas brand polarity and zero extra runtime dependencies:
- **Dimensions & Type:** `min-h-[44px]` (`40px` compact mode), `min-w-[178px]`, `px-4`, `rounded-[10px]`, `text-[13px] font-semibold tracking-[-0.015em]`.
- **Layered Surface Lighting:** Vertical Caritas navy gradient (`#14538B → #00386D → #002242`), specular top inset highlight (`rgba(255,255,255,0.28)`), crisp bottom inset lip (`rgba(0,0,0,0.26)`), hairline outline, and grounded outer shadow.
- **Cursor-Tracking Sheen:** Updates `--btn-x` / `--btn-y` on pointer move driving a `110px` radial highlight.
- **Dual Arrow Swap:** Two overlapping `ArrowRight` icons slide horizontally on hover (`cubic-bezier(0.22, 1, 0.36, 1)`).
- **Rolling Loading Phase:** `AnimatePresence mode="wait"` vertically cycles step labels with subtle blur, spinner ring, shimmer gradient text, and skewed surface sweep.
- **Success State & Confetti Burst:** Spring `Check` icon (`stiffness: 380, damping: 20`), radial surge ring, and dual-wave compositor-only confetti particles (`t = 0ms` and `t = +120ms`) using Caritas palette (`#FFC72C`, `#1968AD`, `#00386D`, `#146C43`, `#FFFFFF`).
- **Accessibility & Cleanup:** Respects `useReducedMotion()`, exposes `aria-live="polite"` status text, clears all timers on unmount, and fires a real `onTrigger` callback.

## Restraint Rule
Use `ConfettiButton` **only** for meaningful celebratory confirmations (e.g., completed inquiry demo trigger or interactive showcase verification)—**never** on ordinary navigation, dropdown triggers, or destructive actions.

## Anti-Patterns
- Hardcoding `<button className="rounded-xl bg-blue-600 px-8 py-2">` inside page files.
- Placing white text on `#FFC72C` gold buttons.
- Uneven button heights sitting side by side in the same action bar.
- Confetti firing continuously or without a reduced-motion guard.

## Quality Checklist
- [ ] All buttons import from `@/components/ui/button` or `@/components/buttons`.
- [ ] Every interactive button shows crisp `:focus-visible`, hover, active press (`translateY(1px)`), and disabled styling.
- [ ] `ConfettiButton` cleans up every `setTimeout` on unmount.
