import { animate, inView } from 'motion';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Restrained hero reveal — content remains visible if JS fails or reduced motion is set.
 */
export function initHeroReveal() {
  if (prefersReducedMotion()) return;
  const targets = document.querySelectorAll('[data-hero-reveal]');
  if (!targets.length) return;

  targets.forEach((el, idx) => {
    animate(
      el,
      { opacity: [0.01, 1], transform: ['translateY(8px)', 'translateY(0px)'] },
      { duration: 0.35, delay: idx * 0.06, easing: [0.22, 1, 0.36, 1] }
    );
  });
}

/**
 * Animate chart bars drawing once when scrolled into view.
 */
export function initChartBars() {
  const bars = document.querySelectorAll('[data-chart-bar]');
  if (!bars.length) return;

  if (prefersReducedMotion()) {
    bars.forEach((bar) => {
      bar.style.transform = 'scaleX(1)';
    });
    return;
  }

  bars.forEach((bar) => {
    bar.style.transformOrigin = 'left center';
    bar.style.transform = 'scaleX(0)';
    inView(bar, () => {
      animate(
        bar,
        { transform: ['scaleX(0)', 'scaleX(1)'] },
        { duration: 0.45, easing: [0.22, 1, 0.36, 1] }
      );
    });
  });
}

/**
 * Subtle 200ms transition for filter/page updates.
 */
export function pulseContainer(el) {
  if (!el || prefersReducedMotion()) return;
  animate(el, { opacity: [0.75, 1] }, { duration: 0.2 });
}
