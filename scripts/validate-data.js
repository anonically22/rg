import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  getSiteConfig,
  getFaculty,
  getAnnouncements,
  getEvents,
  getRecruiters,
  getBatchMeta,
  getBatchStudents,
  getBatchAchievements,
  getBatchPublications,
} from '../src/lib/data.js';

const errors = [];
const isPreview = process.env.PREVIEW === '1' || process.env.PREVIEW === 'true';

function assert(condition, message) {
  if (!condition) errors.push(message);
}

const site = getSiteConfig();
const faculty = getFaculty();
const announcements = getAnnouncements();
const events = getEvents();
const recruiters = getRecruiters();

assert(site?.school?.name, 'site.json: missing school.name');
assert(Array.isArray(faculty) && faculty.length > 0, 'faculty.json: must be non-empty');
assert(Array.isArray(announcements), 'announcements.json: must be an array');
assert(Array.isArray(events), 'events.json: must be an array');
assert(Array.isArray(recruiters?.categories), 'recruiters.json: missing categories');

const knownRoutes = new Set([
  '/',
  '/about/',
  '/programme/',
  '/faculty/',
  '/life/',
  '/placements/',
  '/announcements/',
  '/batches/',
  '/batches/2025-28/',
  '/batches/2025-28/students/',
  '/batches/2026-29/',
  '/contact/',
  '/privacy/',
  '/accessibility/',
  '/terms/',
  '/sitemap/',
]);

for (const nav of site.navigation || []) {
  assert(knownRoutes.has(nav.href), `site.json navigation: broken internal link "${nav.href}"`);
}

for (const ann of announcements) {
  assert(ann.title && ann.startDate && ann.endDate, `announcements.json: incomplete record "${ann.id}"`);
  if (ann.link && ann.link.startsWith('/')) {
    assert(knownRoutes.has(ann.link), `announcements.json: broken internal link "${ann.link}" in "${ann.id}"`);
  }
}

// Validate Batch 2025-28
const batchId = '2025-28';
const batchMeta = getBatchMeta(batchId);
assert(batchMeta?.id === batchId, `batch.json: invalid id for ${batchId}`);

const allStudents = getBatchStudents(batchId, { includeUnpublished: true });
const publishedStudents = getBatchStudents(batchId, { includeUnpublished: isPreview });

const seenIds = new Set();
const seenSlugs = new Set();

for (const s of allStudents) {
  assert(s.id, 'Student missing id');
  assert(s.slug, `Student "${s.id}" missing slug`);
  assert(s.name, `Student "${s.id}" missing name`);
  assert(s.photoAlt && s.photoAlt.trim().length > 0, `Student "${s.id}" missing photoAlt`);
  assert(!seenIds.has(s.id), `Duplicate student ID: "${s.id}"`);
  assert(!seenSlugs.has(s.slug), `Duplicate student slug: "${s.slug}"`);
  seenIds.add(s.id);
  seenSlugs.add(s.slug);

  const imgPath = resolve(process.cwd(), 'public/images/students', s.photo);
  if (!s.photo.endsWith('.svg')) {
    assert(existsSync(imgPath), `Missing student photo file: ${imgPath}`);
  }
}

// Check alphabetical ordering
for (let i = 1; i < publishedStudents.length; i++) {
  const prev = publishedStudents[i - 1].name;
  const curr = publishedStudents[i].name;
  assert(prev.localeCompare(curr, 'en') <= 0, `Students out of alphabetical order: "${prev}" before "${curr}"`);
}

// Validate achievements and publications studentIds
const achievements = getBatchAchievements(batchId);
for (const a of achievements) {
  for (const sid of a.studentIds || []) {
    assert(seenIds.has(sid), `Achievement "${a.id}" references unknown student ID "${sid}"`);
  }
}

const publications = getBatchPublications(batchId);
for (const p of publications) {
  for (const sid of p.studentIds || []) {
    assert(seenIds.has(sid), `Publication "${p.id}" references unknown student ID "${sid}"`);
  }
}

if (errors.length) {
  console.error(`Validation failed with ${errors.length} error(s):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `Validation passed: ${publishedStudents.length} published students (of ${allStudents.length} total), ${achievements.length} achievements, ${publications.length} publications.`
);
