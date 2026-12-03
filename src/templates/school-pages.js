import { esc, rel } from '../components/escape.js';
import { deriveDateStatus } from '../lib/data.js';

function pageHeader(title, subtitle, kicker = null) {
  return `<section class="bg-surface border-b border-rule py-10">
    <div class="max-w-[1200px] mx-auto px-4 sm:px-6">
      ${kicker ? `<p class="text-xs font-semibold uppercase tracking-widest text-school mb-1">${esc(kicker)}</p>` : ''}
      <h1 class="font-serif text-3xl sm:text-4xl font-bold text-ink">${esc(title)}</h1>
      ${subtitle ? `<p class="mt-2 text-lg text-muted prose-measure">${esc(subtitle)}</p>` : ''}
    </div>
  </section>`;
}

export function renderAboutPage({ site, currentPath }) {
  return `${pageHeader('About RGSoIPL', 'The first law school within the Indian Institutes of Technology system, established in 2006 at IIT Kharagpur.', 'Institutional Overview')}
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 border-b border-rule">
    <div class="lg:col-span-7 space-y-4 prose-measure">
      <h2 class="font-serif text-2xl font-semibold text-ink">IIT Kharagpur &amp; the School</h2>
      <p>
        Founded in 1951, the Indian Institute of Technology Kharagpur is an Institute of Eminence with multidisciplinary departments, schools, and R&amp;D units (exact institute counts marked for School verification).
      </p>
      <p>
        In 2006, IIT Kharagpur established the Rajiv Gandhi School of Intellectual Property Law (RGSoIPL) in academic collaboration with the George Washington University Law School. Its mandate is to train graduates in engineering, technology, medicine, and the sciences as lawyers capable of navigating intellectual property, technology regulation, and commercial law.
      </p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
        <figure class="bg-surface border border-rule rounded-sm overflow-hidden">
          <img src="${esc(rel(currentPath, '/images/main-building.webp'))}" alt="IIT Kharagpur Main Building" class="w-full h-48 object-cover block">
          <figcaption class="px-3 py-2 text-xs text-muted border-t border-rule">IIT Kharagpur Main Building</figcaption>
        </figure>
        <figure class="bg-surface border border-rule rounded-sm overflow-hidden">
          <img src="${esc(rel(currentPath, '/images/school-building.webp'))}" alt="RGSoIPL Academic Building at IIT Kharagpur" class="w-full h-48 object-cover block">
          <figcaption class="px-3 py-2 text-xs text-muted border-t border-rule">RGSoIPL Building (Photo: Biswarup Ganguly, CC BY 3.0)</figcaption>
        </figure>
      </div>
    </div>

    <div class="lg:col-span-5 space-y-6">
      <div class="bg-surface border border-rule rounded-sm p-5">
        <h2 class="font-serif text-xl font-semibold text-ink">Rankings</h2>
        <div class="mt-4 space-y-4">
          ${site.rankings
            .map(
              (r) => `<div class="pt-3 border-t border-rule first:pt-0 first:border-t-0">
                <p class="text-xs font-semibold uppercase tracking-wide text-school">${esc(r.body)} (${esc(r.year)})</p>
                <p class="font-serif text-lg font-semibold text-ink mt-0.5">${esc(r.rank)}</p>
                <p class="text-xs text-muted">Category: ${esc(r.category)}</p>
                <p class="text-xs text-muted mt-1">${esc(r.note)}</p>
              </div>`
            )
            .join('\n          ')}
        </div>
      </div>
    </div>
  </section>

  <section id="deans-message" class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10">
    <div class="bg-surface border border-rule rounded-sm p-6 sm:p-8 max-w-3xl">
      <p class="text-xs font-semibold uppercase tracking-wide text-school">Message from the Dean</p>
      <h2 class="font-serif text-2xl font-semibold text-ink mt-1">${esc(site.deanMessage.name)}</h2>
      <p class="text-sm text-muted">${esc(site.deanMessage.designation)}</p>
      <div class="mt-5 space-y-4 text-ink leading-relaxed">
        ${site.deanMessage.fullText.map((para) => `<p>${esc(para)}</p>`).join('\n        ')}
      </div>
    </div>
  </section>`;
}

export function renderProgrammePage({ site }) {
  return `${pageHeader(site.programme.officialTitle, `${site.programme.duration} · ${site.programme.eligibility}`, 'Academic Programme')}
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 border-b border-rule">
    <h2 class="font-serif text-2xl font-semibold text-ink">Six-Semester Curriculum</h2>
    <p class="text-sm text-muted mt-1">Core Bar Council of India subjects paired with specialised IP and technology-law courses. (Course titles to be verified against the official School syllabus.)</p>
    <div class="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      ${site.programme.semesters
        .map(
          (sem) => `<div class="bg-surface border border-rule rounded-sm p-5">
            <h3 class="font-serif text-lg font-semibold text-ink pb-2 border-b border-rule">Semester ${esc(sem.semester)}</h3>
            <ul class="mt-3 space-y-1.5 text-sm text-ink">
              ${sem.courses.map((c) => `<li>${esc(c)}</li>`).join('\n              ')}
            </ul>
          </div>`
        )
        .join('\n      ')}
    </div>
  </section>

  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-8">
    <div class="bg-surface border border-rule rounded-sm p-6">
      <h2 class="font-serif text-xl font-semibold text-ink">Learning Approach</h2>
      <ul class="mt-3 space-y-2 text-sm text-ink list-disc pl-5">
        <li>Doctrinal lectures supplemented by patent specification drafting and claim construction clinics.</li>
        <li>Compulsory internships across courts, IP boutiques, corporate legal departments, and regulators.</li>
        <li>Moot court advocacy, legal-aid clinical work, and faculty-guided research dissertations.</li>
      </ul>
    </div>
    <div class="bg-surface border border-rule rounded-sm p-6">
      <h2 class="font-serif text-xl font-semibold text-ink">Other Programmes at RGSoIPL</h2>
      <p class="text-xs text-muted mt-1">Listed on IIT Kharagpur's <a href="${esc(site.contact.iitkgpUrl)}" target="_blank" rel="noopener noreferrer" class="text-school">official LL.B./LL.M. portal</a>:</p>
      <ul class="mt-3 space-y-3 text-sm">
        ${site.programme.alsoOffered
          .map(
            (p) => `<li>
              <p class="font-semibold text-ink">${esc(p.name)}</p>
              <p class="text-muted">${esc(p.summary)}</p>
            </li>`
          )
          .join('\n        ')}
      </ul>
    </div>
  </section>`;
}

export function renderFacultyPage({ faculty, currentPath }) {
  const core = faculty.filter((f) => !f.distinguished);
  const distinguished = faculty.filter((f) => f.distinguished);

  const renderCard = (f) => `<article class="bg-surface border border-rule rounded-sm p-4 flex gap-4 items-start">
    <img src="${esc(rel(currentPath, `/images/faculty/${f.photo}`))}" alt="${esc(f.name)}" class="w-16 h-20 object-cover rounded-sm border border-rule shrink-0" width="64" height="80" loading="lazy">
    <div class="min-w-0">
      <h3 class="font-serif text-base font-semibold text-ink">${esc(f.name)}</h3>
      <p class="text-xs text-muted mt-0.5">${esc(f.designation)}</p>
      <p class="text-xs text-ink mt-2">${esc(f.areas.join(' · '))}</p>
    </div>
  </article>`;

  return `${pageHeader('Faculty Directory', 'Faculty members at the Rajiv Gandhi School of Intellectual Property Law, IIT Kharagpur.', 'Faculty')}
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 border-b border-rule">
    <h2 class="font-serif text-2xl font-semibold text-ink mb-6">Faculty (${esc(core.length)})</h2>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      ${core.map(renderCard).join('\n      ')}
    </div>
  </section>
  ${
    distinguished.length
      ? `<section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10">
          <h2 class="font-serif text-2xl font-semibold text-ink mb-6">Distinguished Visiting Faculty</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            ${distinguished.map(renderCard).join('\n            ')}
          </div>
        </section>`
      : ''
  }`;
}

export function renderLifePage({ events }) {
  const societies = [
    { name: 'Intellectual Property Law Society (IPLS)', role: 'Organises patent-drafting workshops, practitioner talks, and the annual IP colloquium.' },
    { name: 'Moot Court Society', role: 'Coordinates internal selections and representation at national and international moot competitions.' },
    { name: 'Pro Bono Club & Legal Aid Clinic', role: 'Runs rural legal awareness camps, access-to-justice initiatives, and the National Conference.' },
    { name: 'RGSoIPL Placement Cell', role: 'Facilitates internships and final placements with law firms, IP boutiques, and corporate legal teams.' },
  ];

  return `${pageHeader('Campus Life, Clinics & Conferences', 'Student societies, legal-aid clinics, academic conferences, and life on the IIT Kharagpur campus.', 'School Life')}
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 border-b border-rule">
    <h2 class="font-serif text-2xl font-semibold text-ink mb-6">Societies &amp; Clinics</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      ${societies
        .map(
          (s) => `<div class="bg-surface border border-rule rounded-sm p-5">
            <h3 class="font-serif text-lg font-semibold text-ink">${esc(s.name)}</h3>
            <p class="text-sm text-muted mt-1.5">${esc(s.role)}</p>
          </div>`
        )
        .join('\n      ')}
    </div>
  </section>

  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10">
    <h2 class="font-serif text-2xl font-semibold text-ink mb-6">Conferences &amp; Events Timeline</h2>
    <div class="space-y-4">
      ${events
        .map((ev) => {
          const status = deriveDateStatus(ev.date, ev.endDate);
          return `<article class="bg-surface border border-rule rounded-sm p-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
            <div>
              <div class="flex items-center gap-2 text-xs">
                <span class="font-semibold uppercase text-school">${esc(ev.category)}</span>
                <span class="text-muted">·</span>
                <span class="uppercase tracking-wide text-muted">${esc(status)}</span>
              </div>
              <h3 class="font-serif text-lg font-semibold text-ink mt-1">${esc(ev.title)}</h3>
              <p class="text-sm text-muted mt-1">${esc(ev.description)}</p>
              <p class="text-xs text-muted mt-2">Venue: ${esc(ev.location)}</p>
            </div>
            <time class="text-sm tabular-nums text-ink shrink-0">${esc(ev.date)}</time>
          </article>`;
        })
        .join('\n      ')}
    </div>
  </section>`;
}

export function renderPlacementsPage({ site, recruiters, currentPath }) {
  return `${pageHeader('Placements & Industry Connect', 'Recruitment coordination, internship exposure, and verified participating organisations.', 'Placements')}
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 border-b border-rule grid grid-cols-1 lg:grid-cols-12 gap-8">
    <div class="lg:col-span-7 space-y-4 prose-measure">
      <h2 class="font-serif text-2xl font-semibold text-ink">Recruiting from RGSoIPL</h2>
      <p>
        Every RGSoIPL LL.B. student holds a prior degree in engineering, technology, medicine, or the sciences—enabling immediate contribution to patent prosecution, technology transactions, IP litigation, and regulatory advisory.
      </p>
      <p class="text-sm text-muted">
        To protect student personal data under the DPDP Act framework, individual CVs are not hosted on public links. Verified cohort CV dossiers are shared directly by the Placement Cell upon request.
      </p>
      <div class="pt-2">
        <a href="${esc(rel(currentPath, '/batches/2025-28/'))}" class="inline-flex items-center px-5 py-2.5 bg-school text-surface text-sm font-semibold rounded-sm no-underline hover:no-underline">
          Explore Batch 2025–28 (Current 2nd Year) &rarr;
        </a>
      </div>
    </div>
    <div class="lg:col-span-5 bg-surface border border-rule rounded-sm p-6">
      <h2 class="font-serif text-xl font-semibold text-ink">Placement Cell Contact</h2>
      <p class="text-sm text-muted mt-2">For internship schedules, campus recruitment, or CV dossier requests:</p>
      <p class="mt-4 text-sm">
        Email: <a href="mailto:${esc(site.contact.placementEmail)}" class="font-medium text-school">${esc(site.contact.placementEmail)}</a><br>
        Phone: <a href="tel:${esc(site.contact.phone)}" class="text-school">${esc(site.contact.phone)}</a>
      </p>
    </div>
  </section>

  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10">
    <h2 class="font-serif text-2xl font-semibold text-ink">Organisations List</h2>
    <p class="text-xs text-muted mt-1 mb-6">${esc(recruiters.note)} (Last verified: ${esc(recruiters.lastVerified)})</p>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      ${recruiters.categories
        .map(
          (cat) => `<div class="bg-surface border border-rule rounded-sm p-5">
            <h3 class="font-serif text-base font-semibold text-ink pb-2 border-b border-rule">${esc(cat.name)}</h3>
            <ul class="mt-3 space-y-1.5 text-sm text-ink">
              ${cat.organisations.map((org) => `<li>${esc(org)}</li>`).join('\n              ')}
            </ul>
          </div>`
        )
        .join('\n      ')}
    </div>
  </section>`;
}

export function renderAnnouncementsPage({ announcements, currentPath }) {
  const withStatus = announcements.map((a) => ({
    ...a,
    status: deriveDateStatus(a.startDate, a.endDate),
  }));

  const groups = [
    { key: 'current', label: 'Current' },
    { key: 'upcoming', label: 'Upcoming' },
    { key: 'past', label: 'Archive (Past)' },
  ];

  return `${pageHeader('Announcements & Archive', 'Status ("current", "upcoming", "past") is derived automatically from notice dates.', 'Notices')}
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 space-y-10" id="announcements-container">
    ${groups
      .map((g) => {
        const items = withStatus.filter((a) => a.status === g.key);
        return `<div>
          <h2 class="font-serif text-2xl font-semibold text-ink pb-2 border-b border-rule">${esc(g.label)}</h2>
          ${
            items.length
              ? `<div class="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  ${items
                    .map(
                      (a) => `<article class="bg-surface border border-rule rounded-sm p-5" data-announcement data-start="${esc(a.startDate)}" data-end="${esc(a.endDate)}">
                        <div class="flex items-baseline justify-between gap-2 text-xs text-muted">
                          <span class="uppercase tracking-wide font-semibold text-school" data-status-badge>${esc(a.status)}</span>
                          <span class="tabular-nums">${esc(a.startDate)} – ${esc(a.endDate)}</span>
                        </div>
                        <h3 class="font-serif text-lg font-semibold text-ink mt-1">
                          <a href="${esc(rel(currentPath, a.link))}" class="text-ink hover:text-school">${esc(a.title)}</a>
                        </h3>
                        <p class="text-sm text-muted mt-2">${esc(a.body)}</p>
                      </article>`
                    )
                    .join('\n                  ')}
                </div>`
              : '<p class="mt-3 text-sm text-muted">No items in this category.</p>'
          }
        </div>`;
      })
      .join('\n    ')}
  </section>`;
}

export function renderBatchesIndexPage({ site, currentPath }) {
  return `${pageHeader('Student Batches', 'Each cohort retains its assigned colour throughout its three years at RGSoIPL: Dark Blue (1st year), Dark Green (2nd year), and Maroon (3rd year).', 'Cohorts')}
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
    ${site.batches
      .map(
        (b) => `<article class="bg-surface border border-rule rounded-sm overflow-hidden flex flex-col" data-batch="${esc(b.year)}">
          <div class="h-3 batch-bg" aria-hidden="true"></div>
          <div class="p-6 flex-1 flex flex-col">
            <p class="text-xs font-semibold uppercase tracking-wide batch-accent">${esc(b.standing)} · ${esc(b.colourName)}</p>
            <h2 class="font-serif text-2xl font-semibold text-ink mt-1">${esc(b.label)}</h2>
            <p class="text-sm text-muted mt-2 flex-1">${esc(b.summary)}</p>
            <div class="mt-5 pt-4 border-t border-rule">
              <a href="${esc(rel(currentPath, b.href))}" class="text-sm font-semibold batch-accent hover:underline">
                ${b.status === 'active' ? 'Open Batch 2025–28 overview &rarr;' : 'View batch status &rarr;'}
              </a>
            </div>
          </div>
        </article>`
      )
      .join('\n    ')}
  </section>`;
}

export function renderBatch2026Page({ currentPath }) {
  return `${pageHeader('Batch 2026–29 (1st Year)', 'Planned for v1.1 using the same cohort and student profile templates.', 'Dark Blue Cohort')}
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10">
    <div class="bg-surface border border-rule rounded-sm p-6 max-w-2xl">
      <div class="h-2 batch-bg rounded-sm mb-4" aria-hidden="true"></div>
      <h2 class="font-serif text-xl font-semibold text-ink">v1.1 Cohort Directory Pending</h2>
      <p class="text-sm text-muted mt-2 leading-relaxed">
        Batch 2026–29 (current 1st year, Dark Blue) will be added in v1.1 by supplying its data directory (<code>src/data/batches/2026-29/</code>) without template changes.
      </p>
      <p class="mt-4 text-sm">
        <a href="${esc(rel(currentPath, '/batches/2025-28/'))}" class="font-semibold text-school">View active Batch 2025–28 directory &rarr;</a>
      </p>
    </div>
  </section>`;
}

export function renderContactPage({ site }) {
  return `${pageHeader('Contact RGSoIPL', 'Official School office, Placement Cell, and data privacy contacts.', 'Contact')}
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
    <div class="bg-surface border border-rule rounded-sm p-6">
      <h2 class="font-serif text-lg font-semibold text-ink">School Office</h2>
      <p class="text-sm text-muted mt-2 leading-relaxed">
        ${site.contact.address.map((line) => esc(line)).join('<br>')}
      </p>
      <p class="text-sm mt-3">
        Phone: <a href="tel:${esc(site.contact.phone)}" class="text-school">${esc(site.contact.phone)}</a><br>
        Email: <a href="mailto:${esc(site.contact.officeEmail)}" class="text-school">${esc(site.contact.officeEmail)}</a>
      </p>
    </div>
    <div class="bg-surface border border-rule rounded-sm p-6">
      <h2 class="font-serif text-lg font-semibold text-ink">Placement Cell</h2>
      <p class="text-sm text-muted mt-2">Internship drives, campus recruitment, and verified cohort CV requests.</p>
      <p class="text-sm mt-3">
        Email: <a href="mailto:${esc(site.contact.placementEmail)}" class="text-school">${esc(site.contact.placementEmail)}</a>
      </p>
    </div>
    <div class="bg-surface border border-rule rounded-sm p-6">
      <h2 class="font-serif text-lg font-semibold text-ink">Data Correction &amp; Privacy</h2>
      <p class="text-sm text-muted mt-2">For student profile corrections, consent withdrawal, or takedown requests.</p>
      <p class="text-sm mt-3">
        Email: <a href="mailto:${esc(site.contact.privacyEmail)}" class="text-school">${esc(site.contact.privacyEmail)}</a>
      </p>
    </div>
  </section>`;
}

export function renderPolicyPage({ title, kicker, sections }) {
  return `${pageHeader(title, null, kicker)}
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10">
    <div class="bg-surface border border-rule rounded-sm p-6 sm:p-8 max-w-3xl space-y-6">
      ${sections
        .map(
          (sec) => `<div>
            <h2 class="font-serif text-xl font-semibold text-ink">${esc(sec.heading)}</h2>
            <p class="text-sm text-ink mt-2 leading-relaxed">${esc(sec.body)}</p>
          </div>`
        )
        .join('\n      ')}
    </div>
  </section>`;
}

export function renderSitemapPage({ site, students, currentPath }) {
  const routes = [
    { label: 'Home', href: '/' },
    { label: 'About RGSoIPL', href: '/about/' },
    { label: 'Programme (LL.B. IP Hons.)', href: '/programme/' },
    { label: 'Faculty Directory', href: '/faculty/' },
    { label: 'Campus Life & Clinics', href: '/life/' },
    { label: 'Placements & Recruiters', href: '/placements/' },
    { label: 'Announcements', href: '/announcements/' },
    { label: 'All Batches', href: '/batches/' },
    { label: 'Batch 2025–28 Overview', href: '/batches/2025-28/' },
    { label: 'Batch 2025–28 Students (39)', href: '/batches/2025-28/students/' },
    { label: 'Batch 2026–29 (v1.1)', href: '/batches/2026-29/' },
    { label: 'Contact', href: '/contact/' },
    { label: 'Privacy & DPDP Notice', href: '/privacy/' },
    { label: 'Accessibility Statement', href: '/accessibility/' },
    { label: 'Terms of Use', href: '/terms/' },
  ];

  return `${pageHeader('Site Map', 'Complete index of school pages and student profiles.', 'Navigation')}
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-12 gap-8">
    <div class="md:col-span-5 bg-surface border border-rule rounded-sm p-6">
      <h2 class="font-serif text-xl font-semibold text-ink pb-2 border-b border-rule">School &amp; Policy Pages</h2>
      <ul class="mt-3 space-y-2 text-sm">
        ${routes
          .map((r) => `<li><a href="${esc(rel(currentPath, r.href))}" class="text-school">${esc(r.label)}</a></li>`)
          .join('\n        ')}
      </ul>
    </div>
    <div class="md:col-span-7 bg-surface border border-rule rounded-sm p-6">
      <h2 class="font-serif text-xl font-semibold text-ink pb-2 border-b border-rule">Batch 2025–28 Student Profiles (${esc(students.length)})</h2>
      <ul class="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
        ${students
          .map(
            (s) =>
              `<li><a href="${esc(rel(currentPath, `/batches/2025-28/students/${s.slug}/`))}" class="text-school">${esc(s.name)}</a></li>`
          )
          .join('\n        ')}
      </ul>
    </div>
  </section>`;
}

export function render404Page({ currentPath }) {
  return `${pageHeader('Page Not Found (404)', 'The requested page could not be found in this register.', '404')}
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10">
    <div class="bg-surface border border-rule rounded-sm p-6 max-w-xl space-y-4">
      <p class="text-sm text-ink">The URL you followed may have moved or been removed. Use the links below to return to the School site.</p>
      <div class="flex flex-wrap gap-3 text-sm">
        <a href="${esc(rel(currentPath, '/'))}" class="px-4 py-2 bg-school text-surface font-semibold rounded-sm no-underline hover:no-underline">School Home</a>
        <a href="${esc(rel(currentPath, '/batches/2025-28/students/'))}" class="px-4 py-2 border border-rule text-ink font-semibold rounded-sm no-underline hover:no-underline">Batch 2025–28 Students</a>
        <a href="${esc(rel(currentPath, '/sitemap/'))}" class="px-4 py-2 border border-rule text-ink font-semibold rounded-sm no-underline hover:no-underline">Site Map</a>
      </div>
    </div>
  </section>`;
}
