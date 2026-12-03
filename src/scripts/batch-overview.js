import { initChartBars, pulseContainer } from '../lib/motion.js';

function initAchievementFilters() {
  const group = document.getElementById('achievement-filters');
  const list = document.getElementById('achievements-list');
  if (!group || !list) return;

  const buttons = [...group.querySelectorAll('[data-ach-filter]')];
  const cards = [...list.querySelectorAll('[data-ach-category]')];

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-ach-filter');

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('batch-bg', active);
        b.classList.toggle('border-transparent', active);
        b.classList.toggle('bg-surface', !active);
        b.classList.toggle('border-rule', !active);
        b.classList.toggle('text-ink', !active);
      });

      cards.forEach((card) => {
        const cat = card.getAttribute('data-ach-category');
        const show = selected === 'all' || cat === selected;
        card.classList.toggle('hidden', !show);
      });

      pulseContainer(list);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initChartBars();
  initAchievementFilters();
});
