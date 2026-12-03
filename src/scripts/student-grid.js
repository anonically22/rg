import { filterStudents, paginate } from '../lib/filters.js';
import { pulseContainer } from '../lib/motion.js';

function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildStudentCardHtml(student, batchId, basePath) {
  const profileUrl = `${basePath}batches/${batchId}/students/${student.slug}/`;
  const photoUrl = `${basePath}images/students/${student.photo}`;
  const topSkills = (student.skills || []).slice(0, 3);

  const linkedinIcon = student.linkedin
    ? `<a href="${escHtml(student.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="${escHtml(student.name)} on LinkedIn" class="inline-flex items-center justify-center w-8 h-8 rounded-sm border border-rule text-muted hover:text-school hover:border-school shrink-0">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
        </svg>
      </a>`
    : '';

  return `<article class="bg-surface border border-rule rounded-sm flex flex-col overflow-hidden">
    <div class="aspect-[4/5] bg-paper border-b border-rule overflow-hidden">
      <img src="${escHtml(photoUrl)}" alt="${escHtml(student.photoAlt)}" class="w-full h-full object-cover" loading="lazy" width="320" height="400">
    </div>
    <div class="p-4 flex flex-col flex-1">
      <div class="flex items-start justify-between gap-2">
        <div>
          <h3 class="font-serif text-lg font-semibold text-ink leading-snug">
            <a href="${escHtml(profileUrl)}" class="text-ink hover:text-school no-underline hover:underline">${escHtml(student.name)}</a>
          </h3>
          <p class="text-sm text-muted mt-0.5">${escHtml(student.degree)}</p>
        </div>
        ${linkedinIcon}
      </div>
      ${
        topSkills.length
          ? `<ul class="mt-3 flex flex-wrap gap-1.5" aria-label="Key skills">
              ${topSkills
                .map(
                  (skill) =>
                    `<li class="text-xs px-2 py-0.5 bg-paper border border-rule rounded-sm text-ink">${escHtml(skill)}</li>`
                )
                .join('')}
            </ul>`
          : ''
      }
      <div class="mt-auto pt-4 border-t border-rule/70 flex items-center justify-between text-sm">
        <a href="${escHtml(profileUrl)}" class="font-medium text-school hover:underline">View profile &rarr;</a>
      </div>
    </div>
  </article>`;
}

function initStudentGrid() {
  const dataEl = document.getElementById('students-data');
  const gridEl = document.getElementById('student-grid');
  const emptyEl = document.getElementById('student-empty');
  const countEl = document.getElementById('student-results-count');
  const paginationEl = document.getElementById('student-pagination');
  const searchInput = document.getElementById('student-search');
  const areaSelect = document.getElementById('student-area');
  const resetBtn = document.getElementById('student-filter-reset');

  if (!dataEl || !gridEl) return;

  const { batchId, basePath, students } = JSON.parse(dataEl.textContent);

  function readStateFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return {
      query: params.get('q') || '',
      area: params.get('area') || '',
      page: Number(params.get('page')) || 1,
    };
  }

  function writeStateToUrl({ query, area, page }, replace = false) {
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (area) params.set('area', area);
    if (page > 1) params.set('page', String(page));

    const qs = params.toString();
    const newUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    if (replace) {
      window.history.replaceState({}, '', newUrl);
    } else {
      window.history.pushState({}, '', newUrl);
    }
  }

  function render(state, { animate = true } = {}) {
    if (searchInput) searchInput.value = state.query;
    if (areaSelect) areaSelect.value = state.area;

    const filtered = filterStudents(students, {
      query: state.query,
      area: state.area,
    });
    const paged = paginate(filtered, state.page, 9);

    if (paged.totalItems === 0) {
      gridEl.innerHTML = '';
      emptyEl?.classList.remove('hidden');
      if (countEl) countEl.textContent = 'Showing 0 of 0 matching students';
      if (paginationEl) paginationEl.innerHTML = '';
      return;
    }

    emptyEl?.classList.add('hidden');
    const startIdx = (paged.currentPage - 1) * paged.pageSize + 1;
    const endIdx = startIdx + paged.items.length - 1;
    if (countEl) {
      countEl.textContent = `Showing ${startIdx}–${endIdx} of ${paged.totalItems} students`;
    }

    gridEl.innerHTML = paged.items
      .map((s) => buildStudentCardHtml(s, batchId, basePath))
      .join('\n');

    if (animate) pulseContainer(gridEl);

    if (paginationEl) {
      const pageButtons = Array.from({ length: paged.totalPages }, (_, i) => i + 1)
        .map(
          (p) => `<button type="button" data-page="${p}" class="px-3 py-1.5 text-sm border rounded-sm tabular-nums ${
            p === paged.currentPage
              ? 'batch-bg border-transparent font-semibold'
              : 'bg-surface border-rule text-ink hover:border-school'
          }"${p === paged.currentPage ? ' aria-current="page"' : ''}>${p}</button>`
        )
        .join('\n');

      paginationEl.innerHTML = `
        <span class="text-sm text-muted tabular-nums">Page ${paged.currentPage} of ${paged.totalPages}</span>
        <div class="flex gap-2">${pageButtons}</div>
      `;

      paginationEl.querySelectorAll('[data-page]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextPage = Number(btn.getAttribute('data-page'));
          const nextState = { ...state, page: nextPage };
          writeStateToUrl(nextState);
          render(nextState);
          gridEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    }
  }

  let debounceTimer;
  searchInput?.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const nextState = {
        query: searchInput.value,
        area: areaSelect?.value || '',
        page: 1,
      };
      writeStateToUrl(nextState, true);
      render(nextState);
    }, 150);
  });

  areaSelect?.addEventListener('change', () => {
    const nextState = {
      query: searchInput?.value || '',
      area: areaSelect.value,
      page: 1,
    };
    writeStateToUrl(nextState);
    render(nextState);
  });

  resetBtn?.addEventListener('click', () => {
    const nextState = { query: '', area: '', page: 1 };
    writeStateToUrl(nextState);
    render(nextState);
  });

  window.addEventListener('popstate', () => {
    render(readStateFromUrl());
  });

  // Initial sync from URL (if query params present)
  const initial = readStateFromUrl();
  if (initial.query || initial.area || initial.page > 1) {
    render(initial, { animate: false });
  } else {
    // Still attach click handlers to server-rendered pagination links
    render(initial, { animate: false });
  }
}

document.addEventListener('DOMContentLoaded', initStudentGrid);
