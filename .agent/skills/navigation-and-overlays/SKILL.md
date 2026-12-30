---
name: navigation-and-overlays
description: >-
  Header, sticky polarity switch, mega dropdown, Radix/shadcn menus, mobile Sheet drawer,
  Breadcrumb, Popover, Tooltip, Dialog, Alert Dialog, and Command/Search overlay standards.
---

# Navigation & Overlays System

## Purpose
Unifies every floating surface and navigation landmark across the Caritas Healthcare site using accessible Radix UI / shadcn primitives (`src/components/ui/`) styled strictly via Caritas tokens.

## Component Specifications

| Element | Trigger / Height | Radius | Shadow & Border | Motion |
| --- | --- | --- | --- | --- |
| Sticky Header | `76px` (`--header-height`) | `0` | Bottom `1px` border on white / `white/12` glass on hero | `240ms var(--ease-standard)` |
| Desktop Dropdown / Mega Menu | `40px` trigger | `--radius-lg` (`8px`) | `--shadow-dropdown`, `1px solid var(--color-border)` | Fade + `y: -4 → 0` (`180ms`) |
| Dropdown Item | `min-h-[44px]`, `p-3` | `--radius-md` (`6px`) | Hover `--color-surface` | `150ms` bg/color transition |
| Mobile Sheet Drawer | `44×44px` trigger | `0` (edge-docked) | Deep navy `#00386D`, `--shadow-dialog` | Slide `x: 100% → 0` (`260ms`) |
| Popover | Auto / `min-h-[40px]` | `--radius-lg` (`8px`) | `--shadow-dropdown`, `p-4` | Fade + scale (`160ms`) |
| Tooltip | Hover/Focus (`delay 200ms`) | `--radius-md` (`6px`) | Navy `#001A33`, white `12px` text, `px-3 py-1.5` | Fade (`140ms`) |
| Dialog / Spec Modal | `min(92vw, 38rem)` | `--radius-xl` (`12px`) | `--shadow-dialog`, blurred navy backdrop | Fade + `scale(0.97 → 1)` |
| Alert Dialog | `min(92vw, 28rem)` | `--radius-xl` (`12px`) | `--shadow-dialog`, explicit Cancel + Action | Fade + `scale(0.97 → 1)` |
| Search / Command Overlay | `min(92vw, 40rem)` | `--radius-xl` (`12px`) | `--shadow-dialog`, instant keyboard search (`Ctrl/⌘+K`) | Fade + `y: -8 → 0` |
| Breadcrumb | Inline `12px` | `—` | Active `aria-current="page"` in gold (dark) / navy (light) | Color `150ms` |

## Accessibility Rules
1. **Single Navigation Ownership:** On shared child routes (e.g., `/therapeutic-segments`), only the primary owning dropdown displays the active gold indicator (`Our Expertise`).
2. **Focus Trap & Escape:** Use Radix `Dialog`, `Sheet`, `DropdownMenu`, `Popover`, and `Tooltip` primitives so focus trapping, `Escape` dismissal, outside click, and focus restoration work natively.
3. **Keyboard-First Search Overlay:** Expose `Ctrl+K` / `⌘+K` shortcut button in the header to open a clean Search Overlay spanning pages, therapeutic segments, and core formulations—navigable by keyboard.
4. **No Overlapping Side Tabs:** Never attach sticky floating buttons over carousel arrows, scrollbars, or footer credits.

## Anti-Patterns
- Rendering duplicate dropdown menus open with `aria-expanded="true"` simultaneously.
- Using `<details>/<summary>` for nested primary navigation menus.
- Hover-only dropdowns with zero click/keyboard access.
- Generic bright-white tooltips disappearing on white cards.

## Quality Checklist
- [ ] Header stays single-row on `>= 1024px` (`lg:flex`) with zero wrapping.
- [ ] Mobile drawer locks body scroll and restores focus to menu trigger on close.
- [ ] Logo polarity switches cleanly (`caritas-logo-white.png` on dark ↔ `caritas-logo-dark.png` on light).
