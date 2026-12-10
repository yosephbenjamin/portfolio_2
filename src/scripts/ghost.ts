// Two small touches for the ghost layer:
// 1. slow parallax: ghost items drift a little slower than the page on scroll
// 2. hovering/focusing an element with data-ghost="key" brings its ghost forward
//
// Modern browsers run the parallax in CSS (scroll-driven animation, on the GPU
// thread); this file only tells CSS how far the page can scroll. Older browsers
// get a lightweight requestAnimationFrame fallback.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const cssParallax = CSS.supports('animation-timeline: scroll()');
const root = document.documentElement;

function measure() {
  const max = Math.max(0, root.scrollHeight - window.innerHeight);
  root.style.setProperty('--scroll-max', `${max}px`);
}

function initParallax() {
  measure();
  // page height changes when fonts load, projects open, or the window resizes
  new ResizeObserver(measure).observe(document.body);
  window.addEventListener('resize', measure, { passive: true });

  if (cssParallax) return;

  const items = Array.from(document.querySelectorAll<HTMLElement>('[data-ghost-layer] .ghost__plane'));
  if (!items.length) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    if (reduce.matches) return;
    const y = window.scrollY;
    for (const el of items) {
      el.style.translate = `0 ${(y * Number(el.dataset.depth || 0)).toFixed(1)}px`;
    }
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

function initBringForward() {
  document.querySelectorAll<HTMLElement>('[data-ghost]').forEach((el) => {
    const target = document.querySelector<HTMLElement>(`[data-ghost-key="${el.dataset.ghost}"]`);
    if (!target) return;
    const on = () => target.classList.add('is-forward');
    const off = () => target.classList.remove('is-forward');
    el.addEventListener('pointerenter', on);
    el.addEventListener('pointerleave', off);
    el.addEventListener('focus', on);
    el.addEventListener('blur', off);
  });
}

initParallax();
initBringForward();
