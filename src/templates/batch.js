import { esc, rel } from '../components/escape.js';
import { renderBarChart } from '../components/chart.js';

export function renderBatchOverviewPage({
  batch,
  stats,
  achievements,
  publications,
  events,
  students,
  currentPath,
}) {
  const studentMap = new Map(students.map((s) => [s.id, s]));

  const pubTypes = [
    { key: 'journal', label: 'Journal Articles' },
    { key: 'chapter', label: 'Book Chapters' },
    { key: 'conference', label: 'Conference Papers' },
    { key: 'blog', label: 'Articles & Essays' },
  ];

  const achievementCategories = [
    { key: 'all', label: 'All' },
    { key: 'moot', label: 'Moot Court' },
    { key: 'essay-research', label: 'Essay & Research' },
    { key: 'fellowship', label: 'Fellowships' },
    { key: 'leadership', label: 'Leadership' },
    { key: 'other', label: 'Other' },
  ];

  const renderStudentLinks = (ids) =>
    ids
      .map((id) => {
        const s = studentMap.get(id);
        if (!s) return esc(id);
        return `<a href="${esc(rel(currentPath, `/batches/${batch.id}/students/${s.slug}/`))}" class="text-school hover:underline">${esc(s.name)}</a>`;
      })
      .join(', ');

  return `
  <!-- Batch Header -->
  <section class="batch-bg py-10 border-b border-rule">
    <div class="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-wrap items-end justify-between gap-6">
      <div>
        <p class="text-xs font-semibold uppercase tracking-widest text-white/80">
          ${esc(batch.standing)} · Batch Colour: ${esc(batch.colourName)}
        </p>
        <h1 class="font-serif text-3xl sm:text-4xl font-bold text-white mt-1">${esc(batch.label)}</h1>
        <p class="text-sm text-white/85 mt-2">
          All figures calculated from ${esc(stats.total)} published student records, as of ${esc(stats.dataAsOf)}.
        </p>
      </div>
      <div class="flex flex-wrap gap-3">
        <a href="${esc(rel(currentPath, `/batches/${batch.id}/students/`))}" class="inline-flex items-center px-5 py-2.5 bg-surface text-ink font-semibold text-sm rounded-sm hover:bg-paper no-underline hover:no-underline">
          See all ${esc(stats.total)} students &rarr;
        </a>
      </div>
    </div>
  </section>

  <!-- Headline Figures & Faculty Advisor -->
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 border-b border-rule grid grid-cols-1 lg:grid-cols-12 gap-8">
    <div class="lg:col-span-5 grid grid-cols-2 gap-4">
      <div class="bg-surface border border-rule rounded-sm p-4">
        <p class="text-xs font-semibold uppercase tracking-wide text-muted">Cohort Size</p>
        <p class="font-serif text-3xl font-bold text-ink tabular-nums mt-1">${esc(stats.total)}</p>
        <p class="text-xs text-muted mt-1">Published profiles as of ${esc(stats.dataAsOf)}</p>
      </div>
      <div class="bg-surface border border-rule rounded-sm p-4">
        <p class="text-xs font-semibold uppercase tracking-wide text-muted">Engineering / Tech</p>
        <p class="font-serif text-3xl font-bold text-ink tabular-nums mt-1">${esc(stats.engineeringCount)} / ${esc(stats.total)}</p>
        <p class="text-xs text-muted mt-1">${esc(stats.scienceCount)} from Sciences &amp; Pharmacy</p>
      </div>
      <div class="bg-surface border border-rule rounded-sm p-4">
        <p class="text-xs font-semibold uppercase tracking-wide text-muted">Prior Experience</p>
        <p class="font-serif text-3xl font-bold text-ink tabular-nums mt-1">${esc(stats.withExperienceCount)} / ${esc(stats.total)}</p>
        <p class="text-xs text-muted mt-1">Full-time industry / R&amp;D roles</p>
      </div>
      <div class="bg-surface border border-rule rounded-sm p-4">
        <p class="text-xs font-semibold uppercase tracking-wide text-muted">Patent Agents</p>
        <p class="font-serif text-3xl font-bold text-ink tabular-nums mt-1">${esc(stats.patentAgents)}</p>
        <p class="text-xs text-muted mt-1">Registered Indian Patent Agents</p>
      </div>
    </div>

    <div class="lg:col-span-7 bg-surface border border-rule rounded-sm p-6 flex flex-col sm:flex-row gap-5 items-start">
      <img src="${esc(rel(currentPath, '/images/faculty/prof-niharika-sahoo-bhattacharya.webp'))}" alt="${esc(batch.advisor.name)}" class="w-24 h-28 object-cover rounded-sm border border-rule shrink-0" width="96" height="112">
      <div>
        <p class="text-xs font-semibold uppercase tracking-wide batch-accent">Faculty Advisor's Note</p>
        <h2 class="font-serif text-xl font-semibold text-ink mt-1">${esc(batch.advisor.name)}</h2>
        <p class="text-xs text-muted">${esc(batch.advisor.designation)}</p>
        <p class="mt-3 text-sm text-ink leading-relaxed prose-measure">${esc(batch.advisor.message)}</p>
      </div>
    </div>
  </section>

  <!-- Cohort Statistics Charts -->
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 border-b border-rule" aria-labelledby="stats-heading">
    <div class="mb-6">
      <h2 id="stats-heading" class="font-serif text-2xl font-semibold text-ink">Cohort Profile &amp; Statistics</h2>
      <p class="text-sm text-muted mt-1">Calculated at build time from student records (${esc(stats.total)} of ${esc(stats.total)} students, as of ${esc(stats.dataAsOf)}). Every chart includes a data table equivalent.</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      ${renderBarChart({
        id: 'chart-background',
        title: 'Academic Background',
        caption: `As of ${stats.dataAsOf}`,
        rows: stats.backgrounds,
        totalBase: stats.total,
      })}
      ${renderBarChart({
        id: 'chart-exposure',
        title: 'Primary Legal Exposure',
        caption: `As of ${stats.dataAsOf}`,
        rows: stats.legalExposure,
        totalBase: stats.total,
      })}
      ${renderBarChart({
        id: 'chart-interests',
        title: 'Areas of Interest (multi-select)',
        caption: `Students may list multiple areas; as of ${stats.dataAsOf}`,
        rows: stats.interests,
        totalBase: stats.total,
      })}
      ${renderBarChart({
        id: 'chart-exp-duration',
        title: 'Prior Full-Time Work Experience',
        caption: `As of ${stats.dataAsOf}`,
        rows: stats.experienceDurations,
        totalBase: stats.total,
      })}
      ${renderBarChart({
        id: 'chart-exp-sectors',
        title: 'Prior Experience by Sector',
        caption: `Among ${stats.withExperienceCount} students with prior experience, as of ${stats.dataAsOf}`,
        rows: stats.experienceSectors,
        totalBase: stats.withExperienceCount,
      })}
      ${renderBarChart({
        id: 'chart-skills',
        title: 'Top Reported Skills',
        caption: `Frequency across ${stats.total} student profiles, as of ${stats.dataAsOf}`,
        rows: stats.skills,
        totalBase: stats.total,
      })}
    </div>
  </section>

  <!-- Achievements -->
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 border-b border-rule" aria-labelledby="achievements-heading">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <h2 id="achievements-heading" class="font-serif text-2xl font-semibold text-ink">Cohort Achievements</h2>
      <div class="flex flex-wrap gap-2" role="group" aria-label="Filter achievements by category" id="achievement-filters">
        ${achievementCategories
          .map(
            (c, idx) => `<button type="button" data-ach-filter="${esc(c.key)}" class="px-3 py-1.5 text-xs font-semibold rounded-sm border transition-colors ${
              idx === 0
                ? 'batch-bg border-transparent'
                : 'bg-surface border-rule text-ink hover:border-school'
            }">${esc(c.label)}</button>`
          )
          .join('\n        ')}
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4" id="achievements-list">
      ${achievements
        .map(
          (a) => `<article class="bg-surface border border-rule rounded-sm p-4" data-ach-category="${esc(a.category)}">
            <div class="flex items-baseline justify-between gap-2 text-xs text-muted">
              <span class="uppercase tracking-wide font-semibold batch-accent">${esc(a.category.replace('-', ' & '))}</span>
              <span class="tabular-nums">${esc(a.year)}</span>
            </div>
            <h3 class="font-serif text-base font-semibold text-ink mt-1">${esc(a.title)}</h3>
            <p class="text-sm text-muted mt-1.5">${esc(a.detail)}</p>
            <p class="text-xs text-ink mt-3 pt-2 border-t border-rule/60">
              Students: ${renderStudentLinks(a.studentIds)}
            </p>
          </article>`
        )
        .join('\n      ')}
    </div>
  </section>

  <!-- Publications -->
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 border-b border-rule" aria-labelledby="publications-heading">
    <h2 id="publications-heading" class="font-serif text-2xl font-semibold text-ink mb-6">Publications</h2>
    <div class="space-y-8">
      ${pubTypes
        .map((group) => {
          const items = publications.filter((p) => p.type === group.key);
          if (!items.length) return '';
          return `<div>
            <h3 class="font-serif text-lg font-semibold text-ink pb-2 border-b border-rule">${esc(group.label)}</h3>
            <ul class="mt-3 divide-y divide-rule/70 bg-surface border border-rule rounded-sm">
              ${items
                .map(
                  (p) => `<li class="p-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                    <div>
                      <p class="font-medium text-ink">
                        ${esc(p.title)}
                        ${
                          p.status === 'accepted'
                            ? '<span class="ml-2 inline-block px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide batch-tint-bg batch-accent border batch-border rounded-sm">Accepted</span>'
                            : ''
                        }
                      </p>
                      <p class="text-xs text-muted mt-1">${esc(p.venue)} · ${renderStudentLinks(p.studentIds)}</p>
                    </div>
                    <span class="text-xs tabular-nums text-muted shrink-0">${esc(p.year)}</span>
                  </li>`
                )
                .join('\n              ')}
            </ul>
          </div>`;
        })
        .join('\n      ')}
    </div>
  </section>

  <!-- Where the batch has interned & Events -->
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 border-b border-rule grid grid-cols-1 lg:grid-cols-12 gap-8">
    <div class="lg:col-span-7">
      <h2 class="font-serif text-2xl font-semibold text-ink">Where the Batch Has Interned</h2>
      <p class="text-xs text-muted mt-1">Derived from ${esc(stats.total)} student internship records, as of ${esc(stats.dataAsOf)}.</p>
      <ul class="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
        ${stats.internshipOrgs
          .map((org) => `<li class="bg-surface border border-rule rounded-sm px-3 py-2 text-ink">${esc(org)}</li>`)
          .join('\n        ')}
      </ul>
    </div>

    <div class="lg:col-span-5">
      <h2 class="font-serif text-2xl font-semibold text-ink">Batch Events &amp; Campus Life</h2>
      <p class="text-sm text-muted mt-2">${esc(batch.campusLifeNote)}</p>
      <div class="mt-4 space-y-3">
        ${events
          .map(
            (ev) => `<article class="bg-surface border border-rule rounded-sm p-4">
              <div class="flex items-baseline justify-between gap-2 text-xs text-muted">
                <span class="font-semibold text-school uppercase">${esc(ev.category)}</span>
                <time class="tabular-nums">${esc(ev.date)}</time>
              </div>
              <h3 class="font-serif text-base font-semibold text-ink mt-1">${esc(ev.title)}</h3>
              <p class="text-xs text-muted mt-1">${esc(ev.description)}</p>
            </article>`
          )
          .join('\n        ')}
      </div>
    </div>
  </section>

  <!-- Bottom CTA & CV Policy -->
  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10">
    <div class="bg-surface border border-rule rounded-sm p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div class="prose-measure">
        <h2 class="font-serif text-xl font-semibold text-ink">Student Profiles &amp; CV Dossier</h2>
        <p class="text-sm text-muted mt-1">${esc(batch.cvPolicy.note)}</p>
      </div>
      <div class="flex flex-wrap gap-3 shrink-0">
        <a href="${esc(rel(currentPath, `/batches/${batch.id}/students/`))}" class="inline-flex items-center px-5 py-2.5 batch-bg text-sm font-semibold rounded-sm no-underline hover:no-underline hover:opacity-95">
          See all ${esc(stats.total)} students
        </a>
        <a href="mailto:${esc(batch.cvPolicy.email)}?subject=${encodeURIComponent(`CV Dossier Request — ${batch.label}`)}" class="inline-flex items-center px-5 py-2.5 border border-rule text-ink text-sm font-semibold rounded-sm hover:border-school no-underline hover:no-underline">
          Request CVs from Placement Cell
        </a>
      </div>
    </div>
  </section>`;
}
