# RGSoIPL website: build plan

Draft v1, 3 December 2026. Sources: the site-logic sketch, the existing single-page build (`index.html`), the 2025–28 web brochure and the IIT Kharagpur Main Building illustration.

## 1. Goal and scope

A website for the Rajiv Gandhi School of Intellectual Property Law (RGSoIPL), IIT Kharagpur, that the School could adopt officially. It has a stable school site, plus a section for each batch with statistics, achievements and student profiles.

| Release | Contents |
|---|---|
| **v1 (first half)** | School pages, Batch 2025–28 (current 2nd year): overview and stats, student grid, student profiles, policy pages |
| **v1.1 (second half)** | Batch 2026–29 (current 1st year), using the same templates |
| **v2 (later)** | Neon or Supabase, admin editing, announcements without a redeploy |

**Not in v1:** logins, student self-editing, forms that store data, a database.

**Audiences, in priority order:** recruiters, prospective applicants, the School and its faculty, current students and alumni.

## 2. Stack

| Need | Choice | Note |
|---|---|---|
| Language | Vanilla JavaScript (ES modules) | No TypeScript, no React |
| Build | Vite, multi-page, static output | Needs Node at build time only |
| Styling | Tailwind CSS v4, compiled | Not the browser CDN script |
| Animation | `motion` package | **Framer Motion's React components don't work without React.** `motion` is the same project and offers `animate`, `scroll` and `inView` for plain JS |
| Templating | A small Node script that generates pages from data | Every student gets a real HTML page and URL |
| Charts | Hand-written HTML/SVG | No chart library; each chart has a text table equivalent |
| Fonts | Source Serif 4 + Source Sans 3, self-hosted | Already used in the old build |
| Hosting | Static host for preview; IIT KGP server for production | Confirm with the institute's computer centre |

Pin exact dependency versions and commit the lockfile. Use relative-safe paths (Vite `base`), because the final site may live in a subfolder.

## 3. Site map

```
/                                   School landing page
/about/                             IIT Kharagpur, RGSoIPL, rankings, Dean's message
/programme/                         LL.B. structure, six semesters, learning approach
/faculty/                           Faculty directory, distinguished faculty
/life/                              Societies, clinics, conferences, lectures, campus
/placements/                        Industry connect, internship exposure, contacts
/announcements/                     Current, upcoming, archive
/batches/                           All batches
/batches/2025-28/                   Batch overview: stats, achievements, publications
/batches/2025-28/students/          3×3 student grid
/batches/2025-28/students/<slug>/   Student profile
/batches/2026-29/                   v1.1
/contact/
/privacy/  /accessibility/  /terms/  /sitemap/  404
```

Primary navigation: About · Programme · Faculty · Batches · Life · Placements · Contact.

The brochure's programme list covers the LL.B. only. IIT Kharagpur's [LLB/LLM page](https://www.iitkgp.ac.in/llb-llm) also lists an LL.M. and a doctoral programme. Ask the School whether the site should cover all three; a school website normally would.

## 4. Page specifications

### 4.1 Landing page
Mostly static, as in the sketch. Only announcements change often.

1. Header with School name, IIT Kharagpur identity and navigation
2. Hero: School name, one factual line, Main Building art, links to Programme and Batches
3. Announcements: up to 4 current or upcoming items, driven by data
4. About RGSoIPL, with key facts (established 2006)
5. Rankings, each with ranking body, category and year
6. Programme summary
7. Message from the Dean (excerpt, linking to the full text)
8. Faculty preview
9. Batches: one card per batch in its colour
10. Recruiters (only the verified list, see §8)
11. Footer: address, phone, official emails, policies, "last updated" date

### 4.2 Batch overview
- Batch header in the batch colour, faculty advisor and her message
- Headline figures: students, academic background, prior experience
- Charts: academic background, areas of interest, legal exposure, experience by sector and years, skills
- Achievements: filter by moot, essay and research, fellowship, leadership, other
- Publications: grouped by type, with "accepted" clearly marked
- Where the batch has interned
- Batch events and campus photos
- "See all students" button and CV request or link (see §7)

Every statistic carries its base and date, for example "38 of 39 students, as of [date]".

### 4.3 Student grid
- 3×3 on desktop (9 per page), 2 columns on tablet, 1 on phone
- 39 students gives 5 pages: 9, 9, 9, 9, 3
- Tile: photo, name, major title (prior degree), up to 3 skills, LinkedIn icon, "View profile"
- 32 of the 39 cards in the old build have a LinkedIn link. For the other 7, omit the icon; don't show a dead one
- Search by name, skill or organisation; filter by area of interest; filters run across all 39, then paginate
- Page and filters kept in the URL (`?page=2&area=patent-law`) so views can be shared and Back works
- Order: alphabetical by displayed name (the old build has Hemanth Pachimadla out of order)

### 4.4 Student profile
Photo, name, degree, LinkedIn · prior experience · technical and legal internships · skills · areas of interest · achievements and publications (pulled automatically by student ID) · credentials such as Registered Patent Agent · previous/next and "back to grid". Sections with no data are hidden.

## 5. Content and data model

Content lives in `src/data/` as JSON. HTML templates hold no student facts.

```js
// batches/2025-28/students.json (one record)
{
  "id": "2025-example-name",
  "slug": "example-name",
  "name": "Example Name",
  "photo": "example-name.webp",
  "degree": "B.Tech …, Institute",
  "background": "engineering",          // engineering | science
  "linkedin": null,
  "credentials": [],
  "priorExperience": [{ "role": "", "org": "", "months": 0, "sector": "" }],
  "internships": [{ "org": "", "detail": "", "type": "legal" }],
  "legalExposure": null,                // primary category used in the chart
  "skills": [],
  "interests": [],
  "consent": { "publish": false, "photo": false, "date": null }
}
```

Other files: `achievements.json` and `publications.json` (each referencing student IDs), `faculty.json`, `announcements.json` (`title`, `body`, `link`, `startDate`, `endDate`), `recruiters.json`, `events.json`, `site.json`.

Rules:
- **Statistics are calculated at build time** from student records. I recounted eight areas of interest in the old build and they match its published figures, so this is achievable.
- A record without `consent.publish: true` is not built. Build previews with a `PREVIEW` flag that is never used for production.
- The build fails on a missing alt text, unknown student ID, duplicate slug or broken internal link.
- Announcement and event status ("upcoming", "past") is derived from dates, never typed. Because the site is static, also check dates in the browser or rebuild daily.
- All data access goes through `src/lib/data.js`. In v2 only this layer changes to read from Neon or Supabase.

## 6. Design direction

**Idea: an institutional register.** It should read like a well-edited law school publication: serif headings, ruled divisions, aligned figures, real photographs.

### Colour
| Token | Value | Use |
|---|---|---|
| `ink` | `#1C2426` | Body text |
| `paper` | `#F6F3EC` | Page background |
| `surface` | `#FFFFFF` | Panels |
| `school` | `#1B4A4E` | School identity, links (from the old build) |
| `muted` | `#5A6466` | Secondary text |
| `batch-2025` | `#8E2F25` | Batch 2025–28 (maroon, from the brochure) |
| `batch-2026` | `#34427A` | Batch 2026–29 (indigo) |
| `batch-2027` | `#2F5D3A` | Next intake (green) |

All of these pass 4.5:1 as text on both `paper` and white. Colour follows the **admission batch**, not "1st year" or "2nd year", so a batch keeps its colour as it progresses. Always show the batch label too; colour never carries meaning alone. Set it with one attribute, `data-batch="2025"`, which sets `--batch`.

### Type and layout
- Source Serif 4 for headings, Source Sans 3 for text and data; tabular numerals in stats
- Body 17px, line length 65–75 characters
- 12-column grid, maximum width about 1200px, 8px spacing scale
- Left-aligned text; 2–4px corner radius; thin rules in place of shadows

### Avoiding the generic template look
| Don't | Do |
|---|---|
| Purple/blue gradients, glass effects, glowing blobs | Flat colour from the palette above |
| Emoji or generic icon rows | Icons only where they act (LinkedIn, search, menu) |
| Three identical feature cards repeated down the page | Layout chosen by content: tables for courses, a timeline for events |
| "Empowering tomorrow's legal minds" | Facts: dates, counts, names |
| Count-up numbers, everything fading in | A few deliberate transitions |
| Stock or AI-generated people | Real, consented photographs |
| Logo wall of unverified firms | A verified, dated list |

### Motion
Allowed: menu open and close, filter and page transitions (about 200ms), chart bars drawing once, a restrained hero reveal. Respect `prefers-reduced-motion`. Content must be fully visible if JavaScript fails.

### Hero art
The Main Building illustration suits the grey and teal direction. The supplied file is 585×1280 portrait: usable on phones, too narrow for a desktop hero. Needed: a high-resolution landscape version, and confirmation of who made it and whether the source photo may be used. It shows the IIT Kharagpur Main Building, so pair it with the School building photograph so visitors can tell the two apart.

## 7. Compliance

This is a working checklist, not legal advice. The School or the institute's legal office should sign off.

### Accessibility
- Target **WCAG 2.1 AA** at minimum (2.2 AA where practical).
- [GIGW 3.0](https://guidelines.india.gov.in/scope-and-objective/) is written for Indian government websites and apps and builds on WCAG 2.1 and the Rights of Persons with Disabilities Act, 2016. The page I checked doesn't mention academic institutions. Ask the institute whether it applies; building towards it is the safer choice.
- Fix from the old build: no `<main>` landmark, no skip link found.
- Keyboard operation, visible focus, correct heading order, descriptive alt text (empty alt only for decoration), 200% zoom, captions on any video, accessible PDFs.
- Check whether Hindi or bilingual content is required.

### Personal data (Digital Personal Data Protection Act, 2023 and Rules, 2025)
The main duties, including notice, consent, security and rights, are reported to start around **13 May 2027**. A proposal to shorten the period was floated in January 2026; check the current Gazette position ([timeline summary](https://www.mirvolegal.com/insights/dpdp-rules-2025-compliance-timeline/)). Build to that standard now.

- Written consent per student, covering profile, photo, LinkedIn and CV separately; withdrawal removes the page
- Group and event photos: consent or an agreed institute policy; extra care with any children, for example at legal-aid camps
- No personal phone numbers, personal emails, birth dates or addresses
- **CV folder:** both builds link to a shared Google Drive folder. CVs usually carry contact details. Prefer "request CVs from the Placement Cell", or use redacted, consented CVs in an institute-controlled location
- Privacy notice naming a contact for correction and removal
- No analytics or third-party trackers in v1. Self-host fonts and scripts
- Don't commit student data or photos to a public repository

### Institutional approval
- Written permission to use the IIT Kharagpur emblem and name, and the official asset files. The [institute disclaimer](https://www.iitkgp.ac.in/legal-disclaimer) reserves copyright and doesn't set out logo rules
- Until approved, mark previews "Draft, not an official website" and block search indexing
- Approval from the Dean for messages, faculty listing and rankings
- Domain and hosting through the institute

### Content, IP and claims
- Credit every photograph. The brochure credits one to Biswarup Ganguly, CC BY 3.0, via Wikimedia Commons; keep that credit wherever the image appears
- Recruiter logos are third-party trade marks. Use only with a verified relationship and School approval; a text list is the safe default
- "Where our students go" must reflect actual placements, with years. Separate internships, placements and invited recruiters
- Rankings: state body, category and year, with a link to the source
- Ask the School what the Bar Council of India and UGC require a law programme website to disclose (approval status, fees, admissions, anti-ragging, grievance redressal), and where the institute already publishes it

### Security
HTTPS, a Content Security Policy, `rel="noopener noreferrer"` on external links, escaped output in the page generator, no secrets in front-end code. For v2: row-level security, server-side authorisation, audit log.

## 8. Content to verify before publishing

The two supplied files disagree or may be out of date.

| Item | Issue | Owner |
|---|---|---|
| Abhishek Sindhu | Old build: District Court, Gurugram, Adv. Vinod Kataria. Brochure: Chamber of Sr. Adv. "Vinood" Kataria. Skills lists differ too | Student |
| Shaleen Singh | "High Court of Kerala" vs "Ernakulam HC"; NGO name spelled two ways | Student |
| Vaishali Singh | "Open IIT Badminton Tournament" vs "Badminton & Volleyball, Open IIT Freshers"; firm spelled "Saikrishna" and "Sai Krishna" | Student |
| Inter-IIT 14.0 Gold | "Student Academic Conference" in both files, but the brochure also calls it "Tech Meet" | Student |
| 7th Research Colloquium (24–26 Oct 2025) | In the brochure, missing from the old build | School |
| Srinjoy Nag Chowdhury | Brochure says 11 papers; the old build's publication list shows fewer (Deferred Prosecution Agreements and AI patentability titles are missing) | Student |
| School LinkedIn | `linkedin.com/school/rgsoipl` vs `linkedin.com/rgsoipl`; the first has the standard school-page form | School |
| Recruiter list | The old build shows many logos and the brochure a text list; neither gives years | Placement Cell |
| 4th National Conference (3–4 Oct 2026) | Still marked "upcoming"; the date has passed | Pro Bono Club |
| NIRF | Files cite 2025 (Law #6). I couldn't confirm a 2026 law rank; check nirfindia.org | School |
| QS figures | "251–300", "Top 5 in India", "#205" need checking against QS | School |
| Faculty | 19 listed; confirm names, designations and roles | School |
| IIT KGP figures | 19 departments, 13 schools, 25+ R&D units | School |
| Programme name | "LL.B. (IP Hons.)" and "LL.B. (Hons.) in Intellectual Property Law" both used; pick the official form | School |
| Course titles | "Alternate Dispute Resolution(s)" differs | School |

## 9. Project structure

```
rgsoipl-site/
├─ plan.md
├─ package.json
├─ vite.config.js
├─ scripts/          build-pages.js · validate-data.js · extract-legacy.js
├─ src/
│  ├─ data/          site, faculty, announcements, events, recruiters
│  │  └─ batches/2025-28/   batch · students · achievements · publications
│  ├─ templates/     layout · landing · batch · student-grid · profile
│  ├─ components/    header · footer · student-tile · chart · filter-bar
│  ├─ lib/           data.js · stats.js · filters.js · motion.js
│  └─ styles/        main.css (Tailwind theme and tokens)
└─ public/           images · fonts · favicon · robots.txt
```

Migration: the old `index.html` is about 2.4 MB with images embedded as base64. `extract-legacy.js` pulls the 39 student cards into JSON and the images into files; then proofread against the brochure.

## 10. Quality targets

| Measure | Target |
|---|---|
| Lighthouse (mobile) | Performance ≥ 90, Accessibility ≥ 95, Best practices ≥ 95, SEO ≥ 95 |
| Largest Contentful Paint | Under 2.5 s on a mid-range phone |
| JavaScript per page | Under 70 KB gzipped |
| Images | WebP or AVIF, responsive sizes, lazy below the fold; student photos 4:5, about 60 KB |
| Widths | 360, 768, 1024, 1440 px |
| Browsers | Current Chrome, Edge, Firefox, Safari |

Also: unique titles and descriptions, sitemap, structured data for the organisation, print styles for profiles. Automated checks (axe, link check) plus a manual keyboard and screen-reader pass.

## 11. Milestones

| # | Milestone | Done when |
|---|---|---|
| 0 | Approvals and inputs | Consent form sent, assets and §8 answers requested |
| 1 | Setup and data | Vite and Tailwind running; legacy data extracted and validated |
| 2 | Design system | Tokens, type, header, footer, tile, chart approved on one sample page |
| 3 | School pages | Landing and school pages complete with real content |
| 4 | Batch 2025–28 | Overview, grid and 39 profile templates working |
| 5 | Policies and QA | §7 and §10 checks pass |
| 6 | Review and launch | Faculty sign-off, students confirm profiles, deploy |
| 7 | v1.1 | Batch 2026–29 added by data and colour only |

Milestones 1–2 can proceed while approvals are pending.

## 12. Maintenance

Name a faculty owner and a student maintainer. Each batch gets a handover note covering how to add an announcement, a student and a batch. Review rankings and faculty each term, and remove or archive data according to the consent terms.

## 13. Open questions

1. Is this commissioned by the School, or a proposal to it? Who signs off? after we build this the idea will be proposed
2. Cover LL.M. and doctoral programmes in v1? no but can be mentioned in the main page like what all it offers etc
3. Can the institute host it, and under which address? right now in dev stage once the working site is shown we might move forward
4. Public student profiles for everyone, or opt-in only? (This plan assumes opt-in.) for all
5. Public CV downloads, or request through the Placement Cell? (This plan recommends request.) that will come on a later stage to download the cv and all
6. Is there a high-resolution original of the building illustration, and who owns it? on 
7. Are the batch colours acceptable to the School and the batches? use dark blue for 1st dark green for 2nd and maroon for 3rd year 