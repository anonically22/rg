/**
 * Shared filtering, slugifying, and pagination helpers for the student grid.
 * Used both on the client (browser) and in tests/build checks.
 */
export function slugifyArea(area) {
  return String(area)
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function filterStudents(students, { query = '', area = '' } = {}) {
  const q = query.trim().toLowerCase();
  const areaSlug = area.trim().toLowerCase();

  return students.filter((s) => {
    if (areaSlug) {
      const hasArea = (s.interests || []).some((i) => slugifyArea(i) === areaSlug);
      if (!hasArea) return false;
    }

    if (q) {
      const haystack = [
        s.name,
        s.degree,
        ...(s.skills || []),
        ...(s.interests || []),
        ...(s.priorExperience || []).map((e) => `${e.role} ${e.org}`),
        ...(s.internships || []).map((i) => `${i.org} ${i.detail}`),
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  });
}

export function paginate(items, page = 1, pageSize = 9) {
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(Math.max(1, Number(page) || 1), totalPages);
  const start = (currentPage - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    currentPage,
    totalPages,
    totalItems,
    pageSize,
  };
}
