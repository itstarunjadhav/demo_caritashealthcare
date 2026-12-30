# Caritas Healthcare — Website Redesign

A modern, responsive corporate website redesign for **Caritas Healthcare Pvt. Ltd.** ([caritashealthcare.in](https://caritashealthcare.in/)), built with React 19, Vite 6, Tailwind CSS v4, Radix UI / shadcn/ui primitives, Sonner, Framer Motion, Lucide React, and `d3-geo`.

The redesign preserves the original **`CARITAS — ENHANCING LIVES`** logo and official brand palette (`#00386D` navy, `#FFC72C` gold, `#1968AD` accent blue, `#AF272F` crimson) while modernizing navigation, product discovery, global presence visualization, B2B inquiry workflows, accessibility, and mobile responsiveness.

---

## Prerequisites

- **Node.js** `v18.18+` (tested on `v22.14.0`)
- **npm** `v9+` (tested on `v11.3.0`)
- **Git**

Verify your installed versions:

```bash
node -v
npm -v
git --version
```

---

## Quick Start (Local Setup & Run)

### 1. Clone the repository

```bash
git clone https://github.com/itstarunjadhav/demo_caritashealthcare.git
cd demo_caritashealthcare
```

### 2. Install dependencies

```bash
npm install --legacy-peer-deps
```

> **Why `--legacy-peer-deps`?** Some Radix UI / ecosystem peer ranges still target React 18 alongside React 19 (`^19.1.0`). Passing `--legacy-peer-deps` installs cleanly with zero errors.

### 3. Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite in your browser (default: `http://localhost:5173/`).

### 4. Build for production

```bash
npm run build
```

This compiles and bundles the application into `dist/` with lazy-loaded page chunks and manual `vendor`, `motion`, and `map` chunks.

### 5. Preview the production build locally

```bash
npm run preview
```

Open `http://localhost:4173/` (or pass `--port 4173 --strictPort --host 127.0.0.1`).

---

## Available npm Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Runs the Vite development server with hot module replacement (HMR) |
| `npm run build` | Builds the optimized production bundle into `dist/` |
| `npm run preview` | Serves the production `dist/` build locally for final verification |

---

## Application Routes

| Route | Description |
| --- | --- |
| `/` | Homepage: Hero, Company Intro, Global Stats Bento Grid, Interactive 17-Segment Therapeutic Explorer, `d3-geo` Global Presence Map, Tabbed Product Portfolio Preview, Manufacturing Capabilities, Regulatory Excellence Ledger, Insights & Newsroom, Partnership CTA |
| `/about` | Company story, `"Love for Humankind"`, Vision & Mission, 2012–2025 milestones, Leadership (`Mr. Ketan Patel`, `Ms. Avani Patel`, `Mr. Ramesh Patel`), and CSR |
| `/global-solutions` | Hub-and-spoke operating model, regional distribution chart (`74% LATAM`, `10% Africa & ME`, `9% Asia Pacific`, `7% CIS`), interactive world map, and verified 6-office directory |
| `/therapeutic-segments` | Category-filterable directory of all 17 verified therapeutic segments |
| `/therapeutic-segments/:slug` | Reusable dynamic segment detail view with formulations table/cards and dossier links |
| `/products` | Searchable catalog (`148` verified core formulations), multi-facet Radix `Select` filters (therapeutic area & dosage form), URL query sync (`?q=&area=&form=`), Table/Card toggle, Radix `Dialog` spec modal, and Sonner toast inquiry handoff |
| `/manufacturing` | 6 Indian partner manufacturing facilities (`Baddi`, `Kadi`, `Vatva`, `Panchkula`, 2 plants in `Vapi GIDC`) and annual dosage capacities |
| `/regulatory` | Global regulatory frameworks (`WHO-GMP`, `USFDA`, `EU-GMP`, `MHRA-UK`, `ANVISA`, `COFEPRIS`, `Health Canada`, `PIC/S`), compliance FAQ Radix `Accordion`, and Pharmacovigilance portal guidance |
| `/insights` | Category-filterable verified news & congress updates (`2023–2026`) |
| `/contact` | Streamlined global B2B inquiry form (`34` country options including all Caritas markets), Radix `Select` & `Checkbox`, client-side `:user-invalid` validation, Sonner toast notifications, `ConfettiButton` demo confirmation, and verified office directory |

---

## Key Features & UI Libraries

- **Authentic Brand Identity:** Preserved original extracted logo in white (`caritas-logo-white.png`) for dark/navy headers and footer, and navy (`caritas-logo-dark.png`) for light scrolled headers.
- **Radix UI + shadcn/ui Primitives (JavaScript/JSX):**
  - `@radix-ui/react-navigation-menu` (desktop header mega-dropdowns with keyboard & Escape support)
  - `@radix-ui/react-select` (accessible dropdown selects on `/products` and `/contact`)
  - `@radix-ui/react-dialog` (Product spec modal, `Ctrl+K` Quick Search Overlay, and mobile `Sheet` drawer)
  - `@radix-ui/react-tabs`, `@radix-ui/react-accordion`, `@radix-ui/react-popover`, `@radix-ui/react-tooltip`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-checkbox`, `@radix-ui/react-switch`, `@radix-ui/react-label`, `@radix-ui/react-separator`, `@radix-ui/react-slot`
- **Sonner:** Branded toast notifications for inquiry handoffs and form validation confirmations.
- **Fade UI Craft Adaptation:** Zero-dependency JSX `ConfettiButton` (`src/components/fade-ui/confetti-button.jsx`) on the contact confirmation state, with cursor sheen, layered shadows, rolling status steps, spring check, and reduced-motion support.
- **React Bits–Inspired Effects:** `CountUp`, `SpotlightCard`, `BlurText`, and `AnimatedContent` built cleanly with Framer Motion (`<MotionConfig reducedMotion="user">`).
- **Interactive Global Presence Map:** Real Natural Earth world map powered by `d3-geo`, `topojson-client`, and `world-atlas`.
- **Icons:** Unified `lucide-react` stroke iconography.

---

## Tech Stack

- **Framework:** React `19` + Vite `6` (JavaScript / JSX only — no TypeScript)
- **Styling:** Tailwind CSS `v4` (`@tailwindcss/vite`) + CSS custom properties (`src/styles/variables.css`, `src/styles/globals.css`)
- **Routing:** React Router DOM `v7` (with route-level `React.lazy` code splitting)
- **Motion:** Framer Motion `v12`
- **Variants / Utilities:** `class-variance-authority`, `clsx`, `tailwind-merge`
- **Data Visualization:** `d3-geo`, `topojson-client`, `world-atlas`

---

## Project Structure

```text
caritashealthcare/
├── .agent/skills/                  # 10 reusable visual design system skill definitions
├── docs/
│   ├── 01-website-audit.md         # Phase 1 UX audit of caritashealthcare.in
│   ├── 02-brand-guidelines.md      # Preserved logo, colors, tokens & typography
│   ├── 03-design-direction.md      # Benchmarks & Precision Swiss Pharmaceutical direction
│   ├── 04-information-architecture.md
│   ├── 05-implementation-report.md # Features, QA results, fixes & transparency notes
│   └── design-system/
│       ├── component-inventory.md
│       └── dependency-and-license-report.md
├── src/
│   ├── assets/
│   │   ├── brand/                  # Original extracted Caritas logos
│   │   └── images/                 # Editorial pharmaceutical photography
│   ├── components/
│   │   ├── buttons/                # Barrel export for Button + ConfettiButton
│   │   ├── cards/                  # BentoGrid & 12-archetype CardFamily
│   │   ├── fade-ui/                # ConfettiButton (pure JSX adaptation)
│   │   ├── layout/                 # Header (NavigationMenu), MobileNavigation (Sheet), Footer, Layout
│   │   ├── navigation/             # SearchOverlay (Ctrl+K)
│   │   ├── reactbits/              # CountUp, SpotlightCard, BlurText, AnimatedContent
│   │   ├── sections/               # Homepage sections (Hero, CompanyIntro, GlobalStats, etc.)
│   │   ├── ui/                     # Radix/shadcn primitives (Button, Badge, Card, Select, Dialog, Tabs, etc.)
│   │   └── visuals/                # MolecularPattern geometric SVG accent
│   ├── data/                       # navigation.js, company.js, therapeuticAreas.js, products.js
│   ├── lib/                        # utils.js (cn, slugify)
│   ├── pages/                      # Home, About, GlobalSolutions, TherapeuticSegments, etc.
│   ├── styles/                     # variables.css, globals.css
│   ├── App.jsx
│   └── main.jsx
├── AGENTS.md                       # Project-level design system governance rules
├── components.json                 # shadcn/ui configuration
├── jsconfig.json                   # @/* path alias config
├── package.json
└── vite.config.js
```

---

## Documentation Deliverables

- [01-website-audit.md](docs/01-website-audit.md) — Live website UX audit, target audiences & user journeys
- [02-brand-guidelines.md](docs/02-brand-guidelines.md) — Logo rules, brand palette, CSS tokens & typography
- [03-design-direction.md](docs/03-design-direction.md) — Visual references & design rationale
- [04-information-architecture.md](docs/04-information-architecture.md) — Sitemap, navigation hierarchy & CTA strategy
- [05-implementation-report.md](docs/05-implementation-report.md) — Implemented features, QA findings & data notes
- [component-inventory.md](docs/design-system/component-inventory.md) — Full component & library mapping
- [dependency-and-license-report.md](docs/design-system/dependency-and-license-report.md) — Runtime dependencies & licence verification

---

## Troubleshooting

- **`ERESOLVE` peer dependency error during `npm install`:** Run `npm install --legacy-peer-deps`.
- **Port already in use:** Run `npm run dev -- --port 5174` or `npm run preview -- --port 4174`.
- **Path alias `@/` errors in editor:** Ensure your IDE loads `jsconfig.json` from the repository root.

---

## Transparency Notes

- Official Caritas disclosures cite **250+ product registrations** globally; the public catalog indexes **148 verified core formulations** distilled from `caritashealthcare.in/products` (source typos such as *Fusidic Acid* pharmacological class and *Amoxicillin/Clavulanate* units are corrected and documented via `dataNote` fields).
- The Contact form validates inquiries client-side and provides demo confirmation feedback; live inquiries link directly to `info@caritashealthcare.in`.
