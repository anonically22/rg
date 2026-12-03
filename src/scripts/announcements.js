/**
 * Re-evaluate announcement date status in the browser so static builds
 * reflect the visitor's current date.
 */
function refreshAnnouncementStatuses() {
  const items = document.querySelectorAll('[data-announcement]');
  if (!items.length) return;

  const today = new Date(new Date().toISOString().slice(0, 10));
  items.forEach((el) => {
    const startStr = el.getAttribute('data-start');
    const endStr = el.getAttribute('data-end') || startStr;
    if (!startStr) return;

    const start = new Date(startStr);
    const end = new Date(endStr);
    let status = 'current';
    if (end < today) status = 'past';
    else if (start > today) status = 'upcoming';

    const badge = el.querySelector('[data-status-badge]');
    if (badge) badge.textContent = status;
  });
}

document.addEventListener('DOMContentLoaded', refreshAnnouncementStatuses);
