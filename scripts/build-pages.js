import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import {
  getSiteConfig,
  getFaculty,
  getAnnouncements,
  getEvents,
  getRecruiters,
  getBatchMeta,
  getBatchStudents,
  getBatchAchievements,
  getBatchPublications,
} from '../src/lib/data.js';
import { computeBatchStats } from '../src/lib/stats.js';
import { renderLayout } from '../src/templates/layout.js';
import { renderLandingPage } from '../src/templates/landing.js';
import { renderBatchOverviewPage } from '../src/templates/batch.js';
import { renderStudentGridPage } from '../src/templates/student-grid.js';
import { renderStudentProfilePage } from '../src/templates/profile.js';
import {
  renderAboutPage,
  renderProgrammePage,
  renderFacultyPage,
  renderLifePage,
  renderPlacementsPage,
  renderAnnouncementsPage,
  renderBatchesIndexPage,
  renderBatch2026Page,
  renderContactPage,
  renderPolicyPage,
  renderSitemapPage,
  render404Page,
} from '../src/templates/school-pages.js';

const ROOT = process.cwd();
const isPreview = process.env.PREVIEW === '1' || process.env.PREVIEW === 'true';

function writePage(routePath, html) {
  const clean = routePath.replace(/^\/+|\/+$/g, '');
  const outFile =
    routePath === '/404.html'
      ? resolve(ROOT, '404.html')
      : clean
      ? resolve(ROOT, clean, 'index.html')
      : resolve(ROOT, 'index.html');
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, html, 'utf8');
}

function ensureStudentPortraitSvg(student, batchColour = '#245233') {
  if (!student.photo.endsWith('.svg')) return;
  const outPath = resolve(ROOT, 'public/images/students', student.photo);
  if (existsSync(outPath)) return;
  mkdirSync(dirname(outPath), { recursive: true });

  const parts = student.name.trim().split(/\s+/);
  const initials =
    parts.length >= 2
      ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
      : parts[0].slice(0, 2).toUpperCase();

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 400" width="320" height="400" role="img" aria-label="${student.name}">
  <rect width="320" height="400" fill="#F6F3EC"/>
  <rect x="16" y="16" width="288" height="368" fill="#FFFFFF" stroke="#D6D0C4" stroke-width="1.5"/>
  <circle cx="160" cy="155" r="54" fill="${batchColour}" opacity="0.12" stroke="${batchColour}" stroke-width="1.5"/>
  <text x="160" y="170" text-anchor="middle" font-family="Georgia, serif" font-size="36" font-weight="600" fill="${batchColour}">${initials}</text>
  <line x1="80" y1="248" x2="240" y2="248" stroke="#D6D0C4" stroke-width="1"/>
  <text x="160" y="278" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#5A6466">Batch 2025–28</text>
  <text x="160" y="298" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5A6466">Consented photo pending</text>
</svg>
`;
  writeFileSync(outPath, svg, 'utf8');
}

const site = getSiteConfig();
const faculty = getFaculty();
const announcements = getAnnouncements();
const events = getEvents();
const recruiters = getRecruiters();

const batchId = '2025-28';
const batch = getBatchMeta(batchId);
const students = getBatchStudents(batchId, { includeUnpublished: isPreview });
const achievements = getBatchAchievements(batchId);
const publications = getBatchPublications(batchId);
const stats = computeBatchStats(students, batch.dataAsOf);

for (const s of students) {
  ensureStudentPortraitSvg(s);
}

const generatedUrls = [];
const register = (path, html) => {
  writePage(path, html);
  if (path !== '/404.html') generatedUrls.push(path);
};

// 1. Landing page
register(
  '/',
  renderLayout({
    site,
    currentPath: '/',
    title: `${site.school.name}, ${site.school.instituteShort}`,
    description: site.school.tagline,
    bodyHtml: renderLandingPage({
      site,
      announcements,
      faculty,
      recruiters,
      currentPath: '/',
    }),
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'EducationalOrganization',
      name: site.school.name,
      parentOrganization: {
        '@type': 'CollegeOrUniversity',
        name: site.school.institute,
      },
      foundingDate: String(site.school.established),
      email: site.contact.officeEmail,
      telephone: site.contact.phone,
    },
  })
);

// 2. School pages
register(
  '/about/',
  renderLayout({
    site,
    currentPath: '/about/',
    title: 'About RGSoIPL',
    description: 'History, institutional context at IIT Kharagpur, rankings, and Dean message.',
    bodyHtml: renderAboutPage({ site, currentPath: '/about/' }),
  })
);

register(
  '/programme/',
  renderLayout({
    site,
    currentPath: '/programme/',
    title: 'LL.B. (Hons.) in Intellectual Property Law',
    description: 'Six-semester LL.B. curriculum, learning approach, and postgraduate programmes at RGSoIPL.',
    bodyHtml: renderProgrammePage({ site }),
  })
);

register(
  '/faculty/',
  renderLayout({
    site,
    currentPath: '/faculty/',
    title: 'Faculty Directory',
    description: 'Core and distinguished visiting faculty at RGSoIPL, IIT Kharagpur.',
    bodyHtml: renderFacultyPage({ faculty, currentPath: '/faculty/' }),
  })
);

register(
  '/life/',
  renderLayout({
    site,
    currentPath: '/life/',
    title: 'Campus Life, Clinics & Conferences',
    description: 'Student societies, legal-aid clinics, conferences, and campus life at RGSoIPL.',
    bodyHtml: renderLifePage({ events }),
  })
);

register(
  '/placements/',
  renderLayout({
    site,
    currentPath: '/placements/',
    title: 'Placements & Industry Connect',
    description: 'Recruitment coordination, internship exposure, and participating organisations.',
    bodyHtml: renderPlacementsPage({ site, recruiters, currentPath: '/placements/' }),
  })
);

register(
  '/announcements/',
  renderLayout({
    site,
    currentPath: '/announcements/',
    title: 'Announcements & Archive',
    description: 'Current, upcoming, and archived notices from RGSoIPL.',
    bodyHtml: renderAnnouncementsPage({ announcements, currentPath: '/announcements/' }),
    extraScripts: ['/src/scripts/announcements.js'],
  })
);

register(
  '/batches/',
  renderLayout({
    site,
    currentPath: '/batches/',
    title: 'Student Batches',
    description: 'Student cohorts at RGSoIPL, IIT Kharagpur.',
    bodyHtml: renderBatchesIndexPage({ site, currentPath: '/batches/' }),
  })
);

register(
  '/batches/2026-29/',
  renderLayout({
    site,
    currentPath: '/batches/2026-29/',
    title: 'Batch 2026–29 (1st Year)',
    description: 'Incoming cohort placeholder (v1.1).',
    batchYear: '2026',
    bodyHtml: renderBatch2026Page({ currentPath: '/batches/2026-29/' }),
  })
);

// 3. Batch 2025-28 Overview
register(
  '/batches/2025-28/',
  renderLayout({
    site,
    currentPath: '/batches/2025-28/',
    title: 'Batch 2025–28 Overview',
    description: `Statistics, achievements, publications, and internship exposure for RGSoIPL Batch 2025–28 (${students.length} students).`,
    batchYear: '2025',
    bodyHtml: renderBatchOverviewPage({
      batch,
      stats,
      achievements,
      publications,
      events,
      students,
      currentPath: '/batches/2025-28/',
    }),
    extraScripts: ['/src/scripts/batch-overview.js'],
  })
);

// 4. Student Grid
register(
  '/batches/2025-28/students/',
  renderLayout({
    site,
    currentPath: '/batches/2025-28/students/',
    title: 'Batch 2025–28 Students',
    description: `Searchable directory of ${students.length} students in RGSoIPL Batch 2025–28.`,
    batchYear: '2025',
    bodyHtml: renderStudentGridPage({
      batch,
      students,
      stats,
      currentPath: '/batches/2025-28/students/',
    }),
    extraScripts: ['/src/scripts/student-grid.js'],
  })
);

// 5. Individual Student Profiles (39 HTML pages)
students.forEach((student, idx) => {
  const path = `/batches/2025-28/students/${student.slug}/`;
  const prevStudent = idx > 0 ? students[idx - 1] : null;
  const nextStudent = idx < students.length - 1 ? students[idx + 1] : null;

  register(
    path,
    renderLayout({
      site,
      currentPath: path,
      title: `${student.name} — ${batch.label}`,
      description: `${student.name}, ${student.degree} · ${batch.label}, RGSoIPL, IIT Kharagpur.`,
      batchYear: '2025',
      bodyHtml: renderStudentProfilePage({
        batch,
        student,
        prevStudent,
        nextStudent,
        achievements,
        publications,
        currentPath: path,
      }),
    })
  );
});

// 6. Contact & Policies
register(
  '/contact/',
  renderLayout({
    site,
    currentPath: '/contact/',
    title: 'Contact',
    description: 'Official contact details for RGSoIPL, Placement Cell, and data privacy.',
    bodyHtml: renderContactPage({ site }),
  })
);

register(
  '/privacy/',
  renderLayout({
    site,
    currentPath: '/privacy/',
    title: 'Privacy & DPDP Notice',
    description: 'Personal data notice, consent, and correction/removal process under the DPDP Act, 2023.',
    bodyHtml: renderPolicyPage({
      title: 'Privacy & Personal Data Notice',
      kicker: 'DPDP Act, 2023 & Rules, 2025',
      sections: [
        {
          heading: 'Data Fiduciary & Contact',
          body: `The Rajiv Gandhi School of Intellectual Property Law (RGSoIPL), Indian Institute of Technology Kharagpur acts as the institutional publisher for this directory. For questions, corrections, or consent withdrawal under the Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025, contact ${site.contact.privacyEmail}.`,
        },
        {
          heading: 'Consent & Purpose Limitation',
          body: 'Student profiles, photographs, academic credentials, and LinkedIn links are published solely for academic, placement, and institutional showcase purposes based on recorded student consent. Withdrawal of consent removes the corresponding student profile at the next site build.',
        },
        {
          heading: 'Data Minimisation & CV Access',
          body: 'No personal phone numbers, personal email addresses, birth dates, or residential addresses are published on this website. Individual CVs are not hosted on public links; verified cohort dossiers are shared by the RGSoIPL Placement Cell upon direct request.',
        },
        {
          heading: 'No Trackers or Third-Party CDNs',
          body: 'This website uses no analytics scripts, advertising cookies, or third-party font/script CDNs. All fonts and scripts are self-hosted.',
        },
      ],
    }),
  })
);

register(
  '/accessibility/',
  renderLayout({
    site,
    currentPath: '/accessibility/',
    title: 'Accessibility Statement',
    description: 'Commitment to WCAG 2.1 Level AA and GIGW 3.0 accessibility practices.',
    bodyHtml: renderPolicyPage({
      title: 'Accessibility Statement',
      kicker: 'WCAG 2.1 AA · GIGW 3.0',
      sections: [
        {
          heading: 'Standards Target',
          body: 'This website is built towards Web Content Accessibility Guidelines (WCAG) 2.1 Level AA and follows structural practices aligned with Guidelines for Indian Government Websites (GIGW 3.0).',
        },
        {
          heading: 'Implemented Features',
          body: 'Every page includes a skip-to-main-content link, semantic landmarks (<header>, <nav>, <main>, <footer>), keyboard-accessible controls with visible focus rings, descriptive alt text, tabular text equivalents for every chart, and support for prefers-reduced-motion.',
        },
        {
          heading: 'Feedback',
          body: `If you encounter an accessibility barrier, please contact ${site.contact.officeEmail}.`,
        },
      ],
    }),
  })
);

register(
  '/terms/',
  renderLayout({
    site,
    currentPath: '/terms/',
    title: 'Terms of Use & Disclaimer',
    description: 'Draft status, institutional approval notice, and third-party mark disclaimer.',
    bodyHtml: renderPolicyPage({
      title: 'Terms of Use & Institutional Disclaimer',
      kicker: 'Governance',
      sections: [
        {
          heading: 'Institutional Information',
          body: 'This website presents academic, faculty, placement, and cohort information for the Rajiv Gandhi School of Intellectual Property Law (RGSoIPL), Indian Institute of Technology Kharagpur.',
        },
        {
          heading: 'Third-Party Trade Marks & Image Credits',
          body: 'Recruiter and organisation names appear in plain text to denote verified internship or recruitment associations and remain the trade marks of their respective owners. Photographs carry their respective credits (including Biswarup Ganguly, CC BY 3.0 via Wikimedia Commons, for the RGSoIPL building photograph).',
        },
      ],
    }),
  })
);

register(
  '/sitemap/',
  renderLayout({
    site,
    currentPath: '/sitemap/',
    title: 'Site Map',
    description: 'Complete list of pages on the RGSoIPL website.',
    bodyHtml: renderSitemapPage({ site, students, currentPath: '/sitemap/' }),
  })
);

register(
  '/404.html',
  renderLayout({
    site,
    currentPath: '/404.html',
    title: 'Page Not Found (404)',
    description: 'Page not found.',
    bodyHtml: render404Page({ currentPath: '/404.html' }),
  })
);

// Generate XML sitemap
const xmlSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${generatedUrls.map((u) => `  <url><loc>https://rgsoipl.iitkgp.ac.in${u}</loc></url>`).join('\n')}
</urlset>
`;
writeFileSync(resolve(ROOT, 'public/sitemap.xml'), xmlSitemap, 'utf8');

console.log(`Generated ${generatedUrls.length + 1} HTML pages and public/sitemap.xml.`);
