import { esc } from './escape.js';

/**
 * Hand-written HTML/SVG horizontal bar chart with an accompanying text table equivalent.
 * Every chart displays its base count and as-of date.
 */
export function renderBarChart({ id, title, caption, rows, totalBase }) {
  const maxCount = Math.max(1, ...rows.map((r) => r.count));

  const barsHtml = rows
    .map((r) => {
      const widthPct = Math.max(2, Math.round((r.count / maxCount) * 100));
      return `<div class="space-y-1">
        <div class="flex items-baseline justify-between gap-3 text-sm">
          <span class="font-medium text-ink">${esc(r.label)}</span>
          <span class="tabular-nums text-muted shrink-0">${esc(r.count)} (${esc(r.percent)}%)</span>
        </div>
        <div class="h-2.5 w-full bg-paper border border-rule/80 rounded-sm overflow-hidden" aria-hidden="true">
          <div class="h-full batch-bg" style="width: ${widthPct}%;" data-chart-bar></div>
        </div>
      </div>`;
    })
    .join('\n      ');

  const tableRows = rows
    .map(
      (r) => `<tr>
        <td class="py-1.5 pr-4 border-b border-rule/60 text-ink">${esc(r.label)}</td>
        <td class="py-1.5 px-3 border-b border-rule/60 tabular-nums text-right">${esc(r.count)}</td>
        <td class="py-1.5 pl-3 border-b border-rule/60 tabular-nums text-right text-muted">${esc(r.percent)}%</td>
      </tr>`
    )
    .join('\n          ');

  return `<section class="bg-surface border border-rule rounded-sm p-5" aria-labelledby="${esc(id)}-title">
    <h3 id="${esc(id)}-title" class="font-serif text-lg font-semibold text-ink">${esc(title)}</h3>
    <p class="text-xs text-muted mt-1">${esc(caption)} (n = ${esc(totalBase)})</p>

    <div class="mt-4 space-y-3" role="img" aria-label="${esc(title)} bar chart">
      ${barsHtml}
    </div>

    <details class="mt-4 pt-3 border-t border-rule/70">
      <summary class="text-xs font-medium text-school cursor-pointer hover:underline">View data table</summary>
      <div class="mt-2 overflow-x-auto">
        <table class="w-full text-xs border-collapse">
          <thead>
            <tr class="text-left text-muted border-b border-rule">
              <th class="py-1.5 pr-4 font-semibold">Category</th>
              <th class="py-1.5 px-3 font-semibold text-right">Students</th>
              <th class="py-1.5 pl-3 font-semibold text-right">Share</th>
            </tr>
          </thead>
          <tbody>
            ${tableRows}
          </tbody>
        </table>
      </div>
    </details>
  </section>`;
}
