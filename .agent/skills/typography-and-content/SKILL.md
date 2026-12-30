---
name: typography-and-content
description: >-
  Editorial typography hierarchy, font pairing, fluid clamp() scale, tabular-nums rules,
  and pharmaceutical copywriting structure for Caritas Healthcare.
---

# Typography & Content Presentation

## Purpose
Treats typography as a primary architectural component across headlines, regulatory tables, metrics, eyebrows, navigation, and metadata. Eliminates the broken self-hosted `GoogleSans.woff2` requests and word-splitting underlines from the legacy site.

## Font Pairing
- **Display & Headings (`--font-display`)**: `Plus Jakarta Sans` (`500`, `600`, `700`, `800`) — geometric precision harmonizing with the crossbar-free `CARITAS` wordmark.
- **Body, UI & Tables (`--font-sans`)**: `Inter` (`400`, `500`, `600`, `700`) — unmatched optical legibility for dosage strengths, generic molecule names, and multi-line B2B descriptions.
- **Numeric Data**: Always apply `.tabular-nums` (`font-variant-numeric: tabular-nums`) to metrics, years, dates, plant numbers, phone numbers, and strengths.

## Complete Type Scale
| Style | Font | Size | Weight | Line Height | Tracking | Max Measure |
| --- | --- | --- | --- | --- | --- | --- |
| Hero Display | Display | `clamp(2.45rem, 5.2vw, 4.4rem)` | `700` | `1.03` | `-0.035em` | `18ch` |
| Page H1 | Display | `clamp(2.05rem, 3.8vw, 3.25rem)` | `700` | `1.08` | `-0.03em` | `22ch` |
| Section H2 | Display | `clamp(1.75rem, 2.8vw, 2.5rem)` | `700` | `1.13` | `-0.025em` | `28ch` |
| Card H3 | Display | `1.125rem–1.35rem` | `700` | `1.28` | `-0.015em` | `32ch` |
| Subhead H4 | Display | `1rem` | `700` | `1.35` | `-0.01em` | — |
| Body Large | Sans | `1.0625rem–1.125rem` | `400` | `1.68` | `0` | `62ch` |
| Body Regular | Sans | `0.9375rem–1rem` | `400` | `1.65` | `0` | `68ch` |
| Body Small | Sans | `0.8125rem–0.875rem` | `400` | `1.6` | `0` | `65ch` |
| Eyebrow / Overline | Sans | `0.6875rem–0.75rem` | `700` | `1.2` | `0.14em` | Uppercase |
| Button Label | Sans | `0.875rem` (`sm`: `0.75rem`) | `600` | `1` | `0.01em` | `nowrap` |
| Metadata / Caption | Sans | `0.75rem` | `500` | `1.45` | `0.01em` | — |
| Hero / Bento Stat | Display | `clamp(2.15rem, 4vw, 3.1rem)` | `700` | `1.0` | `-0.03em` | `tabular-nums` |

## Content Composition Rules
1. **Left-Aligned by Default:** Swiss editorial left alignment anchors scanning across asymmetric sections. Reserve centered alignment solely for concise single-column dialogs or empty states.
2. **Use `text-wrap: balance`** on display headlines and `text-wrap: pretty` on intro paragraphs.
3. **One `<h1>` Per Page** with sequential `<h1> → <h2> → <h3>` outline. Never fake headings with styled `<div>` elements.
4. **Short Scannable Eyebrows:** Pair uppercase eyebrows with a crisp `24px × 2px` Caritas Gold (`#FFC72C`) rule—never place decorative underlines cutting across letters.
5. **Factual Pharmaceutical Voice:** Clear, authoritative, non-sensational copy. Distinguish verified registrations from catalog listings and never fabricate medical claims.

## Anti-Patterns
- Setting body paragraphs to uppercase or ultra-wide `100ch` line lengths.
- Tight negative tracking on small UI labels (`<14px`) or uppercase text.
- Using `<br>` mid-sentence on mobile viewports where natural wrapping reads cleaner (hide forced line breaks under `sm:` when needed).

## Quality Checklist
- [ ] Single `<h1>` and zero skipped heading levels.
- [ ] `tabular-nums` present on all stats, dates, phone numbers, and mg/ml strengths.
- [ ] Minimum `12px` metadata floor (never unreadable `9–10px` text in tables).
