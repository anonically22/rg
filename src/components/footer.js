import { esc, rel } from './escape.js';

export function renderFooter(site, currentPath) {
  const policyLinks = [
    { label: 'Privacy & DPDP Notice', href: '/privacy/' },
    { label: 'Accessibility Statement', href: '/accessibility/' },
    { label: 'Terms of Use', href: '/terms/' },
    { label: 'Site Map', href: '/sitemap/' },
  ];

  return `<footer class="mt-16 border-t border-rule bg-surface text-sm text-muted">
    <div class="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-12 gap-8">
      <div class="md:col-span-5">
        <p class="font-serif font-semibold text-base text-ink">${esc(site.school.name)}</p>
        <p class="mt-2 leading-relaxed">
          ${esc(site.school.institute)}<br>
          Kharagpur – 721302, West Bengal, India
        </p>
        <p class="mt-3">
          Phone: <a href="tel:${esc(site.contact.phone)}" class="text-school">${esc(site.contact.phone)}</a><br>
          Office: <a href="mailto:${esc(site.contact.officeEmail)}" class="text-school">${esc(site.contact.officeEmail)}</a><br>
          Placements: <a href="mailto:${esc(site.contact.placementEmail)}" class="text-school">${esc(site.contact.placementEmail)}</a>
        </p>
      </div>

      <div class="md:col-span-4">
        <p class="font-semibold text-ink">School Sections</p>
        <ul class="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5">
          ${site.navigation
            .map(
              (item) =>
                `<li><a href="${esc(rel(currentPath, item.href))}" class="text-ink hover:text-school">${esc(item.label)}</a></li>`
            )
            .join('\n          ')}
          <li><a href="${esc(rel(currentPath, '/announcements/'))}" class="text-ink hover:text-school">Announcements</a></li>
        </ul>
      </div>

      <div class="md:col-span-3">
        <p class="font-semibold text-ink">Governance &amp; DPDP Compliance</p>
        <ul class="mt-2 space-y-1.5">
          ${policyLinks
            .map(
              (p) =>
                `<li><a href="${esc(rel(currentPath, p.href))}" class="text-ink hover:text-school">${esc(p.label)}</a></li>`
            )
            .join('\n          ')}
        </ul>
      </div>
    </div>

    <div class="border-t border-rule bg-paper/70">
      <div class="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <span>${esc(site.school.name)}, ${esc(site.school.institute)}</span>
        <span class="tabular-nums">Last updated: ${esc(site.school.lastUpdated)}</span>
      </div>
    </div>
  </footer>`;
}
