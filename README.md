# RGSoIPL Website

Website for the Rajiv Gandhi School of Intellectual Property Law (RGSoIPL), IIT Kharagpur.

## Stack

- Vanilla JavaScript (ES modules)
- Vite (multi-page static build)
- Tailwind CSS v4
- Self-hosted Source Serif 4 and Source Sans 3 fonts

## Commands

```bash
npm install
npm run dev       # Generate pages and start Vite dev server
npm run build     # Validate data, generate pages, and build dist/
npm run preview   # Preview built dist/ output
```

## Structure

- `src/data/` — JSON data for school details, faculty, announcements, events, recruiters, and batch cohorts
- `src/templates/` — HTML page templates
- `src/components/` — Reusable UI components
- `src/scripts/` — Client-side scripts
- `scripts/` — Data validation (`validate-data.js`) and static page generation (`build-pages.js`)
- `public/` — Static assets (images, favicon, `robots.txt`)
