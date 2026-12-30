# 04 — Information Architecture & Sitemap

## 1. Navigation Redesign Rationale

The existing website scatters key B2B information across 6 dropdown-heavy menus (`Home`, `About Us`, `Core Products`, `Our Expertise`, `Partnerships`, `Connect With Us`) with broken hash anchors, duplicate pathways (e.g., `/therapeutic-segments` hosting manufacturing & logistics while `/global-pharma-solution` lives elsewhere), and a premature mobile collapse bug.

The redesigned architecture organizes every verified page around **how international pharmaceutical buyers, distributors, and regulators actually evaluate a partner**:

---

## 2. Primary Header Navigation

Keep the desktop header strictly single-row (`72px`), with concise labels and keyboard-accessible dropdowns:

1. **Home** (`/`)
2. **About** *(dropdown)*
   - Company Overview (`/about`)
   - Our Journey & Milestones (`/about#journey`)
   - Leadership Team (`/about#leadership`)
   - CSR — Caritas Foundation (`/about#csr`)
3. **Our Expertise** *(dropdown)*
   - Global Pharma Solutions (`/global-solutions`)
   - Therapeutic Segments (`/therapeutic-segments`)
   - Manufacturing Capabilities (`/manufacturing`)
   - Regulatory Excellence (`/regulatory`)
4. **Products** *(dropdown)*
   - Product Portfolio & Search (`/products`)
   - Browse by Therapeutic Area (`/therapeutic-segments`)
   - Pharmacovigilance & Safety (`/regulatory#pharmacovigilance`)
5. **Global Presence** (`/global-solutions#footprint`)
6. **Insights** (`/insights`)
7. **Primary CTA Button:** **Partner With Us** (`/contact`)

*(Mobile Navigation Drawer displays the exact same single semantic `<nav>` hierarchy with accessible expand/collapse accordions and direct phone/email quick actions.)*

---

## 3. Complete Sitemap

```text
/                                   → Home (12-section executive overview)
├── /about                          → About Us (Story, Vision/Mission, Leadership, 2012–2025 Journey, CSR)
├── /global-solutions               → Global Pharma Solutions (74/10/9/7% market split, Hub-and-Spoke, 6 Offices)
├── /therapeutic-segments           → Therapeutic Segments (All 17 segments with counts & portfolio links)
│   └── /therapeutic-segments/:slug → Reusable Therapeutic Segment Detail View
├── /manufacturing                  → Manufacturing Capabilities (6 Indian partner plants, dosage capacities, QA)
├── /regulatory                     → Regulatory Excellence (Standards, Audits, Pharmacovigilance & Safety)
├── /products                       → Product Portfolio (Interactive Search, Segment & Dosage filters, Detail Modal)
├── /insights                       → News & Events (Verified 2023–2026 updates + category filter)
└── /contact                        → Contact Us (Global B2B Inquiry Form, 6 Office Directory, PV Note)
```

---

## 4. Page Relationships & Internal Linking

| Source Page | Key Outbound Paths | Strategic Purpose |
| --- | --- | --- |
| **Home** | `/about`, `/global-solutions`, `/therapeutic-segments`, `/products`, `/manufacturing`, `/regulatory`, `/insights`, `/contact` | Executive hub summarizing Caritas Healthcare and routing every audience in 1 click. |
| **Therapeutic Segments** | `/therapeutic-segments/:slug`, `/products?area=<Segment>` | Lets clinical and procurement teams move cleanly from category overview into filtered SKU tables. |
| **Product Portfolio** | `/contact?product=<Name>&inquiry=dossier`, `/therapeutic-segments/:slug` | Turns formulation discovery directly into qualified dossier/quotation requests. |
| **Manufacturing Capabilities** | `/regulatory`, `/products?form=<Dosage>`, `/contact?inquiry=manufacturing` | Connects production capacity (`1,000M` tablets, etc.) directly with GMP credibility. |
| **Regulatory Excellence** | `/manufacturing`, `/contact?inquiry=regulatory` | Reinforces compliance trust for regulated and semi-regulated market tenders. |
| **Global Pharma Solutions** | `/contact?region=<Region>`, `/products` | Links regional market footprint (`LATAM`, `Africa`, `Asia`, `CIS`) directly to local subsidiary contacts. |

---

## 5. Primary User Journeys

- **Journey A — Distributor Qualification:** `Home` → Global Impact Bento → Interactive World Map → `Global Pharma Solutions` → `Contact Us (Distributor Inquiry)`
- **Journey B — Tender / Procurement Sourcing:** `Home` → `Products` → Search `"Meropenem"` / Filter `Infectious Diseases` + `Injection` → View Detail Drawer → `Request Dossier` (`/contact?product=...`)
- **Journey C — Regulatory & Quality Audit:** `Home` → `Regulatory Excellence` → `Manufacturing Capabilities` (6 Indian plant hubs) → `Pharmacovigilance Reporting`
- **Journey D — Brand & Leadership Due Diligence:** `Home` → `About Us` (2012 story, Mr. Ketan Patel, Ms. Avani Patel, Mr. Ramesh Patel, 2012–2025 timeline) → `Insights` (CPHI 2025, iPHEX 2025, DGFT Two-Star Export House)

---

## 6. CTA Strategy

- **Header CTA (Persistent):** `"Partner With Us"` → `/contact` (high-contrast Caritas Gold `#FFC72C` on dark transparent hero header, Caritas Navy `#00386D` on scrolled white header).
- **Primary Hero CTA:** `"Explore Our Expertise"` → `/global-solutions`
- **Secondary Hero CTA:** `"Discover Our Global Presence"` → `/#global-presence`
- **Section Micro-CTAs:** Contextual text/arrow actions (`View all 17 segments`, `Search full portfolio`, `View regulatory standards`, `Request product dossier`) — crisp, truthful, zero clickbait, zero dead buttons.
- **Footer Utility:** Direct email (`info@caritashealthcare.in`, `careers@caritashealthcare.in`), phone (`+91-79-49132121`), verified social profiles (LinkedIn IN, LinkedIn MX, YouTube), and Ahmedabad HQ map link.
