import { esc, rel } from '../components/escape.js';
import { renderFilterBar } from '../components/filter-bar.js';
import { renderStudentTile } from '../components/student-tile.js';

export function renderStudentGridPage({ batch, students, stats, currentPath }) {
  const firstPage = students.slice(0, 9);
  const totalPages = Math.max(1, Math.ceil(students.length / 9));

  const payload = students.map((s) => ({
    id: s.id,
    slug: s.slug,
    name: s.name,
    photo: s.photo,
    photoAlt: s.photoAlt || `${s.name}, ${batch.label}`,
    degree: s.degree,
    linkedin: s.linkedin,
    skills: s.skills || [],
    interests: s.interests || [],
    priorExperience: s.priorExperience || [],
    internships: s.internships || [],
  }));

  return `
  <section class="batch-bg py-8 border-b border-rule">
    <div class="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="text-xs font-semibold uppercase tracking-widest text-white/80">
          <a href="${esc(rel(currentPath, `/batches/${batch.id}/`))}" class="text-white/90 hover:text-white underline">${esc(batch.label)}</a> · Student Directory
        </p>
        <h1 class="font-serif text-3xl font-bold text-white mt-1">Students (${esc(students.length)})</h1>
      </div>
      <a href="${esc(rel(currentPath, `/batches/${batch.id}/`))}" class="text-sm font-medium text-white underline">
        &larr; Back to batch overview
      </a>
    </div>
  </section>

  <section class="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
    ${renderFilterBar(stats.interests)}

    <div class="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
      <p id="student-results-count" class="tabular-nums">Showing 1–${esc(firstPage.length)} of ${esc(students.length)} students</p>
      <p class="text-xs">Ordered alphabetically by name</p>
    </div>

    <div id="student-grid" class="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      ${firstPage.map((s) => renderStudentTile(s, batch.id, currentPath)).join('\n      ')}
    </div>

    <div id="student-empty" class="hidden mt-8 bg-surface border border-rule rounded-sm p-8 text-center">
      <p class="font-serif text-lg text-ink">No matching student profiles</p>
      <p class="text-sm text-muted mt-1">Try clearing the search query or selecting a different area of interest.</p>
    </div>

    <nav id="student-pagination" aria-label="Student directory pagination" class="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6">
      <span class="text-sm text-muted tabular-nums">Page 1 of ${esc(totalPages)}</span>
      <div class="flex gap-2">
        ${Array.from({ length: totalPages }, (_, i) => i + 1)
          .map(
            (p) => `<a href="?page=${p}" data-page="${p}" class="px-3 py-1.5 text-sm border rounded-sm tabular-nums ${
              p === 1 ? 'batch-bg border-transparent font-semibold' : 'bg-surface border-rule text-ink hover:border-school'
            }">${p}</a>`
          )
          .join('\n        ')}
      </div>
    </nav>
  </section>

  <script type="application/json" id="students-data">${JSON.stringify({
    batchId: batch.id,
    basePath: rel(currentPath, '/'),
    students: payload,
  }).replace(/</g, '\\u003c')}</script>`;
}
