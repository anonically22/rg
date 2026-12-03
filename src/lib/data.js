import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const DATA_ROOT = resolve(process.cwd(), 'src/data');

function readJson(relPath) {
  const fullPath = resolve(DATA_ROOT, relPath);
  return JSON.parse(readFileSync(fullPath, 'utf8'));
}

export function getSiteConfig() {
  return readJson('site.json');
}

export function getFaculty() {
  return readJson('faculty.json');
}

export function getAnnouncements() {
  return readJson('announcements.json');
}

export function getEvents() {
  return readJson('events.json');
}

export function getRecruiters() {
  return readJson('recruiters.json');
}

export function getBatchMeta(batchId) {
  return readJson(`batches/${batchId}/batch.json`);
}

/**
 * Return student records for a batch, filtered by consent.publish === true
 * unless includeUnpublished is true (PREVIEW mode).
 * Sorted alphabetically by displayed name.
 */
export function getBatchStudents(batchId, { includeUnpublished = false } = {}) {
  const raw = readJson(`batches/${batchId}/students.json`);
  return raw
    .filter((s) => includeUnpublished || s.consent?.publish === true)
    .sort((a, b) => a.name.localeCompare(b.name, 'en'));
}

export function getBatchAchievements(batchId) {
  return readJson(`batches/${batchId}/achievements.json`);
}

export function getBatchPublications(batchId) {
  return readJson(`batches/${batchId}/publications.json`);
}

/**
 * Derive status ('upcoming' | 'current' | 'past') from ISO date strings.
 */
export function deriveDateStatus(startDate, endDate, referenceDate = new Date()) {
  const ref = new Date(referenceDate.toISOString().slice(0, 10));
  const start = new Date(startDate);
  const end = endDate ? new Date(endDate) : start;

  if (end < ref) return 'past';
  if (start > ref) return 'upcoming';
  return 'current';
}
