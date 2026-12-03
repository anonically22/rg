import { esc, rel } from './escape.js';

export function renderStudentTile(student, batchId, currentPath) {
  const profileUrl = rel(currentPath, `/batches/${batchId}/students/${student.slug}/`);
  const photoUrl = rel(currentPath, `/images/students/${student.photo}`);
  const topSkills = (student.skills || []).slice(0, 3);

  const linkedinIcon = student.linkedin
    ? `<a href="${esc(student.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(student.name)} on LinkedIn" class="inline-flex items-center justify-center w-8 h-8 rounded-sm border border-rule text-muted hover:text-school hover:border-school shrink-0">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
        </svg>
      </a>`
    : '';

  return `<article class="bg-surface border border-rule rounded-sm flex flex-col overflow-hidden" data-student-card data-name="${esc(student.name)}" data-interests="${esc((student.interests || []).join('|'))}">
    <div class="aspect-[4/5] bg-paper border-b border-rule overflow-hidden">
      <img src="${esc(photoUrl)}" alt="${esc(student.photoAlt || `${student.name}, Batch ${batchId}`)}" class="w-full h-full object-cover" loading="lazy" width="320" height="400">
    </div>
    <div class="p-4 flex flex-col flex-1">
      <div class="flex items-start justify-between gap-2">
        <div>
          <h3 class="font-serif text-lg font-semibold text-ink leading-snug">
            <a href="${esc(profileUrl)}" class="text-ink hover:text-school no-underline hover:underline">${esc(student.name)}</a>
          </h3>
          <p class="text-sm text-muted mt-0.5">${esc(student.degree)}</p>
        </div>
        ${linkedinIcon}
      </div>

      ${
        topSkills.length
          ? `<ul class="mt-3 flex flex-wrap gap-1.5" aria-label="Key skills">
              ${topSkills
                .map(
                  (skill) =>
                    `<li class="text-xs px-2 py-0.5 bg-paper border border-rule rounded-sm text-ink">${esc(skill)}</li>`
                )
                .join('')}
            </ul>`
          : ''
      }

      <div class="mt-auto pt-4 border-t border-rule/70 flex items-center justify-between text-sm">
        <a href="${esc(profileUrl)}" class="font-medium text-school hover:underline">View profile &rarr;</a>
      </div>
    </div>
  </article>`;
}
