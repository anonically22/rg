import { initHeroReveal } from '../lib/motion.js';

function initMobileMenu() {
  const toggle = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (!toggle || !mobileNav) return;

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    mobileNav.classList.toggle('hidden', isOpen);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initHeroReveal();
});
