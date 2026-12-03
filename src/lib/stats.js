/**
 * Calculate all batch statistics at build time from student records.
 * Every statistic carries its base count and dataAsOf date.
 */
export function computeBatchStats(students, dataAsOf) {
  const total = students.length;

  const countBy = (items, getter) => {
    const map = new Map();
    for (const item of items) {
      const val = getter(item);
      if (Array.isArray(val)) {
        for (const v of val) {
          if (v) map.set(v, (map.get(v) || 0) + 1);
        }
      } else if (val) {
        map.set(val, (map.get(val) || 0) + 1);
      }
    }
    return [...map.entries()]
      .map(([label, count]) => ({
        label,
        count,
        percent: total > 0 ? Math.round((count / total) * 100) : 0,
      }))
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, 'en'));
  };

  const backgrounds = countBy(students, (s) =>
    s.background === 'engineering' ? 'Engineering & Technology' : 'Sciences & Pharmacy'
  );

  const interests = countBy(students, (s) => s.interests || []);
  const legalExposure = countBy(students, (s) => s.legalExposure);
  const skills = countBy(students, (s) => s.skills || []).slice(0, 10);

  // Prior work experience
  const withExperience = students.filter((s) => (s.priorExperience || []).length > 0);
  const sectorCounts = new Map();
  const durationBuckets = {
    'No prior full-time experience': total - withExperience.length,
    'Up to 12 months': 0,
    '13–24 months': 0,
    'Over 24 months': 0,
  };

  for (const s of withExperience) {
    const totalMonths = s.priorExperience.reduce((acc, e) => acc + (e.months || 0), 0);
    if (totalMonths <= 12) durationBuckets['Up to 12 months'] += 1;
    else if (totalMonths <= 24) durationBuckets['13–24 months'] += 1;
    else durationBuckets['Over 24 months'] += 1;

    for (const exp of s.priorExperience) {
      if (exp.sector) {
        sectorCounts.set(exp.sector, (sectorCounts.get(exp.sector) || 0) + 1);
      }
    }
  }

  const experienceSectors = [...sectorCounts.entries()]
    .map(([label, count]) => ({
      label,
      count,
      percent: withExperience.length > 0 ? Math.round((count / withExperience.length) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, 'en'));

  const experienceDurations = Object.entries(durationBuckets).map(([label, count]) => ({
    label,
    count,
    percent: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  // Distinct internship organisations
  const internshipOrgs = new Set();
  for (const s of students) {
    for (const i of s.internships || []) {
      if (i.org) internshipOrgs.add(i.org);
    }
  }

  const patentAgents = students.filter((s) =>
    (s.credentials || []).some((c) => c.toLowerCase().includes('patent agent'))
  ).length;

  return {
    total,
    dataAsOf,
    engineeringCount: students.filter((s) => s.background === 'engineering').length,
    scienceCount: students.filter((s) => s.background === 'science').length,
    withExperienceCount: withExperience.length,
    patentAgents,
    backgrounds,
    interests,
    legalExposure,
    experienceSectors,
    experienceDurations,
    skills,
    internshipOrgs: [...internshipOrgs].sort((a, b) => a.localeCompare(b, 'en')),
  };
}
