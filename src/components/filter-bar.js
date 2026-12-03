import { esc } from './escape.js';
import { slugifyArea } from '../lib/filters.js';

export function renderFilterBar(interests) {
  const options = interests
    .map(
      (item) =>
        `<option value="${esc(slugifyArea(item.label))}">${esc(item.label)} (${esc(item.count)})</option>`
    )
    .join('\n          ');

  return `<form id="student-filter-form" class="bg-surface border border-rule rounded-sm p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-end" role="search" aria-label="Filter students">
    <div class="md:col-span-5">
      <label for="student-search" class="block text-xs font-semibold uppercase tracking-wide text-muted mb-1">Search by name, skill, or organisation</label>
      <input
        id="student-search"
        name="q"
        type="search"
        placeholder="e.g. Patent Drafting, Anand, Qualcomm"
        class="w-full px-3 py-2 bg-paper border border-rule rounded-sm text-sm text-ink placeholder:text-muted/70"
      >
    </div>

    <div class="md:col-span-5">
      <label for="student-area" class="block text-xs font-semibold uppercase tracking-wide text-muted mb-1">Area of interest</label>
      <select
        id="student-area"
        name="area"
        class="w-full px-3 py-2 bg-paper border border-rule rounded-sm text-sm text-ink"
      >
        <option value="">All areas of interest</option>
        ${options}
      </select>
    </div>

    <div class="md:col-span-2 flex gap-2">
      <button type="button" id="student-filter-reset" class="w-full px-3 py-2 border border-rule rounded-sm text-sm font-medium text-ink hover:border-school hover:text-school">
        Reset
      </button>
    </div>
  </form>`;
}
