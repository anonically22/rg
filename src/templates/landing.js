import { esc, rel } from '../components/escape.js';
import { deriveDateStatus } from '../lib/data.js';

export function renderLandingPage({ site, announcements, faculty, recruiters, currentPath }) {
  const activeAnnouncements = announcements
    .map((a) => ({ ...a, status: deriveDateStatus(a.startDate, a.endDate) }))
    .filter((a) => a.status !== 'past')
    .slice(0, 4);

  const previewFaculty = faculty.slice(0, 6);

  return `
  <!-- Hero -->
  <section class="bg-surface border-b border-rule">
    <div class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      <div class="lg:col-span-6 space-y-5" data-hero-reveal>
        <p class="text-xs font-semibold uppercase tracking-widest text-school">
          ${esc(site.school.institute)} · Established ${esc(site.school.established)}
        </p>
        <h1 class="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-ink leading-[1.15]">
          ${esc(site.school.name)}
        </h1>
        <p class="text-[17px] text-muted prose-measure leading-relaxed">
          ${esc(site.school.tagline)}
        </p>
        <div class="flex flex-wrap gap-3 pt-2">
          <a href="${esc(rel(currentPath, '/programme/'))}" class="inline-flex items-center px-5 py-2.5 bg-school text-surface text-sm font-semibold rounded-sm hover:opacity-95 no-underline hover:no-underline">
            Academic Programmes
          </a>
          <a href="${esc(rel(currentPath, '/batches/2025-28/students/'))}" class="inline-flex items-center px-5 py-2.5 border border-school text-school text-sm font-semibold rounded-sm hover:bg-school hover:text-surface no-underline hover:no-underline transition-colors">
            Student Directory
          </a>
        </div>
      </div>

      <div class="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-end" data-hero-reveal>
        <figure class="sm:col-span-7 border border-rule rounded-sm overflow-hidden bg-paper">
          <img src="${esc(rel(currentPath, '/images/main-building.webp'))}" alt="IIT Kharagpur Main Building" class="w-full h-56 sm:h-64 object-cover block">
          <figcaption class="px-3 py-2 text-xs text-muted border-t border-rule bg-surface">
            IIT Kharagpur Main Building
          </figcaption>
        </figure>
        <figure class="sm:col-span-5 border border-rule rounded-sm overflow-hidden bg-paper">
          <img src="${esc(rel(currentPath, '/images/school-building.webp'))}" alt="Rajiv Gandhi School of Intellectual Property Law building at IIT Kharagpur" class="w-full h-44 sm:h-52 object-cover block">
          <figcaption class="px-3 py-2 text-xs text-muted border-t border-rule bg-surface">
            RGSoIPL Building (Photo: Biswarup Ganguly, CC BY 3.0)
          </figcaption>
        </figure>
      </div>
    </div>

    <!-- Key Facts Ledger -->
    <div class="border-t border-rule bg-paper/60">
      <dl class="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-rule">
        ${site.keyFacts
          .map(
            (fact) => `<div class="py-4 sm:px-5 first:sm:pl-0 last:sm:pr-0">
              <dt class="text-xs font-semibold uppercase tracking-wide text-muted">${esc(fact.label)}</dt>
              <dd class="mt-0.5 font-serif text-xl font-semibold text-ink tabular-nums">${esc(fact.value)}</dd>
              <dd class="mt-0.5 text-xs text-muted">${esc(fact.note)}</dd>
            </div>`
          )
          .join('\n        ')}
      </dl>
    </div>
  </section>

  <!-- Announcements (Ruled Editorial List) -->
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 border-b border-rule" aria-labelledby="announcements-heading">
    <div class="flex flex-wrap items-baseline justify-between gap-4 mb-5">
      <h2 id="announcements-heading" class="font-serif text-2xl font-semibold text-ink">Announcements &amp; Notices</h2>
      <a href="${esc(rel(currentPath, '/announcements/'))}" class="text-sm font-medium text-school">All announcements &amp; archive &rarr;</a>
    </div>
    <ul class="divide-y divide-rule border-t border-b border-rule bg-surface">
      ${activeAnnouncements
        .map(
          (a) => `<li class="px-4 py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
            <div class="md:col-span-3 flex items-center gap-3 text-xs">
              <span class="uppercase tracking-wide font-semibold text-school">${esc(a.status === 'upcoming' ? 'Upcoming' : 'Current')}</span>
              <time class="tabular-nums text-muted">${esc(a.startDate)}</time>
            </div>
            <div class="md:col-span-9">
              <h3 class="font-serif text-base font-semibold text-ink">
                <a href="${esc(rel(currentPath, a.link))}" class="text-ink hover:text-school no-underline hover:underline">${esc(a.title)}</a>
              </h3>
              <p class="text-sm text-muted mt-1">${esc(a.body)}</p>
            </div>
          </li>`
        )
        .join('\n      ')}
    </ul>
  </section>

  <!-- About & Rankings -->
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 border-b border-rule grid grid-cols-1 lg:grid-cols-12 gap-10">
    <div class="lg:col-span-6 space-y-4">
      <h2 class="font-serif text-2xl font-semibold text-ink">About RGSoIPL</h2>
      <p class="text-ink prose-measure leading-relaxed">
        Established in 2006 at the Indian Institute of Technology Kharagpur, RGSoIPL is the first law school within the IIT system. Admitting graduates in engineering, technology, medicine, and the sciences, the School trains lawyers equipped for patent prosecution, technology transactions, IP litigation, and regulatory policy.
      </p>
      <p class="text-sm text-muted prose-measure leading-relaxed">
        In addition to its flagship three-year <strong>${esc(site.programme.officialTitle)}</strong>, IIT Kharagpur offers postgraduate <strong>LL.M.</strong> and doctoral (<strong>Ph.D.</strong>) programmes at RGSoIPL.
      </p>
      <div class="pt-1 flex flex-wrap gap-5 text-sm">
        <a href="${esc(rel(currentPath, '/about/'))}" class="font-semibold text-school">About the School &rarr;</a>
        <a href="${esc(rel(currentPath, '/programme/'))}" class="font-semibold text-school">Six-semester curriculum &rarr;</a>
      </div>
    </div>

    <div class="lg:col-span-6">
      <h2 class="font-serif text-2xl font-semibold text-ink">Rankings</h2>
      <div class="mt-4 border-t border-b border-rule divide-y divide-rule bg-surface">
        ${site.rankings
          .map(
            (r) => `<div class="p-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div>
                <p class="text-xs font-semibold uppercase tracking-wide text-school">${esc(r.body)} · ${esc(r.year)}</p>
                <p class="font-serif text-xl font-semibold text-ink mt-0.5">${esc(r.rank)}</p>
                <p class="text-xs text-muted mt-0.5">${esc(r.category)} — ${esc(r.note)}</p>
              </div>
              <a href="${esc(r.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="text-xs text-school shrink-0">Source &nearr;</a>
            </div>`
          )
          .join('\n        ')}
      </div>
    </div>
  </section>

  <!-- Dean's Message -->
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 border-b border-rule">
    <div class="bg-surface border border-rule rounded-sm p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
      <div class="md:col-span-3">
        <img src="${esc(rel(currentPath, '/images/faculty/prof-uday-shankar.webp'))}" alt="${esc(site.deanMessage.name)}" class="w-36 h-44 object-cover rounded-sm border border-rule" width="144" height="176">
      </div>
      <div class="md:col-span-9">
        <p class="text-xs font-semibold uppercase tracking-wide text-school">Message from the Dean</p>
        <blockquote class="mt-2 font-serif text-lg text-ink leading-relaxed">
          “${esc(site.deanMessage.excerpt)}”
        </blockquote>
        <p class="mt-3 text-sm font-semibold text-ink">${esc(site.deanMessage.name)}</p>
        <p class="text-xs text-muted">${esc(site.deanMessage.designation)}</p>
        <p class="mt-3 text-sm">
          <a href="${esc(rel(currentPath, '/about/#deans-message'))}" class="font-semibold text-school">Read full message &rarr;</a>
        </p>
      </div>
    </div>
  </section>

  <!-- Faculty Preview -->
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 border-b border-rule" aria-labelledby="faculty-preview-heading">
    <div class="flex flex-wrap items-baseline justify-between gap-4 mb-6">
      <h2 id="faculty-preview-heading" class="font-serif text-2xl font-semibold text-ink">Faculty</h2>
      <a href="${esc(rel(currentPath, '/faculty/'))}" class="text-sm font-medium text-school">View all ${esc(faculty.length)} faculty members &rarr;</a>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      ${previewFaculty
        .map(
          (f) => `<div class="bg-surface border border-rule rounded-sm p-4 flex gap-3.5 items-start">
            <img src="${esc(rel(currentPath, `/images/faculty/${f.photo}`))}" alt="${esc(f.name)}" class="w-14 h-16 object-cover rounded-sm border border-rule shrink-0" width="56" height="64" loading="lazy">
            <div class="min-w-0">
              <h3 class="font-serif text-base font-semibold text-ink leading-snug">${esc(f.name)}</h3>
              <p class="text-xs text-muted mt-0.5">${esc(f.designation)}</p>
              <p class="text-xs text-ink mt-1.5 line-clamp-2">${esc(f.areas.join(' · '))}</p>
            </div>
          </div>`
        )
        .join('\n      ')}
    </div>
  </section>

  <!-- Student Cohorts -->
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 border-b border-rule" aria-labelledby="batches-heading">
    <div class="flex flex-wrap items-baseline justify-between gap-4 mb-6">
      <h2 id="batches-heading" class="font-serif text-2xl font-semibold text-ink">Student Cohorts</h2>
      <a href="${esc(rel(currentPath, '/batches/'))}" class="text-sm font-medium text-school">All cohorts &rarr;</a>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
      ${site.batches
        .map(
          (b) => `<article class="bg-surface border border-rule rounded-sm overflow-hidden flex flex-col" data-batch="${esc(b.year)}">
            <div class="h-1.5 batch-bg" aria-hidden="true"></div>
            <div class="p-5 flex-1 flex flex-col">
              <h3 class="font-serif text-xl font-semibold text-ink">${esc(b.label)}</h3>
              <p class="text-sm text-muted mt-2 flex-1">${esc(b.summary)}</p>
              <div class="mt-4 pt-3 border-t border-rule/70">
                <a href="${esc(rel(currentPath, b.href))}" class="text-sm font-semibold batch-accent hover:underline">
                  ${b.status === 'active' ? 'Cohort overview & student directory →' : 'Cohort details →'}
                </a>
              </div>
            </div>
          </article>`
        )
        .join('\n      ')}
    </div>
  </section>

  <!-- Recruiters -->
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-12" aria-labelledby="recruiters-heading">
    <div class="flex flex-wrap items-baseline justify-between gap-4 mb-2">
      <h2 id="recruiters-heading" class="font-serif text-2xl font-semibold text-ink">Recruiters &amp; Internship Organisations</h2>
      <a href="${esc(rel(currentPath, '/placements/'))}" class="text-sm font-medium text-school">Placement Cell &rarr;</a>
    </div>
    <p class="text-xs text-muted mb-6">Verified text register of participating organisations (as of ${esc(recruiters.lastVerified)}).</p>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      ${recruiters.categories
        .map(
          (cat) => `<div class="border-t-2 border-school pt-3">
            <h3 class="font-serif text-base font-semibold text-ink">${esc(cat.name)}</h3>
            <ul class="mt-2.5 space-y-1 text-sm text-ink">
              ${cat.organisations.map((org) => `<li>${esc(org)}</li>`).join('\n              ')}
            </ul>
          </div>`
        )
        .join('\n      ')}
    </div>
  </section>`;
}
