import { esc, rel } from './escape.js';

export function renderHeader(site, currentPath) {
  const navLinks = site.navigation
    .map((item) => {
      const isActive =
        currentPath === item.href ||
        (item.href !== '/' && currentPath.startsWith(item.href));
      const href = rel(currentPath, item.href);
      return `<a href="${esc(href)}" class="px-2 py-1 text-[15px] font-medium transition-colors ${
        isActive
          ? 'text-school underline decoration-2 underline-offset-4'
          : 'text-ink hover:text-school'
      }"${isActive ? ' aria-current="page"' : ''}>${esc(item.label)}</a>`;
    })
    .join('\n          ');

  const emblemUrl = rel(currentPath, '/images/iitkgp-emblem.webp');

  return `<a href="#main-content" class="skip-link">Skip to main content</a>
  <header class="bg-surface border-b border-rule">
    <div class="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
      <a href="${esc(rel(currentPath, '/'))}" class="flex items-center gap-3.5 text-ink no-underline hover:no-underline group">
        <img src="${esc(emblemUrl)}" alt="IIT Kharagpur emblem" class="w-10 h-11 object-contain shrink-0" width="40" height="44">
        <span>
          <span class="block font-serif font-semibold text-base sm:text-lg leading-tight group-hover:text-school">${esc(site.school.name)}</span>
          <span class="block text-xs text-muted tracking-wide">${esc(site.school.institute)} · Est. ${esc(site.school.established)}</span>
        </span>
      </a>

      <button
        type="button"
        id="mobile-menu-toggle"
        class="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 border border-rule rounded-sm text-sm font-medium text-ink hover:border-school"
        aria-expanded="false"
        aria-controls="primary-nav"
      >
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
        <span>Menu</span>
      </button>

      <nav id="primary-nav" aria-label="Primary navigation" class="hidden lg:flex items-center gap-2.5">
        ${navLinks}
      </nav>
    </div>

    <nav id="mobile-nav" aria-label="Mobile navigation" class="hidden lg:hidden border-t border-rule bg-surface px-4 py-3">
      <div class="flex flex-col gap-2">
        ${site.navigation
          .map((item) => {
            const isActive =
              currentPath === item.href ||
              (item.href !== '/' && currentPath.startsWith(item.href));
            return `<a href="${esc(rel(currentPath, item.href))}" class="py-1.5 text-sm font-medium ${
              isActive ? 'text-school font-semibold' : 'text-ink'
            }"${isActive ? ' aria-current="page"' : ''}>${esc(item.label)}</a>`;
          })
          .join('\n        ')}
      </div>
    </nav>
  </header>`;
}
