# 01 — Caritas Healthcare Website UX Audit

**Website Audited:** [https://caritashealthcare.in/](https://caritashealthcare.in/)  
**Legal Entity:** Caritas Healthcare Pvt. Ltd. (Founded 2012, Ahmedabad, Gujarat, India)  
**Audit Date:** December 2026  
**Viewports Tested:** Desktop (`1600×900`, `1440×900`), Tablet (`768×1024`), Mobile (`390×844`)

---

## Executive Summary

Caritas Healthcare already has a recognizable corporate brand identity anchored in deep navy (`#00386d`) and warm gold (`#ffc72c`), credible global reach (`20+` countries, `5` continents, `150+` professionals, `250+` product registrations), and valuable B2B content covering manufacturing, regulatory standards, pharmacovigilance, and regional subsidiaries.

However, direct inspection reveals significant usability, data-hygiene, responsive, and technical defects that undermine international pharmaceutical credibility: premature desktop navbar collapse, non-filtering product tables with horizontal mobile overflow, broken contact form constraints (restricting country selection to only USA, Canada, and India while requiring a mandatory document upload), missing/aborted font files, runtime JavaScript console errors, and factual inconsistencies across pages (e.g., claiming "5 key international markets" directly above a list of 9 countries, and clinical/spelling errors in the product catalog).

---

## Category-by-Category UX Audit Matrix

| Category | Existing Observation | UX Problem | Proposed Improvement | Priority |
| --- | --- | --- | --- | --- |
| **Navigation** | 6 top-level links with 5 hover dropdowns (`Home`, `About Us`, `Core Products`, `Our Expertise`, `Partnerships`, `Connect With Us`) plus right-side phone link and top ticker bar. | Header collapses prematurely to a mobile hamburger icon at `1440×900` and intermittently on subpages at `1600×900`. Several dropdown links render empty `href` attributes; subpage breadcrumbs point `"Home"` to `#`; `/products` breadcrumb erroneously reads `Home / Therapeutic Segments / Products / Pharmacovigilance`; footer Fax link uses `href=""`. | Streamline primary navigation to clean, single-row top-level links with keyboard-accessible dropdown/mega menus, proper semantic routes, accurate breadcrumbs, and a crisp responsive mobile drawer. Remove the clipping top ticker/Translate box. | **High** |
| **Homepage** | 3-slide hero carousel, overlapping 3-column intro card, 6 dosage counters, Who We Are, Our Products (`#ffc72c`), Global Presence map, Assured Quality (`#ffc72c`), CSR (`#00386d`), News carousel, Footer. | Dosage counters render as `0 Million` before scroll intersection; 6th card (`Ointment`) omits any figure. `"Subsidiaries in 5 key international markets"` immediately lists 9 countries underneath. Sticky vertical `"Enquire Now"` tab overlaps the hero carousel's next arrow; scroll-to-top button overlaps footer credit. Decorative `.head_mini_line` swoosh cuts awkwardly across words (`"Our Prod ucts"`, `"Global Pre senc e"`). | Redesign homepage with editorial Swiss-grid rhythm, static-safe counters (displaying final verified values immediately with subtle count-up only under reduced-motion-safe conditions), consistent subsidiary reporting (distinguishing corporate offices vs. extended distribution footprint), non-overlapping CTAs, and clean typographic hierarchy. | **High** |
| **Product Discovery** | `/products` displays a `<select>` (`Select Therapeutic Area`) and renders all 17 therapeutic tables simultaneously (`198` total products on one `27,576px`-tall page on mobile). | Dropdown only jumps to `#anchor` hashes rather than filtering; **no keyword search, no dosage-form filter, no pagination, and no product detail drawer/view**. Marketing copy states `"250+ products / registrations"` while `/products` lists `198`. Clinical/data errors exist (e.g., *Fusidic Acid Cream BP 2%* mislabeled `(Antifungal)`, *Amoxicillin/Clavulanate* `"500 g + 125 mg"`, blank pharmacological class on *Pegfilgrastim*, typos such as `Angiotension`, `Anitbiotic`, `Ticagrelol`, `Carbedopa`, `Sulbutamol`). | Build an interactive Product Portfolio interface with instant keyword search, multi-facet therapeutic area + dosage form filters, clean grid/table toggle, mobile card layout (zero horizontal overflow), interactive product detail modal/panel, verified count transparency note explaining registered dossiers vs. listed core formulations, and corrected pharmacological copy flagged in QA notes. | **High** |
| **Global Presence** | `/global-pharma-solution` provides strong market-share breakdown (`74% LATAM`, `10% Africa`, `9% Asia`, `7% CIS`), hub-and-spoke overview, and country lists across 4 regions. | Homepage says `"5 key international markets"` while listing 9 countries (`Mexico, Ecuador, Singapore, Dominican Republic, Philippines, Guatemala, Kenya, Uganda, Tanzania`), whereas `/connect-us` lists **6** legal offices (`India, Ecuador, Mexico, Singapore, Philippines, Dominican Republic`). Office table has typos (`S.A. DR C.V.AV.`, `20 Coller Quay`, `Santo Domingo Oesta`, `"Keto"` for Quito) and broken `tel:+-` / `mailto:-` links. | Build an interactive geographic visualization featuring a clean world map highlighting regional share (`74% LATAM`, `10% Africa`, `9% Asia`, `7% CIS`), clickable regional hubs and verified subsidiary office details, clear distinction between HQ, 5 international subsidiaries, and extended distribution countries, and corrected spellings/safe empty-contact fallbacks. | **High** |
| **Contact & Forms** | `/connect-us` includes an inquiry form and 6-row global offices table. `/patient-safety-and-pharmacovigilance` offers a 6-step Adverse Event Reporting Form. | B2B inquiry form restricts `Country` dropdown to only **USA, Canada, India** (excluding all Caritas LATAM/Africa/APAC markets), asks for **Date of Birth**, and mandates a **PDF/DOC file upload (`*`)** for general inquiries. | Redesign into a streamlined B2B Partnership & Inquiry form supporting full global country selection, inquiry type routing (Distributor, Institutional/Tender, Regulatory, Medical, Careers, General), optional dossier upload, no unnecessary personal DOB field, `:user-invalid` accessible validation, and instant confirmation feedback. Preserve dedicated Pharmacovigilance link. | **High** |
| **Typography & Assets** | Declares `"googlesans"` via `@font-face` (`GoogleSans.woff2`, `.woff`, `Google Sans Flex.ttf`) alongside Poppins and Font Awesome. | `GoogleSans.woff2` and `GoogleSans.woff` fail to load (`net::ERR_ABORTED`) on every page. Generic/duplicated `alt` attributes (`"Medical Professionals"` reused across News & CSR) and empty `alt=""` on homepage graphics. Unencoded spaces/screenshot filenames in CSS (`home-headquarters (2).webp`, `Screenshot 2025-10-01 125246.png`). | Adopt a reliable, high-legibility corporate typography pairing (`Plus Jakarta Sans` / `Inter` + optional crisp serif display accent via `Instrument Serif` or clean Swiss sans hierarchy with `tabular-nums` for data), zero broken font requests, meaningful `alt` text on every image, and clean bundled local assets. | **Medium** |
| **Mobile Experience** | Offcanvas mobile drawer on `<992px` / collapsed header. | Top ticker text clips; Google Translate `<select>` wraps onto 2 lines inside a tall white box overlapping the header edge; sticky `"Enquire Now"` tab covers hero right-arrow button; `/products` table measures `603px` wide inside a `390px` viewport causing horizontal scroll and extreme vertical height (`27,576px`). | Design mobile-first responsive layouts across `320px–1440px+`: accessible slide-over navigation drawer, clean single-row header with zero translate box clutter, mobile-friendly product cards replacing wide tables, fluid `clamp()` typography, `min-h-[44px]` touch targets, and zero horizontal overflow. | **High** |
| **Accessibility** | Basic Bootstrap markup and accordions. | Duplicate/empty `href` links, missing skip-to-content link, insufficient focus visibility on some custom buttons, color-heavy yellow-on-white/low-contrast secondary grays, decorative inline text splits disrupting screen readers, generic image `alt` text, and missing live-region form error announcements. | Enforce WCAG 2.1 AA: skip link, single `<main>` landmark, sequential `<h1>–<h6>` hierarchy, high-contrast tokens (using `#00386d` navy on `#ffc72c` gold — never white text on gold), keyboard-accessible dropdowns/modals/tabs, visible `:focus-visible` rings, `:user-invalid` + ARIA error syncing, and `prefers-reduced-motion` support. | **High** |
| **Performance & Reliability** | jQuery + Bootstrap 5 + Swiper + Font Awesome 7.0.1 + Google Translate script. | Persistent JS console errors on every page (`Cannot read properties of undefined (reading 'backdrop')` in `bootstrap.min.js`, `reading 'addMethod'` and `reading 'top'` in `jquery.min.js`). Duplicate ticker DOM elements. | Replace heavy legacy stack with lean React 19 + Vite + Tailwind CSS v4 + Framer Motion + Lucide React, zero console errors, lazy-loaded route/image optimization, clean code splitting, and zero unnecessary third-party scripts. | **Medium** |

---

## Target Audiences

1. **International Pharmaceutical Distributors:** Seeking territory rights, reliable supply chains, product registration lists, dosage capacity, and regional subsidiary contacts (especially in LATAM, Africa, APAC, and CIS).
2. **Pharmaceutical Business Partners & Investors:** Evaluating company scale (`2012` founding, `5` continents, `250+` registrations, `6` partner manufacturing plants), corporate governance, leadership credibility, and strategic expansion milestones.
3. **Healthcare Organisations (Hospitals, Clinics, NGOs, Tenders):** Verifying therapeutic breadth (`17` segments), critical-care/specialty formulations (oncology, cardiology, virology, anaesthesiology), and uninterrupted logistics.
4. **Regulatory & Compliance Stakeholders:** Assessing adherence to WHO-GMP, USFDA, MHRA-UK, EU-GMP, ANVISA (Brazil), COFEPRIS (Mexico), Health Canada, PIC/S, and pharmacovigilance reporting pathways.
5. **Pharmaceutical Procurement Professionals:** Rapidly searching formulations by generic name, strength, dosage form, therapeutic category, and pharmacological class to build tender/sourcing shortlists.
6. **Potential Business Collaborators & Talent:** Exploring contract manufacturing alliances, medical affairs engagement, and career opportunities across Ahmedabad HQ and international offices.

---

## User Expectations & Primary Business Goals

| Stakeholder Need | Primary Business Goal |
| --- | --- |
| Quickly verify whether Caritas supplies their therapeutic category and dosage form | Increase qualified B2B product & tender inquiries |
| Trust manufacturing quality and regulatory standing without marketing fluff | Strengthen international regulatory credibility |
| Locate the right regional subsidiary or headquarters contact effortlessly | Accelerate distributor onboarding across LATAM, Africa, APAC & CIS |
| Understand product capabilities cleanly on both desktop and mobile | Reduce bounce rate and friction on the Product Portfolio page |
| Access pharmacovigilance & safety reporting clearly | Maintain patient-safety compliance and corporate transparency |

---

## Key User Journeys

1. **Distributor Evaluation Journey:** `Home` → Global Impact & Presence (`74% LATAM / 10% Africa / 9% Asia / 7% CIS`) → `Global Pharma Solutions` (hubs & offices) → `Product Portfolio` (filter by Therapeutic Area / Dosage Form) → `Contact Us` (Distributor Inquiry).
2. **Procurement Discovery Journey:** `Home` → `Products` → Keyword search (e.g., `"Meropenem"` or `"Amlodipine"`) + filter (`Infectious Diseases` + `Injection`) → Inspect specification panel → Request dossier/quotation.
3. **Regulatory Verification Journey:** `Home` → `Regulatory Excellence` (WHO-GMP, EU-GMP, USFDA, MHRA-UK, ANVISA, COFEPRIS, Health Canada, PIC/S) → `Manufacturing Capabilities` (`6` Indian plant partnerships & annual dosage capacities) → `Contact / Quality Inquiry`.
4. **Executive / Partner Overview Journey:** `Home` → `About Us` (2012 story, mission, leadership, 2012–2025 milestones) → `Insights / News` (CPHI 2025, iPHEX 2025 Silver Award, DGFT Two-Star Export House) → `Contact Us`.

---

## Conversion Opportunities

- Contextual **"Request Product Dossier / Inquiry"** action inside the Product Portfolio detail view, pre-populating the selected product on the Contact page.
- Clear regional inquiry routing by market (`India HQ`, `LATAM`, `Africa`, `Asia Pacific`, `CIS`) instead of a single rigid form.
- Prominent **Pharmacovigilance & Adverse Event Reporting** access in the Regulatory page and Footer without cluttering commercial CTAs.
- Clean persistent `"Partner With Us"` primary CTA in the header (without overlapping page controls or carousels).

---

## Existing Strengths Worth Preserving

1. **Authentic Brand Identity:** The original `CARITAS — ENHANCING LIVES` wordmark with its yellow swoosh, deep navy (`#00386d`), and warm gold (`#ffc72c`) establishes strong visual recall and stands apart from generic light-blue healthcare clones.
2. **Substantive B2B Proof Points:** Real historical milestones (`2012–2025`), verified leadership team (`Mr. Ketan Patel`, `Ms. Avani Patel`, `Mr. Ramesh Patel`), regional market distribution (`74% LATAM`, `10% Africa`, `9% Asia`, `7% CIS`), and `6` manufacturing plant hubs across India.
3. **Comprehensive Therapeutic Breadth:** `17` distinct therapeutic segments spanning high-acuity hospital care (anaesthesiology, oncology, virology, haematology, immunology) and chronic therapy (cardiology, endocrinology, neurology, pulmonology).
4. **Commitment to Pharmacovigilance & CSR:** Dedicated patient-safety mindset and Caritas Healthcare Foundation community programs.
