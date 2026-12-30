# Caritas Healthcare — Website Analysis

**Website Checked:** [https://caritashealthcare.in/](https://caritashealthcare.in/)  
**Company:** Caritas Healthcare Pvt. Ltd. (Started in 2012, Ahmedabad, India)  
**Screens Checked:** Desktop (`1440×900`) and Mobile (`390×844`)  
**Goal:** Understand how the current website works, list its real problems in simple words, and plan a **complete website redesign** — not just a small color or font update.

---

## Quick Summary

Caritas Healthcare already has a strong real-world story, a memorable navy-and-gold look, and a wide medicine list (`17` medical areas and `198` listed products).

However, the current website feels dated, confusing to move around, and hard to use on phones. Worse, several broken links, form mistakes, mismatched numbers, and spelling errors inside medicine details hurt trust for international buyers, distributors, doctors, and healthcare teams.

Because these problems affect **how the site is organized, how products are found, how people contact the company, and how global reach is explained**, the website needs a **full redesign from the ground up**.

---

## What Already Works Well (Keep These)

Before changing anything, keep what makes Caritas recognizable and credible:

- **Brand identity:** The original **CARITAS — ENHANCING LIVES** logo and the deep navy (`#00386D`) + warm gold (`#FFC72C`) color scheme stand out from typical light-blue medical sites.
- **Strong real numbers:** Founded in `2012`, `20+` countries, `5` continents, `150+` professionals, `250+` product registrations, and `6` partner manufacturing plants in India.
- **Wide medicine range:** Covers `17` therapeutic areas — from everyday care (cardiology, dermatology, nutrition) to hospital and critical care (oncology, anaesthesiology, virology, haematology).
- **Important trust pages:** Dedicated content already exists for manufacturing, regulatory standards, patient safety, CSR (community work), and leadership.

---

## 1. Existing UI and UX Limitations

These are the visual and usability problems visitors run into right away:

- **Tap buttons are too small on phones:** The phone icon (`~21×21 px`) and menu button (`32×32 px`) are well below the comfortable finger-tap size (`44×44 px`).
- **Wide tables cut off on phones:** On `/products`, each product table is `603 px` wide inside a `390 px` phone screen. Visitors have to scroll sideways inside every table just to read the medical area and drug class.
- **Broken fonts and hidden errors:** Two custom font files (`GoogleSans.woff2` and `GoogleSans.woff`) fail to load on every page, and behind-the-scenes coding errors appear in the browser on every page load.

- **Unfinished template leftovers:**
  - The `/our-team` page literally displays **`"Heading - 27+ years of experience..."`** under Mr. Ketan Patel's name.
  - The `/privacy-policy` page has an empty **`"Last Updated:"`** line.
  - Hidden search-engine code on the homepage still points to an old WordPress logo path and a search URL (`/?s=...`) that does not exist.
- **Dead-end elements that look clickable:** The 8 white category cards in the homepage *"Our Products"* section cannot be clicked. The `"G 5 Ratings"` Google badge on the homepage cannot be clicked either, with no reviews shown.

---

## 2. Navigation and Information Architecture Issues

Visitors often end up on the wrong page, hit a dead link, or cannot tell where they are.

| Issue | What Happens Right Now | Why It Hurts Users |
| --- | --- | --- |
| **Hidden Patient Safety page** | `/patient-safety-and-pharmacovigilance` is **not** in the top menu or footer. Under `Core Products`, clicking `Pharmacovigilance` sends you to `/products` instead. Footer `Patient Safety` jumps to `/therapeutic-segments#patient-safety`. | Doctors, patients, and regulators struggle to find the official complaint and side-effect reporting form. |
| **Dead brochure link** | `Connect With Us → Product Brochures` links to `#` and does nothing. | Buyers looking for catalogs or company brochures hit a dead end. |
| **Broken "Home" breadcrumbs** | On inner pages (`/products`, `/about-us`, `/our-team`, `/history-and-milestone`, `/global-pharma-solution`, `/regulatory-excellence`, `/therapeutic-segments`, `/partnerships`), the `Home` link at the top of the page points to `#` instead of `/`. | Users clicking `Home` to go back stay stuck on the same page. |
| **Wrong breadcrumb labels** | `/products` displays `Home / Therapeutic Segments / Products / Pharmacovigilance` as plain text (not real links). `/csr` has no breadcrumb at all. | Visitors lose track of which section they are reading. |
| **Confusing page names & split links** | The page URL `/therapeutic-segments` has the title **`"Our Expertise"`** and does **not** actually list therapeutic segments or products. Meanwhile, the top menu `Our Expertise` sends items to separate pages, while the footer `PRODUCT INSIGHTS` links all point to `/therapeutic-segments`. | Same label leads to different places depending on whether you click the header or footer. |
| **Footer links that don't go anywhere helpful** | Footer `Global Presence` jumps back to the homepage (`/#globalpresence`) instead of `/global-pharma-solution`. Footer `FAX` reloads the current page. `"Full Disclaimer & Terms"` in the disclaimer paragraph is plain text, not a link. | People trying to view global details or legal pages are sent to the wrong spot or nowhere. |
| **Too-early mobile collapse** | On narrower laptops and tablets (around `870px–1024px`), the full menu already switches to the mobile phone icon layout. | Desktop and tablet users lose quick access to navigation links. |
| **Header clutter** | 6 dropdown menus plus a top news bar, language box, phone number, and floating `"Enquire Now"` tab all compete for attention. | First-time visitors have to scan too many places just to take one action. |

---

## 3. Content Hierarchy and Readability Problems

Even when content exists, it is often hard to scan, inconsistent, or carelessly proofread.

- **Headings break mid-word:** Text animations split headings into pieces that wrap awkwardly on screen (for example, `Our CSR Proje cts`, `CARI TAS`, `Our Prod ucts`, `Global Pre senc e`).
- **Yellow swoosh cuts across letters:** The curved yellow underline cuts right across the bottom edge of words like *Care*, *Products*, *Milestone*, and *Caritas*, making headlines look messy.
- **Repeated titles on the same screen:** On pages like `History and Milestone`, the top banner says `"History and Milestone"`, and right below it the main heading says `"History & Milestone"` again.
- **Faint body text and busy photo backgrounds:** Light gray text on white cards (for example on the timeline) is soft and harder to read. Yellow breadcrumb boxes and navy/white text placed directly over busy photos lower visual clarity.
- **Same numbers contradict each other across pages:**
  - The homepage says **`"Subsidiaries in 5 key international markets"`**, then immediately lists **9** countries underneath.
  - `/connect-us` lists **6** office locations.
  - `/history-and-milestone` only mentions **6** country milestones.
  - Marketing text promotes **`"250+ product registrations"`**, while `/products` shows **198** rows — with no simple note explaining the difference (for example, the same medicine registered in multiple countries).
- **Serious spelling and dosage typos on live pages:**
  - On `/products`:
    - `Amoxicillin & Clavulanate Potassium Tablets` lists **`500 g + 125 mg`** instead of **`500 mg + 125 mg`** (a 1,000× dosage typo).
    - `Angiotension II Receptor Blocker (ARB)` instead of **`Angiotensin`** (repeated across multiple Cardiology rows).
    - `Ticagrelol` instead of **`Ticagrelor`**.
    - `Sulbutamol` instead of **`Salbutamol`**.
  - On `/connect-us` office addresses:
    - `"lscon-Ambli Road"` (starts with lowercase `L` instead of `I`).
    - `"Caritas Pharma, S.A. DR C.V.AV."`
    - `"20 Coller Quay"` (should be `Collyer Quay`).
    - `"Santo Domingo Oesta Rep. dom"` (should be `Oeste`).
- **Empty or uninformative pages:**
  - `/media` shows a photo grid with **no captions, dates, event names, or press notes**.
  - `/career-with-us` shows **zero open jobs** — only a general CV upload form.
  - `/partnerships` tries to serve distributors, large buyers, doctors, and investors all on one long page without clear quick paths.

---

## 4. Opportunities to Improve User Engagement

Right now, the site mostly talks *at* visitors instead of helping them take the next step.

- **Fix the broken Business Inquiry Form (`/connect-us`):**
  - The `Country` dropdown only lists **USA, Canada, and India** — locking out buyers from Caritas's actual main markets in Latin America, Africa, Asia, and CIS!
  - It asks business buyers for **`Date of Birth`**, **`Full Legal Name *`**, and **`Full Address *`**.
  - It **forces** everyone to upload a PDF/DOC file just to send a simple question.
  - The `Sub-Categories *` section looks like an empty blank gap until you click a radio button first.
  - **Better approach:** A short, friendly inquiry form with **all global countries**, an inquiry topic selector (Distributor, Hospital/Tender Buyer, Regulatory, Medical, Careers, General), and an **optional** file upload.
- **Make homepage cards and trust badges interactive:**
  - Let visitors click the 8 therapeutic category cards on the homepage to jump straight to those filtered medicines.
  - Link the Google rating badge to real verified reviews (or replace it with real verified trust facts like awards, export recognition, or partner facts).
- **Add real downloadable resources:**
  - Make `Product Brochures` actually work — let visitors download a company profile PDF, product list PDF/Excel file, or therapeutic brochure (after verifying final files with the Caritas team).
- **Create clear paths for each type of visitor:**
  - Give quick, separate calls to action for **Distributors**, **Hospitals & Tender Buyers**, **Doctors & Healthcare Teams**, and **Investors/Partners**.
- **Improve News, Events, Media, and Blog:**
  - Replace the cramped scrolling top ticker with a calm, clean Featured Updates section.
  - Add captions, dates, event names, and country tags to `/media` photos so trade-show visitors see real activity.
  - Keep filter tabs clean across News and Blog, and make sure articles link to related products or partnership forms.
- **Offer easy follow-up options:**
  - Add clear regional email addresses/phone options (and a simple WhatsApp or live-chat button *only if* a Caritas team monitors it).
  - Offer a simple newsletter or product-update signup for distributors and partners.
- **Keep Patient Safety visible and calm:**
  - Place a clear **Patient Safety / Report an Issue** link in both the footer and the Regulatory/Products area so it never feels hidden, while keeping business buttons focused on partnerships.

---

## 5. Areas to Communicate Global Presence More Effectively

Caritas's international footprint is one of its biggest strengths — yet today it feels confusing and incomplete.

- **Clear up the country numbers once and for all:** Right now visitors see `5`, `6`, and `9` countries depending on which page they open. A redesign should clearly group them into:
  1. **Headquarters** (`India`)
  2. **Official subsidiary offices** (with exact verified count, city, address, phone, and email)
  3. **Warehouses** (currently listed as Mexico — 2, Ecuador — 2, India — 2)
  4. **Active export / distribution markets & expansion markets**
- **Replace the flat static world map with an interactive map:**
  - Today's map is just a flat picture showing extra pins (such as Chile, Cuba, Colombia, Trinidad & Tobago, Ivory Coast, Ghana, Iraq, Uzbekistan, Tajikistan, Kyrgyzstan, Dubai, Nepal, Bhutan, and Sri Lanka) with **no click or hover information**.
  - A redesigned **interactive map** should let visitors click a region or country to see:
    - Market share (`74% LATAM`, `10% Africa`, `9% Asia`, `7% CIS`)
    - Local offices and warehouse cities
    - Available contact person or inquiry button for that region
- **Complete missing office and timeline details:**
  - Add office contact info for `Guatemala`, `Kenya`, `Uganda`, and `Tanzania` (or clearly mark them as distribution markets rather than staffed offices), and fill in the missing phone/email for the `Philippines` office.
  - Update `/history-and-milestone` so every real subsidiary launch is shown — not just 6 of the 9 listed countries.
- **Fix address typos and connect global links:**
  - Proofread every street name, company name, and email/phone link.
  - Point footer `Global Presence` to the full `/global-pharma-solution` page instead of jumping back to the homepage.
- **Offer real language support (especially Spanish):**
  - Because `74%` of Caritas's regional share is in **Latin America (LATAM)**, relying on a buggy Google Translate dropdown hurts credibility. Even if full translation happens in phase two, the site should prepare for clean, human-checked English and Spanish pages.

---

## 6. Opportunities to Improve the Pharmaceutical Product Discovery Experience

For a pharmaceutical company, the **Products** page is the most important working tool on the entire website. Today it is just a very long wall of `17` separate tables (`198` rows total).

### What Is Wrong Right Now
- **No search box:** You cannot type a medicine name like `"Meropenem"` or `"Amlodipine"` to find it quickly.
- **No real filtering:** The `"Select Therapeutic Area"` dropdown only jumps down the page — it does not filter rows. Its floating label also overlaps the border, shows double arrows, and puts `Haematology` at the bottom instead of alphabetical order.
- **No dosage-form or drug-class filter:** Buyers looking only for *Injectables* or *Tablets* have to scroll through everything manually.
- **No product detail view:** There are no individual product pages or pop-up panels showing full verified details (pack size, storage, shelf life, dossier type like CTD/ACTD, or country registration status).
- **No inquiry button per medicine:** Importers have to copy a medicine name by hand, go to `/connect-us`, and paste it into a broken form.
- **No downloadable list:** No PDF or spreadsheet export exists for procurement teams building tender shortlists.
- **Terrible on phones:** Tables overflow sideways (`603 px` wide inside `390 px` screens), hiding the right half of every row.
- **Clinical typos hurt trust:** Errors like `500 g + 125 mg`, `Angiotension`, `Ticagrelol`, and `Sulbutamol` must be reviewed by a pharmacist or regulatory specialist immediately.

### How Product Discovery Should Work After the Redesign
- **Instant search bar:** Search by generic medicine name, dosage strength, dosage form, medical area, or drug class — with results updating right away.
- **Clean multi-filter controls:** Filter by **Therapeutic Area** (`17` areas), **Dosage Form** (Tablets, Capsules, Injectables, Liquids, Sachets, Ointments, etc.), and **Pharmacological Class** at the same time — with a clear **"Reset filters"** button and live match count.
- **Easy view switch & mobile-first cards:** Let desktop buyers toggle between a clean scannable **Table View** and **Card View**, and automatically show stacked **Cards** on phones so zero sideways scrolling is needed.
- **Product detail panel / page:** Clicking any product opens a clean details view with verified fields only (and clear notes where details vary by country).
- **One-click `"Request Dossier / Inquiry"` button:** Sends the visitor straight to the inquiry form with that exact medicine name already filled in.
- **Clear count note:** Briefly explain the difference between **listed core formulations (`198`)** and **global product registrations (`250+`)**.
- **Downloadable product catalog:** Provide an up-to-date, proofread PDF/brochure download once approved by Caritas.
- **Medical proofreading pass:** Have Caritas's regulatory/medical team check **every single row** before publishing so zero strength or spelling errors remain.

---

## Simple Redesign Plan (Recommended Order)

### Priority 1 — Fix First (Trust & Basic Usability)
1. **Rebuild navigation & site map:** Clean single-row top menu, working breadcrumbs (`Home` → `/`), dedicated Patient Safety menu/footer path, clear page names (`Our Expertise` vs `Therapeutic Segments` vs `Products`), and solid non-transparent mobile drawer.
2. **Rebuild the Business Inquiry Form:** Include all global countries, remove Date of Birth, make file upload optional, add clear inquiry categories, and route by region.
3. **Audit & fix medical/company facts:** Correct `500 g + 125 mg` and all drug spelling errors; verify the real `5 vs 6 vs 9` country list; fix office address typos; remove `"Heading - "` and empty `"Last Updated:"` placeholders; confirm the missing **Ointment** capacity figure.
4. **Rebuild Product Discovery:** Add live search, multi-filters, mobile cards, detail panel, and per-product `"Request Dossier / Inquiry"` button.

### Priority 2 — Upgrade Visuals, Reading & Global Story
5. **Clean modern design system:** Keep Caritas's navy & gold brand identity, drop broken fonts and overlapping yellow swooshes, strengthen body text contrast, fix heading wrapping, remove overlapping floating buttons, and ensure big (`44×44 px+`) tap targets.
6. **Interactive Global Presence map:** Highlight `74% LATAM`, `10% Africa`, `9% Asia`, `7% CIS`, clickable regions/hubs, warehouse locations, and regional contact links.
7. **Working brochures & better content pages:** Replace dead `#` brochure link with real downloads, add captions/dates to `/media`, make homepage product cards clickable, and organize `/partnerships` with clear paths for each buyer type.

### Priority 3 — Growth & Future Polish
8. **Proper Spanish language version:** Replace the buggy Google Translate box with professionally reviewed Spanish pages for LATAM buyers.
9. **Active Careers & Resource Hub:** Show real open roles (when available), downloadable regulatory/company factsheets, and optional newsletter signup for distributors.

---

## Pages Reviewed on `caritashealthcare.in`

All pages below loaded properly (no 404 errors), but several had UX, layout, or content issues:

| Page URL | Short Review Note |
| --- | --- |
| `/` (Home) | Strong brand colors and facts, but overlapping buttons, `0Million` flash, missing Ointment figure, blank 3rd slide, non-clickable product cards, `5` vs `9` country mismatch. |
| `/about-us` | Good core story, vision, mission, and links; decorative headings and broken `Home` breadcrumb. |
| `/our-team` | Clear leadership profiles, but shows leftover `"Heading - "` placeholder text on founder bio. |
| `/history-and-milestone` | Clean timeline (`2012–2025`), but repeats page heading and misses several listed countries. |
| `/csr` | Strong community initiatives and video, but lacks breadcrumb and headings break mid-word. |
| `/products` | Most important tool, yet weakest UX: 17 raw tables, no search/filters, sideways scroll on phones, typos (`500 g`, `Angiotension`, `Ticagrelol`, `Sulbutamol`). |
| `/patient-safety-and-pharmacovigilance` | Thorough 6-step reporting form, but hidden from top menu and footer. |
| `/global-pharma-solution` | Strong regional share data (`74% / 10% / 9% / 7%`) and hub-and-spoke story; should link cleanly from footer and interactive map. |
| `/regulatory-excellence` | Useful compliance cards and FAQs; design feels busy and claims should stay clearly tied to verified proof. |
| `/therapeutic-segments` | Page title says `"Our Expertise"` and contains **no** list of therapeutic segments or products. |
| `/partnerships` | Good audience intent (distributors, large buyers, doctors, investors), but crowded on one page. |
| `/career-with-us` | Lists zero active jobs; offers general CV form only. |
| `/faqs` | Clear 8-question accordion; easy to expand by topic (distributors, regulatory, products). |
| `/connect-us` | Inquiry form is broken for global B2B buyers (only USA/Canada/India, asks DOB, mandatory file upload); office addresses contain typos. |
| `/news` & article pages | Useful event updates with filter tabs; should replace the cramped top scrolling ticker. |
| `/media` | Uncaptioned photo gallery; top news bar breaks and pushes language box to the left. |
| `/blog` | Helpful articles with category filters; good base to keep and visually clean up. |
| `/terms-and-condition`, `/privacy-policy`, `/disclaimer` | Present and readable, but Privacy Policy leaves `"Last Updated:"` blank. |

---

*Note: Any missing figures (such as the Ointment annual capacity, exact subsidiary vs. distributor country status, Philippines office contact details, and corrected medicine strengths/names) must be confirmed directly with the Caritas Healthcare team before publishing the redesigned website.*
