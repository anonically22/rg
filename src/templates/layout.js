import { esc, rel } from '../components/escape.js';
import { renderHeader } from '../components/header.js';
import { renderFooter } from '../components/footer.js';

export function renderLayout({
  site,
  currentPath,
  title,
  description,
  batchYear = null,
  bodyHtml,
  extraScripts = [],
  structuredData = null,
}) {
  const fullTitle = title.includes(site.school.shortName)
    ? title
    : `${title} — ${site.school.shortName}, ${site.school.instituteShort}`;

  const robotsMeta = site.school.isDraft
    ? '<meta name="robots" content="noindex, nofollow">'
    : '';

  const ldJson = structuredData
    ? `<script type="application/ld+json">${JSON.stringify(structuredData)}</script>`
    : '';

  const batchAttr = batchYear ? ` data-batch="${esc(batchYear)}"` : '';

  const scriptsHtml = ['/src/scripts/main.js', ...extraScripts]
    .map((src) => `<script type="module" src="${esc(src)}"></script>`)
    .join('\n  ');

  return `<!DOCTYPE html>
<html lang="en"${batchAttr}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}">
  ${robotsMeta}
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self';">
  <link rel="icon" type="image/svg+xml" href="${esc(rel(currentPath, '/favicon.svg'))}">
  <link rel="stylesheet" href="/src/styles/main.css">
  ${ldJson}
</head>
<body class="min-h-screen flex flex-col bg-paper text-ink">
  ${renderHeader(site, currentPath)}

  <main id="main-content" tabindex="-1" class="flex-1">
    ${bodyHtml}
  </main>

  ${renderFooter(site, currentPath)}
  ${scriptsHtml}
</body>
</html>
`;
}
