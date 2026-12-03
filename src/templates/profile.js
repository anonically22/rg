import { esc, rel } from '../components/escape.js';

export function renderStudentProfilePage({
  batch,
  student,
  prevStudent,
  nextStudent,
  achievements,
  publications,
  currentPath,
}) {
  const gridUrl = rel(currentPath, `/batches/${batch.id}/students/`);
  const photoUrl = rel(currentPath, `/images/students/${student.photo}`);

  const studentAchievements = achievements.filter((a) =>
    (a.studentIds || []).includes(student.id)
  );
  const studentPublications = publications.filter((p) =>
    (p.studentIds || []).includes(student.id)
  );

  const technicalInternships = (student.internships || []).filter(
    (i) => i.type === 'technical'
  );
  const legalInternships = (student.internships || []).filter(
    (i) => i.type !== 'technical'
  );

  return `
  <section class="bg-surface border-b border-rule">
    <div class="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-sm">
      <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-muted">
        <a href="${esc(rel(currentPath, `/batches/${batch.id}/`))}" class="batch-accent font-medium">${esc(batch.label)}</a>
        <span aria-hidden="true">/</span>
        <a href="${esc(gridUrl)}" class="text-school">Students</a>
        <span aria-hidden="true">/</span>
        <span class="text-ink">${esc(student.name)}</span>
      </nav>
      <a href="${esc(gridUrl)}" class="text-school font-medium">&larr; Back to student grid</a>
    </div>
  </section>

  <article class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <!-- Photo & Quick Facts -->
      <aside class="lg:col-span-4 space-y-5">
        <div class="bg-surface border border-rule rounded-sm overflow-hidden">
          <div class="aspect-[4/5] bg-paper">
            <img src="${esc(photoUrl)}" alt="${esc(student.photoAlt || `${student.name}, ${batch.label}`)}" class="w-full h-full object-cover" width="400" height="500">
          </div>
          <div class="p-4 border-t border-rule space-y-2">
            <p class="text-xs font-semibold uppercase tracking-wide batch-accent">${esc(batch.label)} · ${esc(batch.standing)}</p>
            ${
              student.linkedin
                ? `<a href="${esc(student.linkedin)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-sm font-medium text-school hover:underline">
                    <span>LinkedIn Profile</span>
                    <span aria-hidden="true">&nearr;</span>
                  </a>`
                : ''
            }
          </div>
        </div>

        ${
          (student.credentials || []).length
            ? `<div class="bg-surface border border-rule rounded-sm p-4">
                <h2 class="font-serif text-base font-semibold text-ink">Credentials</h2>
                <ul class="mt-2 space-y-1 text-sm text-ink">
                  ${student.credentials.map((c) => `<li>${esc(c)}</li>`).join('\n                  ')}
                </ul>
              </div>`
            : ''
        }

        ${
          (student.skills || []).length
            ? `<div class="bg-surface border border-rule rounded-sm p-4">
                <h2 class="font-serif text-base font-semibold text-ink">Skills</h2>
                <ul class="mt-2 flex flex-wrap gap-1.5">
                  ${student.skills
                    .map(
                      (sk) =>
                        `<li class="text-xs px-2.5 py-1 bg-paper border border-rule rounded-sm text-ink">${esc(sk)}</li>`
                    )
                    .join('\n                  ')}
                </ul>
              </div>`
            : ''
        }

        ${
          (student.interests || []).length
            ? `<div class="bg-surface border border-rule rounded-sm p-4">
                <h2 class="font-serif text-base font-semibold text-ink">Areas of Interest</h2>
                <ul class="mt-2 space-y-1 text-sm text-ink">
                  ${student.interests.map((i) => `<li>${esc(i)}</li>`).join('\n                  ')}
                </ul>
              </div>`
            : ''
        }
      </aside>

      <!-- Main Profile Details -->
      <div class="lg:col-span-8 space-y-8">
        <header class="pb-6 border-b border-rule">
          <h1 class="font-serif text-3xl sm:text-4xl font-bold text-ink">${esc(student.name)}</h1>
          <p class="text-lg text-muted mt-2">${esc(student.degree)}</p>
        </header>

        ${
          (student.priorExperience || []).length
            ? `<section aria-labelledby="prior-exp-heading">
                <h2 id="prior-exp-heading" class="font-serif text-xl font-semibold text-ink pb-2 border-b border-rule">Prior Experience</h2>
                <ul class="mt-3 space-y-3">
                  ${student.priorExperience
                    .map(
                      (exp) => `<li class="bg-surface border border-rule rounded-sm p-4 flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <p class="font-semibold text-ink">${esc(exp.role)}</p>
                          <p class="text-sm text-muted">${esc(exp.org)}${exp.sector ? ` · ${esc(exp.sector)}` : ''}</p>
                        </div>
                        ${
                          exp.months
                            ? `<span class="text-xs tabular-nums text-muted">${esc(exp.months)} months</span>`
                            : ''
                        }
                      </li>`
                    )
                    .join('\n                  ')}
                </ul>
              </section>`
            : ''
        }

        ${
          legalInternships.length
            ? `<section aria-labelledby="legal-internships-heading">
                <h2 id="legal-internships-heading" class="font-serif text-xl font-semibold text-ink pb-2 border-b border-rule">Legal Internships</h2>
                <ul class="mt-3 space-y-3">
                  ${legalInternships
                    .map(
                      (intern) => `<li class="bg-surface border border-rule rounded-sm p-4">
                        <p class="font-semibold text-ink">${esc(intern.org)}</p>
                        ${intern.detail ? `<p class="text-sm text-muted mt-1">${esc(intern.detail)}</p>` : ''}
                      </li>`
                    )
                    .join('\n                  ')}
                </ul>
              </section>`
            : ''
        }

        ${
          technicalInternships.length
            ? `<section aria-labelledby="tech-internships-heading">
                <h2 id="tech-internships-heading" class="font-serif text-xl font-semibold text-ink pb-2 border-b border-rule">Technical &amp; In-House Internships</h2>
                <ul class="mt-3 space-y-3">
                  ${technicalInternships
                    .map(
                      (intern) => `<li class="bg-surface border border-rule rounded-sm p-4">
                        <p class="font-semibold text-ink">${esc(intern.org)}</p>
                        ${intern.detail ? `<p class="text-sm text-muted mt-1">${esc(intern.detail)}</p>` : ''}
                      </li>`
                    )
                    .join('\n                  ')}
                </ul>
              </section>`
            : ''
        }

        ${
          studentAchievements.length
            ? `<section aria-labelledby="student-ach-heading">
                <h2 id="student-ach-heading" class="font-serif text-xl font-semibold text-ink pb-2 border-b border-rule">Achievements</h2>
                <ul class="mt-3 space-y-3">
                  ${studentAchievements
                    .map(
                      (a) => `<li class="bg-surface border border-rule rounded-sm p-4">
                        <div class="flex items-baseline justify-between gap-2">
                          <p class="font-semibold text-ink">${esc(a.title)}</p>
                          <span class="text-xs tabular-nums text-muted">${esc(a.year)}</span>
                        </div>
                        <p class="text-sm text-muted mt-1">${esc(a.detail)}</p>
                      </li>`
                    )
                    .join('\n                  ')}
                </ul>
              </section>`
            : ''
        }

        ${
          studentPublications.length
            ? `<section aria-labelledby="student-pub-heading">
                <h2 id="student-pub-heading" class="font-serif text-xl font-semibold text-ink pb-2 border-b border-rule">Publications</h2>
                <ul class="mt-3 space-y-3">
                  ${studentPublications
                    .map(
                      (p) => `<li class="bg-surface border border-rule rounded-sm p-4">
                        <p class="font-semibold text-ink">
                          ${esc(p.title)}
                          ${
                            p.status === 'accepted'
                              ? '<span class="ml-2 inline-block px-2 py-0.5 text-[11px] font-semibold uppercase batch-tint-bg batch-accent border batch-border rounded-sm">Accepted</span>'
                              : ''
                          }
                        </p>
                        <p class="text-xs text-muted mt-1">${esc(p.venue)} · ${esc(p.year)}</p>
                      </li>`
                    )
                    .join('\n                  ')}
                </ul>
              </section>`
            : ''
        }
      </div>
    </div>

    <!-- Previous / Next Navigation -->
    <nav aria-label="Adjacent student profiles" class="mt-12 pt-6 border-t border-rule flex flex-wrap items-center justify-between gap-4 text-sm no-print">
      <div>
        ${
          prevStudent
            ? `<a href="${esc(rel(currentPath, `/batches/${batch.id}/students/${prevStudent.slug}/`))}" class="text-school font-medium">&larr; ${esc(prevStudent.name)}</a>`
            : '<span class="text-muted">Start of directory</span>'
        }
      </div>
      <a href="${esc(gridUrl)}" class="font-medium text-ink hover:text-school">All students</a>
      <div>
        ${
          nextStudent
            ? `<a href="${esc(rel(currentPath, `/batches/${batch.id}/students/${nextStudent.slug}/`))}" class="text-school font-medium">${esc(nextStudent.name)} &rarr;</a>`
            : '<span class="text-muted">End of directory</span>'
        }
      </div>
    </nav>
  </article>`;
}
